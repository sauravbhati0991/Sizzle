import { Field, InputType, Int } from '@nestjs/graphql';
import { IsArray, IsInt, IsOptional, IsString, Min } from 'class-validator';

@InputType()
export class CityName {
  @Field(() => Int, { defaultValue: 10 })
  @IsInt()
  @Min(1, { message: 'Take must be at least 1' })
  take: number;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  cursor?: string;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  search?: string;
}

@InputType()
export class RestaurantFilterInput {
  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  city?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  cuisine?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  name?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  rating?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  rating_count?: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  restaurant_id?: number;

  @Field({ nullable: true })
  @IsOptional()
  createdAt?: Date;

  @Field({ nullable: true })
  @IsOptional()
  updatedAt?: Date;

  @Field(() => [Int], { nullable: true })
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  managers?: number[];
}
