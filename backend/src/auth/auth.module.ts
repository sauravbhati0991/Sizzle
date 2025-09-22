import { Module } from '@nestjs/common';
import { JwtAuthService } from './jwt.service';
import { AuthResolver } from './auth.resolver';
import { AuthService } from './auth.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule],
  providers: [JwtAuthService, AuthResolver, AuthService],
  exports: [JwtAuthService, AuthService],
})
export class AuthModule {}
