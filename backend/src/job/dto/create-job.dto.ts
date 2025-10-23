import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsString, IsEnum } from "class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator
import { JobStatus } from "./enums/enum";

export class CreateJobDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Title of the job",
    example: "Software Engineer",
  })
  jobTitle: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Type of job",
    example: "Full-time",
  })
  jobType: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Type of workplace",
    example: "Office",
  })
  workplaceType: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "End time of the job",
    example: "dd/mm/yyyy",
  })
  endTime: string;

  @IsOptional()
  @IsEnum(JobStatus)
  @ApiProperty({
    description: "Status of the job",
    example: "ACTIVE",
  })
  jobStatus: JobStatus = JobStatus.ACTIVE;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Location of the job",
    example: "New York",
  })
  location: string;

  @IsNotEmpty()
  @IsArray()
  @ApiProperty({
    description: "Skills required for the job",
    example: ["JavaScript", "React"],
  })
  skills: string[];

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Pay rate for the job",
    example: "$70,000 - $90,000",
  })
  payRate: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({
    description: "Number of applicants for the job",
    example: 0,
  })
  applicantCount: number;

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

  @IsNotEmpty()
  @IsString()
  @IsOptional()
  @ApiProperty({
    description: "Description of the job",
    example: "Join our team and work on exciting projects!",
  })
  description: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "ID of the company associated with the job",
    example: "fd74b622-4792-48b8-847e-8661e7660ba5",
  })
  companyId: string;
}
