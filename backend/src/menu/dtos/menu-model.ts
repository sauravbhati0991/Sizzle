import { Field, Int, ObjectType } from '@nestjs/graphql';
import { IsInt, IsJSON, IsString } from 'class-validator';
import { GraphQLJSON } from 'graphql-scalars';

@ObjectType()
export class Menu {
  @Field(() => String)
  @IsString()
  id: string;

  @Field(() => Int)
  @IsInt()
  restaurant_id: number;

  @Field(() => GraphQLJSON)
  @IsJSON()
  menu: JSON;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
