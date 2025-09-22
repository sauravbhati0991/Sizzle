import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';
import { Transform } from 'class-transformer';

@InputType()
export class LoginDto {
  @Field(() => String, { description: 'Email / username / phone ' })
  @IsNotEmpty({ message: 'This field is required' })
  @Transform(({ value }: { value: string | number }) => value.toString())
  identifier!: string;

  @Field(() => String)
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  @IsString()
  password!: string;
}
