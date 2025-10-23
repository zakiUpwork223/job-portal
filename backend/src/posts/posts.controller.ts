import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  MaxFileSizeValidator,
  ParseFilePipe,
  UploadedFile,
  Put,
  UseGuards,
  UseInterceptors,
  ParseFilePipeBuilder,
  HttpStatus,
} from "@nestjs/common";
import { PostsService } from "./posts.service";
import { CreatePostDto } from "./dto/create-post.dto";
import { GetUser } from "src/shared";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { JwtGuard } from "src/auth/guard";
import { ApiResponseTags } from "src/shared/decorators/api-response-tags.decorator";
import { FileInterceptor } from "@nestjs/platform-express";
import { Pagination } from "src/shared/decorators/pagination.decorator";

@ApiBearerAuth("Authorization")
@ApiTags("Post")
@ApiResponseTags()
@UseGuards(JwtGuard)
@Controller("posts")
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  @ApiOperation({
    summary: "Create a new post",
    description: "Create a new post",
  })
  @UseInterceptors(FileInterceptor("logo"))
  create(
    @Body() createPostDto: CreatePostDto,
    @GetUser() user,
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addMaxSizeValidator({ maxSize: 5000000 })
        .build({
          fileIsRequired: false,
          errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
        })
    )
    logo: Express.Multer.File
  ) {
    return this.postsService.create(createPostDto, logo, user);
  }

  @Get()
  @ApiOperation({
    summary: "Get all user posts",
    description: "Get all user posts",
  })
  findAll(
    @GetUser() user,
    @Pagination() pagination: { page: number; limit: number; offset: number }
  ) {
    return this.postsService.findAll(user, pagination);
  }

  @Get('company-posts/:id')
  @ApiOperation({
    summary: "Get all company posts",
    description: "Get all company posts",
  })
  companyPosts(
    @Param("id") id,
    @Pagination() pagination: { page: number; limit: number; offset: number }
  ) {
    return this.postsService.companyPosts(id, pagination);
  }

  @ApiOperation({
    summary: "Get user post",
    description: "Get user post",
  })
  @Get("compney-post/:id/:companyid")
  findOneCompanyPost(@Param("id") id: string, @Param("companyid") companyid: string) {
    return this.postsService.findOneCompanyPost(id, companyid);
  }

  @ApiOperation({
    summary: "Get user post",
    description: "Get user post",
  })
  @Get(":id")
  findOne(@Param("id") id: string, @GetUser() user) {
    return this.postsService.findOne(id, user);
  }

  @Put(":id")
  @ApiOperation({
    summary: "Update a new post",
    description: "Update a new post",
  })
  @UseInterceptors(FileInterceptor("logo"))
  update(
    @Param("id") id: string,
    @Body() updatePostDto: CreatePostDto,
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addMaxSizeValidator({ maxSize: 5000000 })
        .build({
          fileIsRequired: false,
          errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
        })
    )
    logo: Express.Multer.File
  ) {
    return this.postsService.update(id, updatePostDto, logo);
  }

  @Delete(":id")
  @ApiOperation({
    summary: "Delete a post",
    description: "Delete a post",
  })
  remove(@Param("id") id: string) {
    return this.postsService.remove(id);
  }
}
