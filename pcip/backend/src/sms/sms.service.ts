import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { AlertType, SMSStatus } from '@prisma/client';
import * as AfricasTalking from 'africastalking';
import { Twilio } from 'twilio';
import { Cron, CronExpression } from '@nestjs/schedule';

export interface SendSMSDto {
  phoneNumbers: string[];
  message: string;
  alertType: AlertType;
  advisoryId?: string;
}

@Injectable()
export class SmsService {
  private readonly logger = new Logger(SmsService.name);
  private africasTalking: any;
  private twilio: Twilio;
  private provider: string;

  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
  ) {
    this.provider = config.get('SMS_PROVIDER', 'africastalking');

    if (this.provider === 'africastalking') {
      const AT = AfricasTalking({
        apiKey: config.get('AFRICASTALKING_API_KEY'),
        username: config.get('AFRICASTALKING_USERNAME'),
      });
      this.africasTalking = AT.SMS;
    } else {
      this.twilio = new Twilio(
        config.get('TWILIO_ACCOUNT_SID'),
        config.get('TWILIO_AUTH_TOKEN'),
      );
    }
  }

  async sendDroughtAlert(regionId: string): Promise<void> {
    const region = await this.prisma.region.findUnique({
      where: { id: regionId },
    });

    const users = await this.prisma.user.findMany({
      where: { regionId, smsOptIn: true, isActive: true },
    });

    if (!users.length) return;

    const message = this.buildDroughtMessage(region.name, region.county);
    await this.sendBulkSMS({
      phoneNumbers: users.map((u) => u.phone),
      message,
      alertType: AlertType.DROUGHT_WARNING,
    });
  }

  async sendGrazingAdvisory(advisoryId: string): Promise<void> {
    const advisory = await this.prisma.livestockAdvisory.findUnique({
      where: { id: advisoryId },
      include: { region: true },
    });

    const users = await this.prisma.user.findMany({
      where: { regionId: advisory.regionId, smsOptIn: true, isActive: true },
    });

    if (!users.length) return;

    await this.sendBulkSMS({
      phoneNumbers: users.map((u) => u.phone),
      message: advisory.smsText,
      alertType: AlertType.GRAZING_ADVISORY,
      advisoryId,
    });
  }

  async sendBulkSMS(dto: SendSMSDto): Promise<{ sent: number; failed: number }> {
    let sent = 0;
    let failed = 0;

    // Create pending records
    const alertRecords = await Promise.all(
      dto.phoneNumbers.map(async (phone) => {
        const user = await this.prisma.user.findUnique({ where: { phone } });
        if (!user) return null;

        return this.prisma.sMSAlert.create({
          data: {
            userId: user.id,
            advisoryId: dto.advisoryId,
            alertType: dto.alertType,
            messageText: dto.message,
            phoneNumber: phone,
            status: SMSStatus.PENDING,
            provider: this.provider,
          },
        });
      }),
    );

    const validRecords = alertRecords.filter(Boolean);

    // Send in batches of 50
    const batches = this.chunk(validRecords, 50);
    for (const batch of batches) {
      try {
        if (this.provider === 'africastalking') {
          const result = await this.africasTalking.send({
            to: batch.map((r) => r.phoneNumber),
            message: dto.message,
            from: this.config.get('AFRICASTALKING_SENDER_ID'),
          });

          for (const recipient of result.SMSMessageData?.Recipients || []) {
            const record = batch.find((r) => r.phoneNumber === recipient.number);
            if (record) {
              await this.prisma.sMSAlert.update({
                where: { id: record.id },
                data: {
                  status: recipient.status === 'Success' ? SMSStatus.SENT : SMSStatus.FAILED,
                  sentAt: new Date(),
                  providerMsgId: recipient.messageId,
                  cost: parseFloat(recipient.cost?.replace('KES ', '') || '0'),
                },
              });
              recipient.status === 'Success' ? sent++ : failed++;
            }
          }
        } else {
          // Twilio
          await Promise.all(
            batch.map(async (record) => {
              try {
                const msg = await this.twilio.messages.create({
                  body: dto.message,
                  to: record.phoneNumber,
                  from: this.config.get('TWILIO_PHONE_NUMBER'),
                });
                await this.prisma.sMSAlert.update({
                  where: { id: record.id },
                  data: {
                    status: SMSStatus.SENT,
                    sentAt: new Date(),
                    providerMsgId: msg.sid,
                  },
                });
                sent++;
              } catch {
                await this.prisma.sMSAlert.update({
                  where: { id: record.id },
                  data: { status: SMSStatus.FAILED },
                });
                failed++;
              }
            }),
          );
        }
      } catch (error) {
        this.logger.error('Batch SMS send failed', error);
        for (const record of batch) {
          await this.prisma.sMSAlert.update({
            where: { id: record.id },
            data: { status: SMSStatus.FAILED, errorMessage: error.message },
          });
          failed++;
        }
      }
    }

    this.logger.log(`SMS sent: ${sent}, failed: ${failed}`);
    return { sent, failed };
  }

  @Cron(CronExpression.EVERY_DAY_AT_7AM)
  async sendDailyAdvisories(): Promise<void> {
    this.logger.log('Running daily advisory SMS job...');
    const today = new Date();
    const advisories = await this.prisma.livestockAdvisory.findMany({
      where: {
        validFrom: { lte: today },
        validUntil: { gte: today },
        priority: { gte: 3 },
      },
    });

    for (const advisory of advisories) {
      await this.sendGrazingAdvisory(advisory.id);
    }
  }

  private buildDroughtMessage(regionName: string, county: string): string {
    return `PCIP ALERT: Drought risk increasing in ${regionName}, ${county} County. Move livestock toward greener grazing areas. Water sources may be limited. Contact local authorities for support. Reply STOP to unsubscribe.`;
  }

  private chunk<T>(array: T[], size: number): T[][] {
    return Array.from({ length: Math.ceil(array.length / size) }, (_, i) =>
      array.slice(i * size, i * size + size),
    );
  }
}
