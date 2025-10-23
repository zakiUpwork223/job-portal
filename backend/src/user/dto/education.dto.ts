import { IsNotEmpty, IsOptional, IsString } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator

export class EducationDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Name of the institute",
    example: "University of Example",
  })
  institute: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Educational degree obtained",
    example: "Bachelor of Science",
  })
  degree: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Start date of education",
    example: "2018-09-01",
  })
  startTime: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "End date of education",
    example: "2022-06-30",
  })
  endTime: string;
}
