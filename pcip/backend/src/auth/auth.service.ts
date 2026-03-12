import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async loginAdmin(email: string, password: string) {
    const admin = await this.prisma.adminUser.findUnique({ where: { email } });
    if (!admin || !admin.isActive) throw new UnauthorizedException('Invalid credentials');

    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) throw new UnauthorizedException('Invalid credentials');

    await this.prisma.adminUser.update({
      where: { id: admin.id },
      data: { lastLogin: new Date() },
    });

    const payload = { sub: admin.id, email: admin.email, role: admin.role };
    return {
      accessToken: this.jwt.sign(payload),
      admin: { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
    };
  }

  async registerUser(phone: string, name?: string, regionId?: string, language = 'en') {
    const existing = await this.prisma.user.findUnique({ where: { phone } });
    if (existing) return existing;

    return this.prisma.user.create({
      data: { phone, name, regionId, language, smsOptIn: true },
    });
  }

  async validateJwt(payload: any) {
    return this.prisma.adminUser.findUnique({ where: { id: payload.sub } });
  }
}
