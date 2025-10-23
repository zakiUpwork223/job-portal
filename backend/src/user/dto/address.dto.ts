import { IsNotEmpty, IsString } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator

export class AddressDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Country",
    example: "United States",
  })
  country: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "City",
    example: "New York",
  })
  city: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "House Number",
    example: "123 Main Street",
  })
  houseNo: string;
}
