import {
  Body,
  Controller,
  FileTypeValidator,
  Get,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  Delete,
  Put,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { User } from "@prisma/client";
import { GetUser } from "src/shared";
import { JwtGuard } from "src/auth/guard";
import { ApplyJobDto, CreateJobDto, FindJobDto } from "./dto";
import { JobService } from "./job.service";
import { Pagination } from "src/shared/decorators/pagination.decorator";
import { ApiBearerAuth, ApiTags, ApiOperation } from "@nestjs/swagger";
import { ApiResponseTags } from "src/shared/decorators/api-response-tags.decorator";

@ApiBearerAuth("Authorization")
@ApiTags("Job")
@ApiResponseTags()
@UseGuards(JwtGuard)
@Controller("job")
export class JobController {
  constructor(private readonly jobService: JobService) {}

  @Post()
  @ApiOperation({
    summary: "Create a new job",
    description: "Create a new job posting",
  })
  createJob(@Body() dto: CreateJobDto,@GetUser() user) {
    return this.jobService.createJob(dto,user);
  }

  @Get("expiredJob")
  @ApiOperation({
    summary: "Get all job postings",
    description: "Retrieve a list of all job postings",
  })
  findAllExpiredJobs() {
    return this.jobService.findAllExpiredJobs();
  }

  @Get("/user")
  @ApiOperation({
    summary: "Get jobs against a user",
    description: "Retrieve job postings for a user",
  })
  findAllJobsAgainstUser(
    @Query() query,
    @Pagination() pagination: { page: number; limit: number; offset: number },
    @GetUser() user
  ) {
    return this.jobService.findAllJobsAgainstUser(user, query, pagination);
  }

  @Post(":id/apply")
  @UseInterceptors(FileInterceptor("resume"))
  @ApiOperation({
    summary: "Apply for a job",
    description: "Submit a job application with a resume",
  })
  applyOnJob(
    @Param("id") id: string,
    @GetUser() user: User,
    // @Body() dto: ApplyJobDto,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 5000000 }),
          new FileTypeValidator({
            fileType: "application/pdf",
          }),
        ],
      })
    )
    resume: Express.Multer.File
  ) {
    return this.jobService.applyOnJob(id, user, resume);
  }

  @Get()
  @ApiOperation({
    summary: "Get all job postings",
    description: "Retrieve a list of all job postings",
  })
  findAllJobs(@Pagination() pagination: { page: number; limit: number; offset: number },@GetUser() user) {
    return this.jobService.findAllJobs(pagination, user);
  }

  @Get(":id")
  @ApiOperation({
    summary: "Get job by ID",
    description: "Retrieve a job posting by its ID",
  })
  findJobById(@Param("id") id: string) {
    return this.jobService.findJobById(id);
  }

  @Get("/user/applied-jobs")
  @ApiOperation({
    summary: "Get applied jobs for a user",
    description: "Retrieve job applications for a user",
  })
  findAllAppliedJobsForUser(@GetUser() user) {
    return this.jobService.findAllAppliedJobsForUser(user);
  }

  @Get("/applicants/:id")
  @ApiOperation({
    summary: "Get applicants for a job",
    description: "Retrieve applicants for a job posting",
  })
  applicantsAgainstJob(@Param("id") id: string) {
    return this.jobService.applicantsAgainstJob(id);
  }

  @Put("/update/:id")
  @ApiOperation({
    summary: "Update job by ID",
    description: "Update a job posting by its ID",
  })
  updateJobById(@Param("id") id: string, @Body() updateJobDto: CreateJobDto, @GetUser() user) {
    return this.jobService.updateJobById(id, updateJobDto,user);
  }

  @Delete(":id")
  @ApiOperation({
    summary: "Delete job by ID",
    description: "Delete a job posting by its ID",
  })
  deleteJobById(@Param("id") id: string, @GetUser() user) {
    return this.jobService.deleteJobById(id,user);
  }

  // @Get()
  // findJobs(@Query() filter: FindJobDto) {
  //   return this.jobService.findJobs(filter);
  // }

  // @Get(":id/details")
  // getJobDetails(@Param("id") id: string) {
  // return this.jobService.getJobDetails(id);
  // }
}
