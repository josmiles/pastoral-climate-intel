import { Controller, Get, Post, Put, Body, Param, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';
import { IsEnum, IsString, IsNumber, IsOptional, IsBoolean } from 'class-validator';
import { WaterPointType, WaterAvailability } from '@prisma/client';

class CreateWaterPointDto {
  @IsString() name: string;
  @IsEnum(WaterPointType) type: WaterPointType;
  @IsString() regionId: string;
  @IsNumber() lat: number;
  @IsNumber() lng: number;
  @IsEnum(WaterAvailability) availability: WaterAvailability;
  @IsNumber() @IsOptional() capacityLiters?: number;
  @IsNumber() @IsOptional() depthMeters?: number;
  @IsString() @IsOptional() managedBy?: string;
  @IsString() @IsOptional() communityNotes?: string;
  @IsString() @IsOptional() contactPhone?: string;
}

@Controller('water-points')
export class WaterPointsController {
  constructor(private prisma: PrismaService) {}

  @Get()
  async getWaterPoints(
    @Query('regionId') regionId?: string,
    @Query('availability') availability?: WaterAvailability,
    @Query('lat') lat?: number,
    @Query('lng') lng?: number,
    @Query('radiusKm') radiusKm?: number,
  ) {
    let points = await this.prisma.waterPoint.findMany({
      where: {
        ...(regionId && { regionId }),
        ...(availability && { availability }),
        isOperational: true,
      },
      include: {
        region: { select: { name: true, county: true } },
      },
      orderBy: { name: 'asc' },
    });

    // Calculate distances if user location provided
    if (lat && lng) {
      points = points
        .map((p) => ({
          ...p,
          distanceKm: this.haversineDistance(
            Number(lat), Number(lng), p.lat, p.lng
          ),
        }))
        .filter((p) => !radiusKm || (p as any).distanceKm <= Number(radiusKm))
        .sort((a, b) => (a as any).distanceKm - (b as any).distanceKm);
    }

    return points;
  }

  @Get(':id')
  async getWaterPoint(@Param('id') id: string) {
    return this.prisma.waterPoint.findUnique({
      where: { id },
      include: { region: true },
    });
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async createWaterPoint(@Body() dto: CreateWaterPointDto) {
    return this.prisma.waterPoint.create({ data: dto });
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async updateWaterPoint(@Param('id') id: string, @Body() dto: Partial<CreateWaterPointDto>) {
    return this.prisma.waterPoint.update({ where: { id }, data: dto });
  }

  @Get('stats/summary')
  async getWaterPointStats() {
    const [total, critical, dry, byType] = await Promise.all([
      this.prisma.waterPoint.count({ where: { isOperational: true } }),
      this.prisma.waterPoint.count({ where: { availability: 'CRITICAL' } }),
      this.prisma.waterPoint.count({ where: { availability: 'DRY' } }),
      this.prisma.waterPoint.groupBy({
        by: ['type'],
        _count: { id: true },
      }),
    ]);

    return { total, critical, dry, byType };
  }

  private haversineDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371;
    const dLat = this.toRad(lat2 - lat1);
    const dLng = this.toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  private toRad(deg: number): number {
    return deg * (Math.PI / 180);
  }
}
