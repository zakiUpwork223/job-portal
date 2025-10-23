import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  ParseFilePipeBuilder,
  Post,
  Put,
  Query,
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import {
  FileFieldsInterceptor,
  FileInterceptor,
} from "@nestjs/platform-express";
import { User } from "@prisma/client";
import { GetUser } from "src/shared";
import { JwtGuard } from "src/auth/guard";
import {
  EducationDto,
  ResetPasswordDto,
  UpdatePasswordDto,
  UpdateUserDto,
  WorkExperienceDto,
} from "./dto";
import { UserService } from "./user.service";
import { ApiBearerAuth, ApiTags, ApiOperation } from "@nestjs/swagger";
import { ApiResponseTags } from "src/shared/decorators/api-response-tags.decorator";
import { GenrealSearchDto } from "./dto/general-search.dto";
import { Pagination } from "src/shared/decorators/pagination.decorator";
import { RoomMessagesDto } from "src/user-chats/dto/create-user-chat.dto";

@ApiBearerAuth("Authorization")
@ApiTags("User")
@ApiResponseTags()
@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get("me")
  @UseGuards(JwtGuard)
  @ApiOperation({
    summary: "Get user profile",
    description: "Retrieve the user's own profile",
  })
  getMe(@GetUser() user: User) {
    return this.userService.getMe(user);
  }

  @Get("UsersList")
  // @UseGuards(JwtGuard)
  @ApiOperation({
    summary: "Get all users list",
    description: "Retrieve a list of all users",
  })
  getAllUsersList(@Pagination() pagination: { page: number; limit: number; offset: number }) {
    return this.userService.getAllUsersList(pagination);
  }

  @Get("userById/:id")
  @UseGuards(JwtGuard)
  @ApiOperation({
    summary: "Get user by ID",
    description: "Retrieve a user by their ID",
  })
  getUserById(@Param("id") id: string) {
    return this.userService.getUserById(id);
  }

  @Get("company-suggestions")
  @UseGuards(JwtGuard)
  @ApiOperation({
    summary: "Get company suggestions",
    description: "Retrieve company suggestions based on a query",
  })
  getCompanySuggestions(@Query("query") query: string): Promise<any> {
    return this.userService.getCompanySuggestions(query);
  }

  @HttpCode(200)
  @Get(":id/verify/:token")
  @ApiOperation({
    summary: "Verify user token",
    description: "Verify a user token for authentication",
  })
  verifyToken(@Param("id") id: string, @Param("token") token: string) {
    return this.userService.verifyToken(id, token);
  }

  @Put("reset-password")
  @UseGuards(JwtGuard)
  @ApiOperation({
    summary: "Reset user password",
    description: "Reset the user's password",
  })
  resetPassword(@GetUser() user: User, @Body() dto: ResetPasswordDto) {
    return this.userService.resetPassword(user.id, dto);
  }

  @Put("update-password")
  @UseGuards(JwtGuard)
  @ApiOperation({
    summary: "Update user password",
    description: "Update the user's password",
  })
  updatePassword(@GetUser() user: User, @Body() dto: UpdatePasswordDto) {
    return this.userService.updatePassword(user.id, dto);
  }

  @Put("update-profile")
  @UseGuards(JwtGuard)
  @ApiOperation({
    summary: "Update user profile",
    description: "Update the user's profile information",
  })
  updateProfile(@GetUser() user: User, @Body() dto: UpdateUserDto) {
    return this.userService.updateUserProfile(user, dto);
  }

  @Put("profile-image")
  @UseGuards(JwtGuard)
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: "avatar", maxCount: 1 },
      { name: "cover", maxCount: 1 },
      { name: "resume", maxCount: 1 },
    ])
  )
  @ApiOperation({
    summary: "Update profile image",
    description: "Update the user's profile image",
  })
  updateProfileImage(
    @GetUser() user: User,
    @UploadedFiles()
    files: {
      avatar?: Express.Multer.File[];
      cover?: Express.Multer.File[];
      resume?: Express.Multer.File[];
    }
  ) {
    return this.userService.updateProfileImage(user.id, files);
  }

  @Put("/update-education/:id")
  @UseGuards(JwtGuard)
  @ApiOperation({
    summary: "Update education",
    description: "Update the user's education information",
  })
  updateEducation(
    @Param("id") id: string,
    @GetUser() user: User,
    @Body() dto: EducationDto
  ) {
    return this.userService.updateEducation(id, user, dto);
  }

  @Put("/update-experience/:id")
  @UseGuards(JwtGuard)
  @ApiOperation({
    summary: "Update work experience",
    description: "Update the user's work experience information",
  })
  updateExperience(
    @Param("id") id: string,
    @GetUser() user: User,
    @Body() dto: WorkExperienceDto
  ) {
    return this.userService.updateExperience(id, user, dto);
  }

  @Delete("delete-education/:id")
  @UseGuards(JwtGuard)
  @ApiOperation({
    summary: "Delete education",
    description: "Delete the user's education information",
  })
  deleteEducation(@Param("id") id, @GetUser() user: User) {
    return this.userService.deleteEducation(id, user);
  }

  @Delete("delete-experience/:id")
  @UseGuards(JwtGuard)
  @ApiOperation({
    summary: "Delete work experience",
    description: "Delete the user's work experience information",
  })
  deleteExperience(@Param("id") id, @GetUser() user: User) {
    return this.userService.deleteExperience(id, user);
  }

  @Post("general-search")
  @UseGuards(JwtGuard)
  @ApiOperation({
    summary: "Get general search",
    description: "Retrieve information according to filter or general search.",
  })
  generalSearch(@Body() body: GenrealSearchDto) {
    return this.userService.generalSearch(body);
  }

  @Post("general-search-pagination")
  @UseGuards(JwtGuard)
  @ApiOperation({
    summary: "Get general search",
    description: "Retrieve information according to filter or general search.",
  })
  generalSearchWithPagination(
    @Body() body: GenrealSearchDto,
    @Pagination() pagination: { page: number; limit: number; offset: number }
  ) {
    return this.userService.generalSearchPagination(body, pagination);
  }

  @UseGuards(JwtGuard)
  @Get("search-institutes")
  @ApiOperation({
    summary: "Get all institutes by text",
    description: "Retrieve a list of all institutes",
  })
  async searchInstitutes(@Query() query) {
    const response = await this.userService.searchInstitutes(query);
    return response;
  }

  @UseGuards(JwtGuard)
  @Get("notifications")
  @ApiOperation({
    summary: "Get all notifications",
    description: "Retrieve a list of all notifications",
  })
  async userNotifications(@GetUser() user) {
    const response = await this.userService.userNotifications(user);
    return response;
  }

  @UseGuards(JwtGuard)
  @Post("room-messages")
  @ApiOperation({
    summary: "Get all user messages",
    description: "Retrieve a list of all messages",
  })
  async roomMessages(@Body() data: RoomMessagesDto) {
    const response = await this.userService.roomMessages(data);
    return response;
  }

  @UseGuards(JwtGuard)
  @Get("room-lists")
  @ApiOperation({
    summary: "Get all user messages",
    description: "Retrieve a list of all messages",
  })
  async roomLists(
    @GetUser() user,
    @Query() query,
    @Pagination() pagination: { page: number; limit: number; offset: number }
  ) {
    const response = await this.userService.roomLists(user,query,pagination);
    return response;
  }

  @UseGuards(JwtGuard)
  @Get("request-notifications")
  @ApiOperation({
    summary: "Get all user request notifications",
    description: "Retrieve a list of all request notifications",
  })
  async requestNotifications(
    @GetUser() user,
    @Pagination() pagination: { page: number; limit: number; offset: number }
  ) {
    const response = await this.userService.requestNotifications(user,pagination);
    return response;
  }

  @UseGuards(JwtGuard)
  @Get("connections-notifications")
  @ApiOperation({
    summary: "Get all user request notifications",
    description: "Retrieve a list of all request notifications",
  })
  async connectionNotifications(
    @GetUser() user,
    @Pagination() pagination: { page: number; limit: number; offset: number }
  ) {
    const response = await this.userService.connectionNotifications(user,pagination);
    return response;
  }

  @UseGuards(JwtGuard)
  @Get("unread-notifications/:type")
  @ApiOperation({
    summary: "Get all user unread notifications",
    description: "Retrieve a list of all unread notifications",
  })
  async unreadNotifications(
    @GetUser() user,
    @Param("type") type,
    @Pagination() pagination: { page: number; limit: number; offset: number }
  ) {
    const response = await this.userService.unreadNotifications(user,pagination,type);
    return response;
  }
}
