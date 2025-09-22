import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Role } from 'prisma/generated/postgres';
import { ConfigService } from '@nestjs/config';

export interface JwtPayload {
  sub: string;
  email: string;
  role: Role;
}

@Injectable()
export class JwtAuthService {
  constructor(
    private readonly jwt: JwtService,
    private readonly cfg: ConfigService,
  ) {}

  generateAccessToken(payload: JwtPayload): Promise<string> {
    return this.jwt.signAsync(payload, {
      secret: this.cfg.getOrThrow<string>('JWT_ACCESS_SECRET'),
      expiresIn: this.cfg.getOrThrow<string>('JWT_ACCESS_EXPIRES_IN'),
    });
  }

  generateRefreshToken(payload: JwtPayload): Promise<string> {
    return this.jwt.signAsync(payload, {
      secret: this.cfg.getOrThrow<string>('JWT_REFRESH_SECRET'),
      expiresIn: this.cfg.getOrThrow<string>('JWT_REFRESH_EXPIRES_IN'),
    });
  }

  async verifyAccessToken(token: string): Promise<JwtPayload> {
    return this.jwt.verify(token, {
      secret: this.cfg.getOrThrow<string>('JWT_ACCESS_SECRET'),
    });
  }

  async verifyRefreshToken(token: string): Promise<JwtPayload> {
    return this.jwt.verifyAsync(token, {
      secret: this.cfg.getOrThrow<string>('JWT_REFRESH_SECRET'),
    });
  }
}
