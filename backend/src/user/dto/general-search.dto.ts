import { IsNotEmpty, IsString } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator
import { IsBoolean, IsOptional } from "class-validator";

export class GenrealSearchDto {

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Country",
    example: "United States",
  })
  text: string;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({
    description: "User",
    example: "User Name",
  })
  user: boolean;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({
    description: "Company",
    example: "Comapany Name",
  })
  company: boolean;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({
    description: "Jobs Description",
    example: "Jobs Name",
  })
  job: boolean;
}
