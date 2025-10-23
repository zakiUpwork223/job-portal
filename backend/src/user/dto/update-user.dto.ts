import {
  IsEmail,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
  ValidateNested,
  IsNotEmpty,
  IsBoolean,
} from "@nestjs/class-validator";
import { Transform } from "class-transformer";
import { Type } from "class-transformer";
import { EducationDto } from "./education.dto";
import { WorkExperienceDto } from "./work-experience.dto";
import { AddressDto } from "./address.dto";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  @ApiProperty({
    description: "User's full name",
    example: "John Doe",
  })
  fullName?: string;

  @IsOptional()
  @IsString()
  @MinLength(3)
  @ApiProperty({
    description: "User's middle name",
    example: "Middle",
  })
  middleName?: string;

  @IsOptional()
  @IsString()
  @MinLength(3)
  @ApiProperty({
    description: "User's last name",
    example: "Doe",
  })
  lastName?: string;

  @IsOptional()
  @IsString()
  @IsEmail({}, { message: "Invalid Email" })
  @Transform(({ value }) => value.toLowerCase())
  @ApiProperty({
    description: "User's email address",
    example: "user@example.com",
  })
  email: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "User's mobile phone number",
    example: "1234567890",
  })
  mobilePhone?: string;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({
    description: "User's availability status",
    example: true,
  })
  availability?: boolean;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "User's WhatsApp number",
    example: "1234567890",
  })
  whatsapp?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "User's head title",
    example: "Software Developer",
  })
  headTitle?: string;

  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(1000)
  @ApiProperty({
    description: "User's bio",
    example: "A software developer with a passion for coding.",
  })
  bio?: string;

  @IsOptional()
  @Type(() => EducationDto)
  @ValidateNested({ each: true })
  @ApiProperty({
    type: [EducationDto],
    description: "User's education details",
  })
  education?: EducationDto[];

  @IsOptional()
  @Type(() => WorkExperienceDto)
  @ValidateNested({ each: true })
  @ApiProperty({
    type: [WorkExperienceDto],
    description: "User's work experience details",
  })
  work_experience?: WorkExperienceDto[];

  @IsOptional()
  @Type(() => AddressDto)
  @ApiProperty({
    type: AddressDto,
    description: "User's address",
  })
  address: AddressDto;

  @IsOptional()
  @IsString()
  @Matches(
    /^(?=[A-Za-z0-9@#$%^&*()+!={}~`_\[\]\'\\/:;,.<>?~"|\-\[\]]+$)(?=.*[a-z])(?=.*[0-9])(?=.*[@#$%^&*()+!={}~`_\[\]\'\\/:;,.<>?~"|\-\[\]]).{8,}$/,
    {
      message:
        "Password should contain at least 8 characters with 1 special character and 1 number",
    }
  )
  @ApiProperty({
    description: "User's new password",
    example: "NewPassword123!",
  })
  password: string;
}
