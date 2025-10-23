import {  IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreatePostDto {
  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Event name",
    example: "Event Name",
  })
  text: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Type",
    example: "Type",
  })
  type: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Company Id",
    example: "Company Id",
  })
  companyId: string;
}
