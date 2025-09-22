import { Args, Context, Mutation, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { AuthResResponse } from './type/auth-response';
import { CreateUserDto } from './dtos/create.dto';
import { LoginDto } from './dtos/login.dto';
import { Request, Response } from 'express';
import { LogOutDto } from './dtos/logout.dto';
import { UnauthorizedException } from '@nestjs/common';
import { Public } from './decorators/public.decorator';

export const accessTokenCookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  maxAge: 1000 * 60 * 60,
  secure: false,
};

export const refreshTokenCookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  maxAge: 1000 * 60 * 60 * 24 * 7,
  secure: false,
};

@Resolver()
export class AuthResolver {
  constructor(private authservice: AuthService) {}

  @Mutation(() => AuthResResponse)
  async signup(
    @Args('data') data: CreateUserDto,
    @Context('res') res: Response,
  ): Promise<AuthResResponse> {
    const details = await this.authservice.signupUser(data);
    res.cookie('at', details.accessToken, accessTokenCookieOptions);
    res.cookie('rt', details.refreshToken, refreshTokenCookieOptions);
    return { message: 'Signup successful' };
  }

  @Mutation(() => AuthResResponse)
  async refresh(
    @Context() { req, res }: { req: Request; res: Response },
  ): Promise<AuthResResponse> {
    const refreshToken = (req.cookies as { rt?: string })?.rt;
    if (!refreshToken) throw new UnauthorizedException();
    const details = await this.authservice.refreshTokens(refreshToken);
    res.cookie('rt', details.refreshToken, refreshTokenCookieOptions);
    res.cookie('at', details.accessToken, accessTokenCookieOptions);
    return { message: 'Token Refreshed' };
  }

  @Mutation(() => AuthResResponse)
  async login(
    @Args('data') data: LoginDto,
    @Context('res') res: Response,
  ): Promise<AuthResResponse> {
    const details = await this.authservice.loginUser(data);
    res.cookie('rt', details.refreshToken, refreshTokenCookieOptions);
    res.cookie('at', details.accessToken, accessTokenCookieOptions);
    return { message: 'Login successful' };
  }

  @Public()
  @Mutation(() => Boolean)
  async logout(
    @Args('data') data: LogOutDto,
    @Context('res') res: Response,
  ): Promise<boolean> {
    res.clearCookie('rt', { path: '/' });
    res.clearCookie('at', { path: '/' });
    return this.authservice.logoutUser(data);
  }
}
