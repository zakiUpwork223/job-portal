import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
  ValidateNested,
} from "@nestjs/class-validator";
import { Role } from "@prisma/client";
import { Transform, Type } from "class-transformer";
import { IsBase64 } from "class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator
import { EducationDto, WorkExperienceDto } from "src/user/dto";

export class SignUpDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @ApiProperty({
    description: "User's full name",
    example: "John Doe",
  })
  fullName: string;

  @IsString()
  @IsEmail({}, { message: "Invalid Email" })
  @Transform(({ value }) => value.toLowerCase())
  @ApiProperty({
    description: "User's email address",
    example: "johndoe@example.com",
  })
  email: string;

  @IsNotEmpty()
  @IsString()
  @Matches(
    /^(?=[A-Za-z0-9@#$%^&*()+!={}~`_\[\]\'\\/:;,.<>?~"|\-\[\]]+$)(?=.*[a-z])(?=.*[0-9])(?=.*[@#$%^&*()+!={}~`_\[\]\'\\/:;,.<>?~"|\-\[\]]).{8,}$/,
    {
      message:
        "Password should contain at least 8 characters with 1 special character and 1 number",
    }
  )
  @ApiProperty({
    description: "User's password",
    example: "Strong@Password123",
  })
  password: string;

  @IsNotEmpty()
  // @Matches(/^(\+966[0-9]{9}|\+923[0-9]{9})$/, {
  //   message: "Invalid phone number format for Pakistan or Saudi Arabia",
  // })
  @IsString()
  @ApiProperty({
    description: "User's mobile phone",
    example: "+1234567890",
  })
  mobilePhone: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  @ApiProperty({
    description: "User's bio",
    example: "A brief bio about the user.",
  })
  bio: string;

  @IsNotEmpty()
  @IsString()
  @IsEnum(Role)
  @ApiProperty({
    enum: Role,
    description: "User's role",
    example: "USER",
  })
  role: Role = Role.USER;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => EducationDto)
  @ApiProperty({
    type: [EducationDto],
    description: "User's education",
    example: [
      {
        institute: "School Name",
        degree: "B.Sc.",
        startTime: "dd/mm/yyyy",
        endTime: "dd/mm/yyyy",
      },
    ],
  })
  education: EducationDto[];

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => WorkExperienceDto)
  @ApiProperty({
    type: [WorkExperienceDto],
    description: "User's work experience",
    example: [
      {
        jobTitle: "Software Engineer",
        companyName: "The Dev Corporate",
        startTime: "dd/mm/yyyy",
        endTime: "dd/mm/yyyy",
        jobType: "FULLTIME",
        workPlace_Type: "ONSITE",
      },
    ],
  })
  work_experience: WorkExperienceDto[];

  @IsOptional()
  @IsBase64()
  avatar?: string;
}
