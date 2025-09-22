import {
  ObjectType,
  Field,
  Int,
  ID,
  registerEnumType,
  HideField,
} from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsArray, IsEnum, IsNumber, IsString } from 'class-validator';
import { Role } from 'prisma/generated/postgres';

registerEnumType(Role, { name: 'Role' });

@ObjectType()
export class User {
  @Field(() => ID)
  @IsString()
  userId: string;

  @Field()
  @IsString()
  first_name: string;

  @Field()
  @IsString()
  last_name: string;

  @Field()
  @IsString()
  username: string;

  @Field()
  @IsString()
  email: string;

  @Field()
  @IsNumber()
  @Type(() => Number)
  phone: number;

  @Field(() => Role)
  @IsEnum(Role)
  role: Role;

  @Field(() => [Int])
  @IsArray()
  @Type(() => Number)
  orderIds: number[];

  @Field(() => [Int])
  @IsArray()
  @Type(() => Number)
  restaurantIds: number[];

  @Field()
  @IsString()
  address: string;

  @Field()
  @IsString()
  city: string;

  @Field()
  @IsString()
  tempCity: string;

  @Field()
  @IsString()
  state: string;

  @HideField()
  @IsString()
  password: string;

  @Field()
  @IsString()
  profilePic: string;

  @HideField()
  @IsString()
  refreshToken: string;

  @Field()
  createdAt: Date;
  @Field()
  updatedAt: Date;
}
