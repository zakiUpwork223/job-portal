import { IsNotEmpty } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator

export class SocialDto {
  @IsNotEmpty()
  @ApiProperty({
    description: "Social token",
    example:
      "AQUc-0ix9Tzn_QD0UvsFI3-Ekjj7RZHyJDvLO6nZKx7HoWVemkxPN73JXOVPEGaQnn0SdZ8B8nUeFusjy9es5QSjIkVcJUuAVBCaT1DlV8vdTQclE1Pny9_nJBuUBneKbqtCZIM1BQP1N2V6OBJB8kmeXwhrQ29ujebZETep9EkSST7Rv15LQSb_15-264M7ja6i6HK2J3piLto2kzPsLrEyVNXgN7ttl6EjHks9kOrNl5in3jlNKuOYGwcpmsjcoH9VUVnZqYox1XN3RncC7GM6TsSTCHR_5nWnV8FBKIXFP-VUZ7SYLFeTtzQ_lO9railDZ2ra-5uYW-cpBfxVCpsVI0Z4gg",
  })
  token: string;
}
