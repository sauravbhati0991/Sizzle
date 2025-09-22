import { Field, ID, ObjectType } from '@nestjs/graphql';
import { User } from '../../user/dtos/user-model';
import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

@ObjectType()
export class Restaurant {
  /** Primary key */
  @Field(() => ID)
  @IsInt()
  restaurant_id: number;

  @Field(() => String)
  @IsString()
  city: string;

  @Field(() => String)
  @IsString()
  name: string;

  /** Average rating, e.g. 4.3 */
  @Field(() => String)
  @IsString()
  rating: string;

  /** How many people rated */
  @Field(() => String)
  @IsString()
  rating_count: string;

  @Field(() => String)
  @IsString()
  address: string;

  @Field(() => String)
  @IsString()
  cuisine: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  /** Managers of this restaurant (many‑to‑many) */
  @Field(() => [User], { nullable: 'items' })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => User)
  managers?: User[];
}
