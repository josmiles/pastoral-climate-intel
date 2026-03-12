import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { ScheduleModule } from '@nestjs/schedule';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ClimateModule } from './climate/climate.module';
import { VegetationModule } from './vegetation/vegetation.module';
import { WaterPointsModule } from './water-points/water-points.module';
import { AdvisoriesModule } from './advisories/advisories.module';
import { SmsModule } from './sms/sms.module';
import { AdminModule } from './admin/admin.module';
import { GeospatialModule } from './geospatial/geospatial.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
    ScheduleModule.forRoot(),
    PrismaModule,
    AuthModule,
    UsersModule,
    ClimateModule,
    VegetationModule,
    WaterPointsModule,
    AdvisoriesModule,
    SmsModule,
    AdminModule,
    GeospatialModule,
  ],
})
export class AppModule {}
