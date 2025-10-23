import { Transform } from "class-transformer";
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator

export enum ConnectionStatusEnum {
  PENDING="PENDING",
  APPROVED="APPROVED",
  DECLINED="DECLINED",
  CANCELED="CANCELED",
}

export class CreateConnectionDto {
  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Requester",
    example: "Requester",
  })
  requesterId: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Reciever",
    example: "Reciever",
  })
  recieverId: string;

  @IsOptional()
  @IsString()
  @IsEnum(ConnectionStatusEnum)
  @ApiProperty({
    description: "PENDING",
    example: "PENDING",
  })
  status: any;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "User Id",
    example: "User Id",
  })
  userId: any;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "room Id",
    example: "room Id",
  })
  roomId: string;
}
