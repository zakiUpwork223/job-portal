import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CompanyChatRoomDto {
	@IsOptional()
	@IsString()
	@ApiProperty({
	  description: "Room creater Id",
	  example: "Room creater Id",
	})
	companyRoomCreaterId: string;
  
	@IsOptional()
	@IsString()
	@ApiProperty({
	  description: "Room Accepter Id",
	  example: "Room Accepter Id",
	})
	companyRoomAccepterId: string;
}

export class CompanyMessageDto {
	@IsNotEmpty()
	@IsString()
	@ApiProperty({
	  description: "Room Id",
	  example: "Room Id",
	})
	roomId: string;
  
	@IsOptional()
	@IsString()
	@ApiProperty({
	  description: "User Id",
	  example: "User Id",
	})
	author: string;

	@IsOptional()
	@IsString()
	@ApiProperty({
	  description: "Company Id",
	  example: "Company Id",
	})
	company: string;

	@IsOptional()
	@IsString()
	@ApiProperty({
		description: "Logo",
		example: "Logo",
	})
  	file: string;
  
	@IsOptional()
	@IsString()
	@ApiProperty({
	  description: "Room Id",
	  example: "Room Id",
	})
	message: string;
  
	@IsNotEmpty()
	@IsString()
	@ApiProperty({
	  description: "Time",
	  example: "Time",
	})
	time: string;

	@IsNotEmpty()
	@IsString()
	@ApiProperty({
	  description: "Type",
	  example: "Type",
	})
	type: string;
  }