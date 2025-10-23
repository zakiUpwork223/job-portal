import { Transform } from "class-transformer";
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator
import { OrganizationType } from "../enums/enum";

export class CompanyDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @ApiProperty({
    description: "Company name",
    example: "Example Company",
  })
  name: string;

  @IsNotEmpty()
  @IsString()
  @IsEmail({}, { message: "Invalid Email" })
  @Transform(({ value }) => value.toLowerCase())
  @ApiProperty({
    description: "Company email address",
    example: "company@example.com",
  })
  email: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Company website",
    example: "www.example.com",
  })
  website: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Company industry",
    example: "Information Technology",
  })
  industry: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Organization size",
    example: "Large",
  })
  organizationSize: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Company tagline",
    example: "Connecting the world",
  })
  tagLine: string;

  @IsNotEmpty()
  @IsString()
  @IsEnum(OrganizationType)
  @ApiProperty({
    description: "Organization type",
    example: "SERVICES_BASED",
  })
  organizationType: OrganizationType;

  @IsOptional()
  logo: Express.Multer.File;
}
