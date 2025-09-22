import { Field, ObjectType } from '@nestjs/graphql';
import { IsString } from 'class-validator';

@ObjectType()
export class AuthResponse {
  @Field()
  @IsString()
  accessToken!: string;

  @Field()
  @IsString()
  refreshToken!: string;
}

@ObjectType()
export class AuthResResponse {
  @Field()
  @IsString()
  message: string;
}
