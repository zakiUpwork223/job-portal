import { Transform } from "class-transformer";
import { IsEmail, IsNotEmpty, IsString, Matches, MinLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator

export class ApplyJobDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @ApiProperty({
    description: "Applicant's full name",
    example: "John Doe",
  })
  name: string;

  @IsNotEmpty()
  @IsString()
  @IsEmail({}, { message: "Invalid Email" })
  @Transform(({ value }) => value.toLowerCase())
  @ApiProperty({
    description: "Applicant's email address",
    example: "applicant@example.com",
  })
  email: string;

  @IsNotEmpty()
  @Matches(/^(\+966[0-9]{9}|\+923[0-9]{9})$/, {
    message: "Invalid phone number format for Pakistan or Saudi Arabia",
  })
  @ApiProperty({
    description: "Applicant's mobile phone number",
    example: "+966123456789",
  })
  mobilePhone: string;
}
