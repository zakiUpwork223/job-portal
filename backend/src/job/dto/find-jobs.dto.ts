import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  MinLength,
  IsNumber,
} from "@nestjs/class-validator";
import { Type } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator
import { JobType, WorkPlaceType } from "./enums/enum";

export class FindJobDto {
  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Name of the company",
    example: "Example Company",
  })
  companyName: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Location of the job",
    example: "New York",
  })
  location: string;

  @IsOptional()
  @IsEnum(JobType)
  @ApiProperty({
    description: "Type of job",
    example: "FULLTIME",
  })
  jobType: JobType = JobType.FULLTIME;

  @IsOptional()
  @IsEnum(WorkPlaceType)
  @ApiProperty({
    description: "Type of workplace",
    example: "ONSITE",
  })
  workplaceType: WorkPlaceType = WorkPlaceType.ONSITE;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({
    description: "Minimum experience required for the job",
    example: 2,
  })
  minExperience: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({
    description: "Maximum experience required for the job",
    example: 5,
  })
  maxExperience: number;

  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  @ApiProperty({
    description: "Page number for pagination",
    example: 1,
  })
  pageNumber: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  @ApiProperty({
    description: "Number of items per page",
    example: 10,
  })
  pageSize: number = 10;
}
