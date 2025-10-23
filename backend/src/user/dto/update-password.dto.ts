import { IsNotEmpty, IsString, Matches } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator

export class UpdatePasswordDto {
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
    description: "Old password for verification",
    example: "OldPassword123!",
  })
  oldPassword: string;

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
    description: "New password for the user",
    example: "NewPassword123!",
  })
  newPassword: string;
}
