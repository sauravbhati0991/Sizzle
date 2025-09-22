import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from '../auth.service';
import { GqlExecutionContext } from '@nestjs/graphql';
import { Request, Response } from 'express';
import { JwtAuthService, JwtPayload } from '../jwt.service';
import {
  accessTokenCookieOptions,
  refreshTokenCookieOptions,
} from '../auth.resolver';
import { Reflector } from '@nestjs/core';

export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
}

@Injectable()
export class GqlAuthGuard implements CanActivate {
  constructor(
    private jwtAuthService: JwtAuthService,
    private authservice: AuthService,
    private reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>('isPublic', [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }
    const ctx = GqlExecutionContext.create(context);
    const { req, res }: { req: AuthenticatedRequest; res: Response } =
      ctx.getContext();

    const accessToken = (req.cookies as { at?: string })?.at;
    const refreshToken = (req.cookies as { rt?: string })?.rt;

    try {
      if (!accessToken) throw new Error('No access token');
      const payload = await this.jwtAuthService.verifyAccessToken(accessToken);
      req.user = payload;
      return true;
    } catch {
      if (!refreshToken) {
        throw new UnauthorizedException();
      }
      try {
        const newTokens = await this.authservice.refreshTokens(refreshToken);
        res.cookie('rt', newTokens.refreshToken, refreshTokenCookieOptions);
        res.cookie('at', newTokens.accessToken, accessTokenCookieOptions);
        const payload = await this.jwtAuthService.verifyAccessToken(
          newTokens.accessToken,
        );
        req.user = payload;
        return true;
      } catch {
        throw new UnauthorizedException();
      }
    }
  }
}
