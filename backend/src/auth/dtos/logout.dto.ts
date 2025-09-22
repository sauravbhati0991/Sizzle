import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';

@InputType()
export class LogOutDto {
  @Field()
  @IsNotEmpty({ message: 'Unique identifier is required' })
  identifier: string;
}
