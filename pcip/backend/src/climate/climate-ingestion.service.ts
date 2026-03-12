import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { Cron, CronExpression } from '@nestjs/schedule';
import axios from 'axios';

@Injectable()
export class ClimateIngestionService {
  private readonly logger = new Logger(ClimateIngestionService.name);

  // Northern Kenya county centroids
  private readonly TARGET_REGIONS = [
    { name: 'Marsabit', county: 'Marsabit', lat: 2.3284, lng: 37.9899 },
    { name: 'Turkana Central', county: 'Turkana', lat: 3.1125, lng: 35.5966 },
    { name: 'Samburu North', county: 'Samburu', lat: 1.5167, lng: 37.0833 },
    { name: 'Wajir', county: 'Wajir', lat: 1.7471, lng: 40.0573 },
    { name: 'Mandera', county: 'Mandera', lat: 3.9366, lng: 41.8670 },
    { name: 'Isiolo', county: 'Isiolo', lat: 0.3543, lng: 37.5826 },
    { name: 'Garissa', county: 'Garissa', lat: -0.4532, lng: 39.6460 },
  ];

  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
  ) {}

  @Cron(CronExpression.EVERY_6_HOURS)
  async ingestWeatherData(): Promise<void> {
    this.logger.log('Ingesting weather data for Northern Kenya...');
    const startedAt = new Date();

    try {
      let ingested = 0;
      for (const region of this.TARGET_REGIONS) {
        const dbRegion = await this.upsertRegion(region);
        const weatherData = await this.fetchOpenWeatherData(region.lat, region.lng);

        if (weatherData) {
          await this.prisma.weatherData.create({
            data: {
              regionId: dbRegion.id,
              recordedAt: new Date(),
              temperatureMin: weatherData.main.temp_min - 273.15,
              temperatureMax: weatherData.main.temp_max - 273.15,
              temperatureMean: weatherData.main.temp - 273.15,
              rainfallMm: weatherData.rain?.['1h'] || 0,
              humidity: weatherData.main.humidity,
              windSpeedKmh: (weatherData.wind?.speed || 0) * 3.6,
              windDirection: this.degreesToDirection(weatherData.wind?.deg),
              forecastDays: 0,
              dataSource: 'OpenWeatherMap',
              confidence: 1.0,
            },
          });
          ingested++;
        }
      }

      await this.logIngestion('OpenWeatherMap', 'weather', 'success', ingested, startedAt);
    } catch (error) {
      this.logger.error('Weather ingestion failed', error);
      await this.logIngestion('OpenWeatherMap', 'weather', 'failed', 0, startedAt, error.message);
    }
  }

  @Cron('0 0 * * 1') // Every Monday
  async ingestVegetationData(): Promise<void> {
    this.logger.log('Ingesting NDVI vegetation data...');
    const startedAt = new Date();

    try {
      let ingested = 0;
      for (const region of this.TARGET_REGIONS) {
        const dbRegion = await this.upsertRegion(region);

        // Simulate MODIS NDVI data (replace with actual NASA MODIS/LPDAAC API)
        const ndvi = await this.fetchNDVIData(region.lat, region.lng);

        await this.prisma.vegetationIndex.create({
          data: {
            regionId: dbRegion.id,
            recordedAt: new Date(),
            ndvi: ndvi.value,
            ndviAnomaly: ndvi.anomaly,
            pastureCoverage: ndvi.pastureCoverage,
            biomassTonHa: ndvi.biomass,
            grazingCapacity: this.ndviToGrazingCapacity(ndvi.value),
            dataSource: 'MODIS Terra MOD13A2',
            spatialRes: '1km',
          },
        });
        ingested++;
      }

      await this.logIngestion('MODIS', 'vegetation', 'success', ingested, startedAt);
    } catch (error) {
      this.logger.error('Vegetation ingestion failed', error);
      await this.logIngestion('MODIS', 'vegetation', 'failed', 0, startedAt, error.message);
    }
  }

  async getRegionalSummary(regionId: string) {
    const [weather, vegetation, drought] = await Promise.all([
      this.prisma.weatherData.findFirst({
        where: { regionId },
        orderBy: { recordedAt: 'desc' },
      }),
      this.prisma.vegetationIndex.findFirst({
        where: { regionId },
        orderBy: { recordedAt: 'desc' },
      }),
      this.prisma.droughtStatus.findFirst({
        where: { regionId },
        orderBy: { recordedAt: 'desc' },
      }),
    ]);

    return { weather, vegetation, drought };
  }

  async getDashboardStats() {
    const [totalRegions, activeAlerts, recentRainfall, criticalDrought] = await Promise.all([
      this.prisma.region.count({ where: { isActive: true } }),
      this.prisma.livestockAdvisory.count({
        where: {
          validUntil: { gte: new Date() },
          priority: { gte: 3 },
        },
      }),
      this.prisma.weatherData.aggregate({
        where: {
          recordedAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
          forecastDays: 0,
        },
        _avg: { rainfallMm: true },
      }),
      this.prisma.droughtStatus.count({
        where: {
          severity: { in: ['WARNING', 'EMERGENCY', 'EXCEPTIONAL'] },
          recordedAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
        },
      }),
    ]);

    return {
      totalRegions,
      activeAlerts,
      avgRainfallMm7d: recentRainfall._avg.rainfallMm || 0,
      criticalDroughtRegions: criticalDrought,
    };
  }

  private async fetchOpenWeatherData(lat: number, lng: number): Promise<any> {
    const apiKey = this.config.get('OPENWEATHER_API_KEY');
    if (!apiKey) return null;

    const { data } = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${apiKey}`,
    );
    return data;
  }

  private async fetchNDVIData(lat: number, lng: number): Promise<any> {
    // In production: integrate with NASA LPDAAC or Google Earth Engine
    // This is a simulation based on Northern Kenya baselines
    const seasonalFactor = Math.sin((new Date().getMonth() / 12) * Math.PI * 2) * 0.1;
    const baseNDVI = 0.2 + seasonalFactor + (Math.random() - 0.5) * 0.05;

    return {
      value: Math.max(-0.1, Math.min(0.8, baseNDVI)),
      anomaly: (Math.random() - 0.5) * 0.15,
      pastureCoverage: Math.max(0, baseNDVI * 120),
      biomass: Math.max(0, baseNDVI * 3.5),
    };
  }

  private ndviToGrazingCapacity(ndvi: number): string {
    if (ndvi > 0.5) return 'High';
    if (ndvi > 0.35) return 'Medium';
    if (ndvi > 0.2) return 'Low';
    return 'Poor';
  }

  private degreesToDirection(deg?: number): string {
    if (!deg) return 'N';
    const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return dirs[Math.round(deg / 45) % 8];
  }

  private async upsertRegion(region: {
    name: string;
    county: string;
    lat: number;
    lng: number;
  }) {
    return this.prisma.region.upsert({
      where: { name: region.name } as any,
      update: {},
      create: {
        name: region.name,
        county: region.county,
        centroidLat: region.lat,
        centroidLng: region.lng,
      },
    });
  }

  private async logIngestion(
    source: string,
    dataType: string,
    status: string,
    records: number,
    startedAt: Date,
    error?: string,
  ) {
    await this.prisma.dataIngestionLog.create({
      data: {
        source,
        dataType,
        status,
        recordsIngested: records,
        errorMessage: error,
        startedAt,
        completedAt: new Date(),
      },
    });
  }
}
