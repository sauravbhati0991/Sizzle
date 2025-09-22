import { Field, InputType, Int } from '@nestjs/graphql';
import { Transform } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  MinLength,
  ValidateIf,
} from 'class-validator';
import { Role } from 'prisma/generated/postgres';

@InputType()
export class CreateUserDto {
  @Field()
  @IsNotEmpty({ message: 'Email is required' })
  @Transform(({ value }: { value: string }) => value.trim().toLowerCase())
  @IsEmail({}, { message: 'Invalid Email' })
  email!: string;

  @Field()
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  @IsString()
  password!: string;

  @Field()
  @IsNotEmpty({ message: 'Confirm password is required' })
  @MinLength(6, { message: 'Confirm password must be at least 6 characters' })
  @IsString()
  confirmPassword!: string;

  @Field()
  @IsNotEmpty({ message: 'First name required' })
  @IsString()
  @Transform(({ value }: { value: string }) => value.trim())
  first_name!: string;

  @Field()
  @IsNotEmpty({ message: 'Last name required' })
  @IsString()
  @Transform(({ value }: { value: string }) => value.trim())
  last_name!: string;

  @Field()
  @IsNotEmpty({ message: 'Username Required' })
  @IsString()
  @Transform(({ value }: { value: string }) => value.trim().toLowerCase())
  username!: string;

  @Field(() => Role)
  @IsNotEmpty({ message: 'Role Required' })
  role!: Role;

  @Field()
  @IsNotEmpty({ message: 'Address Required' })
  @IsString()
  address!: string;

  @Field()
  @IsNotEmpty({ message: 'City Required' })
  @IsString()
  city!: string;

  @Field()
  @IsNotEmpty({ message: 'State Required' })
  @IsString()
  state!: string;

  @Field()
  @IsNumber()
  @IsNotEmpty({ message: 'Phone no. Required' })
  phone!: number;

  @Field(() => [Int], { nullable: true })
  @ValidateIf((o: CreateUserDto) => o.role === Role.manager)
  @ArrayNotEmpty({ message: 'Manager must manage at least one restaurant' })
  @IsInt({ each: true, message: 'Restaurant IDs must be integers' })
  restaurantIds!: number[];
}
