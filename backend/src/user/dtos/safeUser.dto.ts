import { ObjectType, Field, Int } from '@nestjs/graphql';
import { IsEmail, IsEnum, IsNumber, IsString } from 'class-validator';
import { Role } from 'prisma/generated/postgres';

@ObjectType()
export class SafeUser {
  @Field()
  @IsString()
  userId: string;

  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsString()
  username: string;

  @Field()
  @IsString()
  first_name: string;

  @Field()
  @IsString()
  last_name: string;

  @Field()
  @IsNumber()
  phone: number;

  @Field(() => Role)
  @IsEnum(Role)
  role: Role;

  @Field()
  @IsString()
  city: string;

  @Field()
  @IsString()
  tempCity: string;

  @Field()
  @IsString()
  state: string;

  @Field()
  @IsString()
  address: string;

  @Field()
  @IsString()
  profilePic: string;

  @Field(() => [Int])
  orderIds: number[];

  @Field(() => [Int])
  restaurantIds: number[];

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
