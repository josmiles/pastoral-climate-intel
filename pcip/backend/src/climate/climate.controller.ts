import { Controller, Get, Query, Param, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ClimateIngestionService } from './climate-ingestion.service';
import { PrismaService } from '../prisma/prisma.service';

@Controller('climate')
export class ClimateController {
  constructor(
    private climateService: ClimateIngestionService,
    private prisma: PrismaService,
  ) {}

  @Get('dashboard')
  async getDashboardStats() {
    return this.climateService.getDashboardStats();
  }

  @Get('regions')
  async getRegions() {
    return this.prisma.region.findMany({
      where: { isActive: true },
      select: {
        id: true,
        name: true,
        county: true,
        centroidLat: true,
        centroidLng: true,
      },
    });
  }

  @Get('regions/:id/summary')
  async getRegionSummary(@Param('id') id: string) {
    return this.climateService.getRegionalSummary(id);
  }

  @Get('weather')
  async getWeatherData(
    @Query('regionId') regionId?: string,
    @Query('days') days?: number,
  ) {
    const since = new Date();
    since.setDate(since.getDate() - (days || 30));

    return this.prisma.weatherData.findMany({
      where: {
        ...(regionId && { regionId }),
        recordedAt: { gte: since },
      },
      orderBy: { recordedAt: 'desc' },
      include: { region: { select: { name: true, county: true } } },
      take: 500,
    });
  }

  @Get('vegetation')
  async getVegetationData(
    @Query('regionId') regionId?: string,
    @Query('days') days?: number,
  ) {
    const since = new Date();
    since.setDate(since.getDate() - (days || 30));

    return this.prisma.vegetationIndex.findMany({
      where: {
        ...(regionId && { regionId }),
        recordedAt: { gte: since },
      },
      orderBy: { recordedAt: 'desc' },
      include: { region: { select: { name: true, county: true } } },
    });
  }

  @Get('drought')
  async getDroughtStatus(@Query('regionId') regionId?: string) {
    return this.prisma.droughtStatus.findMany({
      where: {
        ...(regionId && { regionId }),
        recordedAt: { gte: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) },
      },
      orderBy: { recordedAt: 'desc' },
      include: { region: { select: { name: true, county: true } } },
    });
  }

  @Get('map-data')
  async getMapData() {
    // Returns all regions with latest climate indicators for map rendering
    const regions = await this.prisma.region.findMany({
      where: { isActive: true },
    });

    const mapData = await Promise.all(
      regions.map(async (region) => {
        const [vegetation, drought, weather] = await Promise.all([
          this.prisma.vegetationIndex.findFirst({
            where: { regionId: region.id },
            orderBy: { recordedAt: 'desc' },
          }),
          this.prisma.droughtStatus.findFirst({
            where: { regionId: region.id },
            orderBy: { recordedAt: 'desc' },
          }),
          this.prisma.weatherData.findFirst({
            where: { regionId: region.id, forecastDays: 0 },
            orderBy: { recordedAt: 'desc' },
          }),
        ]);

        return {
          id: region.id,
          name: region.name,
          county: region.county,
          lat: region.centroidLat,
          lng: region.centroidLng,
          ndvi: vegetation?.ndvi,
          grazingCapacity: vegetation?.grazingCapacity,
          droughtSeverity: drought?.severity,
          temperatureMax: weather?.temperatureMax,
          rainfallMm: weather?.rainfallMm,
        };
      }),
    );

    return mapData;
  }
}
