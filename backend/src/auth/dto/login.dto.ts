import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
} from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";

export class LogInDto {
  @IsString()
  @IsEmail({}, { message: "Invalid Email" })
  @Transform(({ value }) => value.toLowerCase())
  @ApiProperty({
    description: "User's email address",
    example: "Dev5@gmail.com",
  })
  email: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "User's password",
    example: "Dev@1234",
  })
  password: string;
}
