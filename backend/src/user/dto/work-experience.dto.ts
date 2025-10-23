import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsBoolean,
} from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator
import { JobType, WorkPlaceType } from "./enums/enum";

export class WorkExperienceDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Job title",
    example: "Software Developer",
  })
  jobTitle: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Company name",
    example: "ABC Inc.",
  })
  companyName: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Start time",
    example: "2020-01-01",
  })
  startTime: any;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "End time",
    example: "2022-12-31",
  })
  endTime: any;

  @IsNotEmpty()
  @IsEnum(JobType)
  @ApiProperty({
    enum: JobType,
    description: "Job type",
    example: JobType.FULLTIME,
  })
  jobType: JobType = JobType.FULLTIME;

  @IsOptional()
  @IsEnum(WorkPlaceType)
  @ApiProperty({
    enum: WorkPlaceType,
    description: "Workplace type",
    example: WorkPlaceType.ONSITE,
  })
  workPlace_Type: WorkPlaceType = WorkPlaceType.ONSITE;

  @IsOptional()
  @IsBoolean()
  currentlyWorking: boolean;
}
