import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  UseGuards,
  MaxFileSizeValidator,
  ParseFilePipe,
  UploadedFile,
  UseInterceptors,
  Query,
  UploadedFiles,
} from "@nestjs/common";
import {
  FileFieldsInterceptor,
  FileInterceptor,
} from "@nestjs/platform-express";
import { ApiBearerAuth, ApiTags, ApiOperation } from "@nestjs/swagger";

import { User } from "@prisma/client";

import { AttendEvent, EventDto, MarkNotification } from "./dto/create-event.dto";
import { JwtGuard } from "src/auth/guard";
import { GetUser } from "src/shared";
import { ApiResponseTags } from "src/shared/decorators/api-response-tags.decorator";
import { EventsService } from "./events.service";
import { Pagination } from "src/shared/decorators/pagination.decorator";

@ApiBearerAuth("Authorization")
@UseGuards(JwtGuard)
@ApiTags("Events")
@ApiResponseTags()
@Controller("event")
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post("/createNewEvent")
  @UseInterceptors(FileInterceptor("logo"))
  @ApiOperation({
    summary: "Create a new event",
    description: "Upload a logo and create a new event",
  })
  async create(
    @Body() createEventDetails: EventDto,
    @GetUser() user,
    @UploadedFile(
      new ParseFilePipe({
        validators: [new MaxFileSizeValidator({ maxSize: 5000000 })],
      })
    )
    logo: Express.Multer.File
  ) {
    const response = await this.eventsService.create(
      createEventDetails,
      logo,
      user
    );
    return response;
  }

  @Get("/eventsList")
  @ApiOperation({
    summary: "Get all events",
    description: "Retrieve a list of all events for the authenticated user",
  })
  async findAll(
    @GetUser() user: User,
    @Pagination() pagination: { page: number; limit: number; offset: number }
  ) {
    const response = await this.eventsService.findAll(user.id,pagination);
    return response;
  }

  @Post("/attend-event")
  @ApiOperation({
    summary: "Get all events",
    description: "Retrieve a list of all events for the authenticated user",
  })
  async attendWithdrawEvent(
    @GetUser() user: User,
    @Body() data:AttendEvent
  ) {
    const response = await this.eventsService.attendWithdrawEvent(user,data);
    return response;
  }

  @Get("/genericEvents")
  @ApiOperation({
    summary: "Get all events",
    description: "Retrieve a list of all events",
  })
  async genericEvents(
    @GetUser() user: User,
    @Pagination() pagination: { page: number; limit: number; offset: number }
  ) {
    const response = await this.eventsService.genericEvents(pagination,user);
    return response;
  }

  @Get("/getEventById/:id")
  @ApiOperation({
    summary: "Get an event by ID",
    description: "Retrieve an event by its ID",
  })
  async findOne(@Param("id") id: string) {
    const response = await this.eventsService.findOne(id);
    return response;
  }

  @Get("search-events")
  @ApiOperation({
    summary: "Get all events by text",
    description: "Retrieve a list of all events based on a search query",
  })
  async searchEvents(@Query("keyText") keyText: string) {
    const response = await this.eventsService.searchEvents({ keyText });
    return response;
  }

  @Put("/updateEventById/:id")
  @UseInterceptors(FileFieldsInterceptor([{ name: "logo", maxCount: 1 }]))
  @ApiOperation({
    summary: "Update an event by ID",
    description: "Update an event by its ID",
  })
  async update(
    @Param("id") id: string,
    @Body() updateEventDetails: EventDto,
    @UploadedFiles()
    files: {
      logo?: Express.Multer.File[];
    }
  ) {
    const response = await this.eventsService.update(
      id,
      updateEventDetails,
      files
    );
    return response;
  }

  @Delete("/deleteEventById/:id")
  @ApiOperation({
    summary: "Delete an event by ID",
    description: "Delete an event by its ID",
  })
  async remove(@Param("id") id: string) {
    const response = await this.eventsService.remove(id);
    return response;
  }

  @Get("organizer-notifications/:organizer_id")
  @ApiOperation({
    summary: "Get all organizer notification events",
    description: "Get all organizer notification events",
  })
  async organizerEventsNotification(@Param("organizer_id") organizer_id:string, @Pagination() pagination: { page: number; limit: number; offset: number }) {
    const response = await this.eventsService.organizerEventsNotification(organizer_id,pagination);
    return response;
  }

  @UseGuards(JwtGuard)
  @Post("mark-notification")
  async markAsRead(
   @Body() data:MarkNotification
  ) {
    const response = await this.eventsService.markAsRead(data);
    return response;
  }
}
