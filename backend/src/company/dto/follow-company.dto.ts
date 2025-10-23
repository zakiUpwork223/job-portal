import { Transform } from "class-transformer";
import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator
import { OrganizationType } from "../enums/enum";

export class FollowCompanyDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Company Id",
    example: "Company Id",
  })
  companyId: string;

  @IsNotEmpty()
  @IsBoolean()
  @ApiProperty({
    description: "Follow Value",
    example: "true",
  })
  follow: boolean;
}
