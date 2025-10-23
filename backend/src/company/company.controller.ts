import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
  UseInterceptors,
  UploadedFile,
  ParseFilePipe,
  MaxFileSizeValidator,
  Query,
  ParseFilePipeBuilder,
  HttpStatus,
  UploadedFiles,
} from "@nestjs/common";
import { CompanyService } from "./company.service";
import { FileFieldsInterceptor, FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { CompanyDto } from "./dto/create-company.dto";
import { User } from "@prisma/client";
import { GetUser } from "src/shared";
import { UseGuards } from "@nestjs/common";
import { JwtGuard } from "src/auth/guard";
import { ApiBearerAuth, ApiTags, ApiOperation } from "@nestjs/swagger";
import { ApiResponseTags } from "src/shared/decorators/api-response-tags.decorator";
import { FollowCompanyDto } from "./dto/follow-company.dto";
import { RoomMessagesDto } from "src/user-chats/dto/create-user-chat.dto";
import { Pagination } from "src/shared/decorators/pagination.decorator";

@ApiBearerAuth("Authorization")
@ApiTags("Company")
@ApiResponseTags()
@Controller("company")
@UseGuards(JwtGuard)
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Post()
  @UseInterceptors(FileInterceptor("logo"))
  @ApiOperation({
    summary: "Create a new company",
    description: "Upload a logo and create a new company",
  })
  async create(
    @Body() createCompanyDto: CompanyDto,
    @GetUser() user: User,
    @UploadedFile(
      new ParseFilePipe({
        validators: [new MaxFileSizeValidator({ maxSize: 5000000 })],
      })
    )
    logo: Express.Multer.File
  ) {
    const response = await this.companyService.create(
      createCompanyDto,
      user,
      logo
    );
    return response;
  }

  @Get('search/companies')
  @ApiOperation({
    summary: "Get all companies by text",
    description: "Retrieve a list of all companies",
  })
  async searchCompanies(@Query() query) {
    const response = await this.companyService.searchCompanies(query);
    return response;
  }

  @Get()
  @ApiOperation({
    summary: "Get all companies",
    description: "Retrieve a list of all companies",
  })
  async findAll(@GetUser() user: User) {
    const response = await this.companyService.findAll(user.id);
    return response;
  }

  @Get(":id")
  @ApiOperation({
    summary: "Get a company by ID",
    description: "Retrieve a company by its ID",
  })
  async findOne(@Param("id") id: string) {
    const response = await this.companyService.findOne(id);
    return response;
  }

  @Put(":id")
  @ApiOperation({
    summary: "Update a company by ID",
    description: "Update a company by its ID",
  })
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: "logo", maxCount: 1 },
      { name: "cover", maxCount: 1 },
      { name: "resume", maxCount: 1 }
    ])
  )
  async update(
    @Param("id") id,
    @Body() updateCompanyDto: CompanyDto,
    @UploadedFiles()
    files: {
      cover?: Express.Multer.File[];
      logo?: Express.Multer.File[];
      resume?: Express.Multer.File[];
    }
  ) {
    const response = await this.companyService.update(id, updateCompanyDto,files);
    return response;
  }

  @Delete(":id")
  @ApiOperation({
    summary: "Delete a company by ID",
    description: "Delete a company by its ID",
  })
  async remove(@Param("id") id: string) {
    const response = await this.companyService.remove(id);
    return response;
  }

  @Post('follow')
  @ApiOperation({
    summary: "Follow Company",
    description: "Follow Company",
  })
  async followUnfollowCompany(@Body() data:FollowCompanyDto,@GetUser() user) {
    const response = await this.companyService.followUnfollowCompany(data,user);
    return response;
  }

  @Post("room-messages")
  @ApiOperation({
    summary: "Get all company messages",
    description: "Retrieve a list of all messages",
  })
  async roomMessages(@Body() data: RoomMessagesDto) {
    const response = await this.companyService.roomMessages(data);
    return response;
  }

  @Get("room-lists/:company_id")
  @ApiOperation({
    summary: "Get all company rooms",
    description: "Retrieve a list of all rooms",
  })
  async roomLists(
    @Param("company_id") company_id,
    @Query() query,
    @Pagination() pagination: { page: number; limit: number; offset: number }
  ) {
    const response = await this.companyService.roomLists(company_id,query,pagination);
    return response;
  }
}













