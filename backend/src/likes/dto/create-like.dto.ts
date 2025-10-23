import { IsBoolean, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator

export class LikeRequestDto {
  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "User Id",
    example: "User Id",
  })
  userId: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Company Id",
    example: "Company Id",
  })
  companyId: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Type",
    example: "Type",
  })
  type: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Post Id",
    example: "Post Id",
  })
  postId: string;

  @IsNotEmpty()
  @IsBoolean()
  @ApiProperty({
    description: "Liked or not",
    example: "true",
  })
  like: boolean;
}
