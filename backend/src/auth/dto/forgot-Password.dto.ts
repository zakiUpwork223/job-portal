import { IsEmail, IsNotEmpty } from "@nestjs/class-validator";
import { Transform } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";

export class ForgotPasswordDto {
  @IsEmail({}, { message: "Invalid Email" })
  @IsNotEmpty()
  @Transform(({ value }) => value.toLowerCase())
  @ApiProperty({
    description: "User's email address for password reset",
    example: "Dev5@gmail.com",
  })
  email: string;
}
