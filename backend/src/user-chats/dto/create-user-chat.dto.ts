import { IsNotEmpty, IsString } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator
import { IsOptional } from "class-validator";

export class ChatRoomDto {
  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Room creater Id",
    example: "Room creater Id",
  })
  roomCreaterId: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Room Accepter Id",
    example: "Room Accepter Id",
  })
  roomAccepterId: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Room Id",
    example: "Room Id",
  })
  roomId: string;
}

export class RoomMessagesDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Room creater Id",
    example: "Room creater Id",
  })
  roomId: string;
}

export class MessageDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Room Id",
    example: "Room Id",
  })
  roomId: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "User Id",
    example: "User Id",
  })
  author: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Room Id",
    example: "Room Id",
  })
  message: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Logo",
    example: "Logo",
  })
  file: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "Time",
    example: "Time",
  })
  time: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Time",
    example: "Time",
  })
  sendTo: string;
}
