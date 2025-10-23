import { IsBoolean, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger"; // Import the ApiProperty decorator

export enum NotificationTypeEnum {
	MESSAGE="MESSAGE",
	EVENT="EVENT",
	CONNECTION_REQUEST="CONNECTION_REQUEST",
	CONNECTION_APPROVAL="CONNECTION_APPROVAL"
  }

export class CreateNotificationDto {
  @IsNotEmpty()
  @IsString()
  @IsEnum(NotificationTypeEnum)
  @ApiProperty({
    enum: NotificationTypeEnum,
    description: "Notification's Type",
    example: "Message",
  })
  type: NotificationTypeEnum;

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
    description: "Event Id",
    example: "Event Id",
  })
  eventId: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Event id",
    example: "Event id",
  })
  messageId: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "connection id",
    example: "connection id",
  })
  connectionId: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "room id",
    example: "room id",
  })
  roomId: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "User room id",
    example: "User room id",
  })
  userRoomId: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Company id",
    example: "Company id",
  })
  companyId: string;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({
    description: "read true/false",
    example: "read true/false",
  })
  read: boolean;
}

export class NotificationRoomJoinDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "User Id",
    example: "User Id",
  })
  userId: string;
}

export class RecieveNotificationDto {
	@IsOptional()
	@IsString()
	@ApiProperty({
	  description: "User Id",
	  example: "User Id",
	})
	userId: any;
}

export class NotificationRoomDto {
	@IsOptional()
	@IsString()
	@ApiProperty({
	  description: "User Id",
	  example: "User Id",
	})
	userId: any;
}

export class EventNotificationDto {
	@IsOptional()
	@IsString()
	@ApiProperty({
	  description: "userid",
	  example: "userid",
	})
	userId: any;

  @IsNotEmpty()
	@IsString()
	@ApiProperty({
	  description: "organizer",
	  example: "organizer",
	})
  organizer:string

  @IsNotEmpty()
	@IsString()
	@ApiProperty({
	  description: "eventid",
	  example: "eventid",
	})
  eventId:string
}
