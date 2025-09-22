import { Field, ObjectType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsArray, IsBoolean, IsString, ValidateNested } from 'class-validator';

@ObjectType()
class City {
  @Field()
  @IsString()
  city: string;
}

@ObjectType()
export class InfiniteCity {
  @Field(() => [City])
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => City)
  cityname: City[];

  @Field(() => String, { nullable: true })
  @IsString()
  nextCursor?: string;

  @Field(() => Boolean)
  @IsBoolean()
  hasMore: boolean;
}
