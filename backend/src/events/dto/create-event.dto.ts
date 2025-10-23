// create-event.dto.ts
import { IsEnum, IsOptional, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "@nestjs/class-validator";

enum EventTypes {
  ONLINE="ONLINE",
  OFFLINE="OFFLINE"
}

export class AttendEvent {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: "Event Id",
    example: "Some event id",
  })
  eventId: string;
}

export class MarkNotification {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: "notification Id",
    example: "Some notification id",
  })
  notificationId: string;
}

export class EventDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: "Event text",
    example: "Some event text",
  })
  title: string;

  @IsString()
  @IsNotEmpty()
  @IsEnum(EventTypes)
  @ApiProperty({
    description: "Event event type",
    example: "Some event event type",
  })
  eventType: EventTypes;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: "Event event timezone",
    example: "Some event event timezone",
  })
  timezone: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: "Event event start time",
    example: "Some event event start time",
  })
  startTime: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: "Event event end time",
    example: "Some event event end time",
  })
  endTime: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: "Event event start date",
    example: "Some event event start date",
  })
  startDate: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: "Event event end date",
    example: "Some event event end date",
  })
  endDate: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    description: "Event event description",
    example: "Some event event description",
  })
  description: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    description: "Event event topic",
    example: "Some event event topic",
  })
  topic: string;

  @ApiProperty({
    description: "Event logo",
    example: "Some event logo",
  })
  @IsOptional()
  logo: string;

  @ApiProperty({
    description: "speakers",
    example: "speakers",
  })
  @IsOptional()
  speakers:any
}
