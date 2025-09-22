/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  Logger,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dtos/create.dto';
import { Prisma, Role, User } from 'prisma/generated/postgres';
import { JwtAuthService } from './jwt.service';
import * as bcrypt from 'bcryptjs';
import { v4 as uuid } from 'uuid';
import { AuthResponse } from './type/auth-response';
import { PrismaClientKnownRequestError } from 'prisma/generated/postgres/runtime/library';
import { LoginDto } from './dtos/login.dto';
import { LogOutDto } from './dtos/logout.dto';
import { ConfigService } from '@nestjs/config';
import { SafeUser } from '../user/dtos/safeUser.dto';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  constructor(
    private prisma: PrismaService,
    private jwtAuthService: JwtAuthService,
    private readonly cfg: ConfigService,
  ) {}

  async signupUser(data: CreateUserDto): Promise<AuthResponse> {
    if (data.role === Role.manager && !data.restaurantIds.length) {
      throw new BadRequestException(
        'Managers must be assigned at least one restaurant',
      );
    }

    if (data.password !== data.confirmPassword)
      throw new BadRequestException(
        'Password and Confirm Password must be same',
      );

    const saltRounds = Number(this.cfg.get('BCRYPT_SALT_ROUNDS_PASS', 12));
    const hashed = await bcrypt.hash(data.password, saltRounds);

    const userData: Prisma.UserUncheckedCreateInput = {
      userId: uuid(),
      first_name: data.first_name,
      last_name: data.last_name,
      username: data.username,
      email: data.email,
      phone: data.phone,
      role: data.role,
      orderIds: [],
      restaurantIds: data.role === Role.manager ? data.restaurantIds : [],
      address: data.address,
      city: data.city,
      tempCity: data.city,
      state: data.state,
      password: hashed,
      profilePic: '/default.png',
      refreshToken: '',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    try {
      const user = await this.prisma.postgres.user.create({
        data: userData,
      });
      const tokens = await this.signTokens(user.userId, user.email, user.role);
      await this.updateRefreshToken(user.userId, tokens.refreshToken);
      return tokens;
    } catch (err) {
      if (err instanceof PrismaClientKnownRequestError) {
        switch (err.code) {
          case 'P2002': {
            const fields = (err.meta?.target as string[])?.join(', ') ?? '';
            throw new BadRequestException(
              `User already exists with the same ${fields}`,
            );
          }
          case 'P2025': // record not found (shouldn’t happen here)
            throw new BadRequestException('Referenced record not found');
        }
      }
      console.error('Unexpected signup error', err);
      throw new InternalServerErrorException('Could not create user');
    }
  }

  async loginUser(data: LoginDto): Promise<AuthResponse> {
    const isPhone = /^\d{10,15}$/.test(data.identifier); // basic check for digits

    const whereClause = {
      OR: [
        { email: data.identifier.toLowerCase() },
        { username: data.identifier },
        ...(isPhone ? [{ phone: Number(data.identifier) }] : []),
      ],
    };
    const user = await this.prisma.postgres.user.findFirst({
      where: whereClause,
    });

    if (!user) throw new ForbiddenException('Invalid Credentials!');

    const pass_match = await bcrypt.compare(data.password, user.password);
    if (!pass_match) throw new BadRequestException('Invalid Password!');

    const tokens = await this.signTokens(user.userId, user.email, user.role);
    await this.updateRefreshToken(user.userId, tokens.refreshToken);
    return tokens;
  }

  async logoutUser(data: LogOutDto): Promise<boolean> {
    try {
      const user = await this.prisma.postgres.user.findFirst({
        where: {
          OR: [
            { userId: data.identifier },
            { username: data.identifier },
            { email: data.identifier },
          ],
        },
      });
      if (!user) {
        throw new NotFoundException('User not found');
      }
      await this.prisma.postgres.user.update({
        where: { userId: user.userId },
        data: { refreshToken: null },
      });
      return true;
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2025'
      ) {
        throw new NotFoundException('User not found');
      }
      this.logger.error('logoutUser failed', err as Error);
      throw new InternalServerErrorException('Something went wrong');
    }
  }

  private async updateRefreshToken(userId: string, refreshToken: string) {
    try {
      const saltRounds = Number(this.cfg.get('BCRYPT_SALT_ROUNDS_REFRESH', 10));
      const hash = await bcrypt.hash(refreshToken, saltRounds);
      await this.prisma.postgres.user.update({
        where: { userId },
        data: { refreshToken: hash },
      });
    } catch (err) {
      if (
        err instanceof PrismaClientKnownRequestError &&
        err.code === 'P2025'
      ) {
        throw new NotFoundException('User no longer exists');
      }
      throw err;
    }
  }

  private async signTokens(userId: string, email: string, role: Role) {
    const payload = { sub: userId, email, role };
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtAuthService.generateAccessToken(payload),
      this.jwtAuthService.generateRefreshToken(payload),
    ]);
    return { accessToken, refreshToken };
  }

  async refreshTokens(refreshToken: string): Promise<AuthResponse> {
    let payload: { sub: string; email: string; role: Role };
    try {
      payload = await this.jwtAuthService.verifyRefreshToken(refreshToken);
    } catch {
      throw new ForbiddenException('Refresh Token expired or invalid');
    }

    const user = await this.prisma.postgres.user.findUnique({
      where: { userId: payload.sub },
    });

    if (!user || !user.refreshToken)
      throw new ForbiddenException('Access Denied');

    const RT_Match = await bcrypt.compare(refreshToken, user.refreshToken);
    if (!RT_Match) throw new ForbiddenException('Access Denied');

    const tokens = await this.signTokens(user.userId, user.email, user.role);
    await this.updateRefreshToken(user.userId, tokens.refreshToken);

    return tokens;
  }

  async getUserFromAccessToken(accessToken: string): Promise<SafeUser> {
    const payload = await this.jwtAuthService.verifyAccessToken(accessToken);

    const user = await this.prisma.postgres.user.findUnique({
      where: { userId: payload.sub },
    });

    if (!user) throw new ForbiddenException('User not found');

    const { password, refreshToken, ...rest } = user;
    return rest;
  }
}
