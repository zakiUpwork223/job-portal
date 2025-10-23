import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { User } from "@prisma/client";
import { CommonService } from "src/common/common.service";
import { ImageService } from "src/image/image.service";
import { PrismaService } from "src/prisma/prisma.service";
import { ApplyJobDto, CreateJobDto, FindJobDto } from "./dto";
import { ErrorCodeStatuses } from "../../src/errorCodes/prisma-errors.codes";
import { searchFilter } from "src/shared/decorators/searchFilter.decorator";
import { JobStatus } from "./dto/enums/enum";

@Injectable()
export class JobService {
  constructor(
    private prisma: PrismaService,
    private imageService: ImageService,
    private commonService: CommonService
  ) {}

  async createJob(dto,user) {
    try {
      const doesUserHasCompany = await this.prisma.company.findFirst({
        where: {
          userId:user.id,
          id:dto.companyId
        }
      })

      if(!doesUserHasCompany) {
        throw 'User isn`t applicable to create a job for this company'
      }
      const newJob = await this.prisma.job.create({
        data: {
          ...dto,
          applicantCount: 0,
        },
      });
      return newJob;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async findAllJobs(
    pagination: {
    page: number;
    limit: number;
    offset: number;
  }, user) {
    try {
      const jobs = await this.prisma.job.findMany({
        where: {
          jobStatus: {
            not: "DELETE",
          },
          endTime: {
            gte: new Date().toISOString(),
          },
          NOT: {
            company: {
              userId: user.id, // Exclude jobs created by the current user
            }
          },
        },
        include: {
          company: true,
          AppliedJob: true,
        },
        orderBy: {
          createdAt: "desc",
        },
        skip: pagination.offset,
        take: pagination.limit,
      });
      return jobs
      // const nonExpiredJobs = jobs.filter((job) => {
      //   return new Date() <= new Date(job.endTime)
      // });
    
      // if (!nonExpiredJobs.length) {
      //   throw new NotFoundException("No non-expired jobs found!");
      // }
      
      // return nonExpiredJobs;
    } catch (error) {
      const message = ErrorCodeStatuses({
        status: error.code ? error.code : "CUSTOM_ERROR",
        column_name: error?.meta?.target[0] || error?.meta?.cause,
      });
      throw new BadRequestException(message || error.message);
    }
  }
  

  async findAllExpiredJobs() {
    try {
      const currentDate = this.commonService.changeDateFormat(new Date());
      const job = await this.prisma.job.findMany({
        include: {
          company: true,
          AppliedJob: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

      const nonExpiredJobs = job.filter((job) => {
        const dateFormat = new Date(job.endTime);
        const jobValidityDate = this.commonService.changeDateFormat(dateFormat);
        if (jobValidityDate > currentDate) {
          return false;
        } else return true;
      });

      if (!nonExpiredJobs) throw new NotFoundException("Job doesn't exist!");
      return nonExpiredJobs;
    } catch (error) {
      const message = ErrorCodeStatuses({
        status: error.code ? error.code : "CUSTOM_ERROR",
        column_name: error?.meta?.target[0] || error?.meta?.cause,
      });
      throw new BadRequestException(message || error.message);
    }
  }

  async findAllJobsAgainstUser(
    user: User,
    query,
    pagination: {
      page: number;
      limit: number;
      offset: number;
    }
  ) {
    try {
      const searchQuery = searchFilter(query);
      const job = await this.prisma.job.findMany({
        where: {
          company: {
            userId: user.id,
          },
          jobStatus: {
              not: "DELETE"
          },
          ...searchQuery,
        },
        include: {
          company: true,
          AppliedJob: true,
        },
        orderBy: {
          createdAt: "desc",
        },
        skip: pagination.offset,
        take: pagination.limit,
      });

      const totalCount = await this.prisma.job.count({
        where: {
          company: {
            userId: user.id,
          },
          ...searchQuery,
        },
      });

      if (!job) throw new NotFoundException("Job doesn't exist!");

      return { data: job, count: totalCount };
    } catch (error) {
      console.log("error", error);

      const message = ErrorCodeStatuses({
        status: error.code ? error.code : "CUSTOM_ERROR",
        column_name: error?.meta?.target[0] || error?.meta?.cause,
      });
      throw new BadRequestException(message || error.message);
    }
  }

  async applicantsAgainstJob(jobId: string) {
    try {
      const job = await this.prisma.job.findFirst({
        where: {
          id:jobId,
          jobStatus: {
            not: "DELETE"
          }
        },
      })

      if(!job) {
        throw "Job not found!"
      }
      const applicants = await this.prisma.appliedJob.findMany({
        where: {
          jobId,
        },
        select:{
          name:true,
          createdAt:true,
          email:true,
          resume:true,
          User:{
            select:{
              id:true,
              firstName:true,
              profile:{
                select:{
                  bio:true,
                  headTitle:true,
                  avatar:true
                }
              },
            }
          }
        }
      });
      return applicants;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async findAllAppliedJobsForUser(user: User) {
    try {
      const appliedJobs = await this.prisma.appliedJob.findMany({
        where: {
          userId: user.id,
        },
        include: {
          Job: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

      if (!appliedJobs) throw new NotFoundException("Job doesn't exist!");
      return appliedJobs;
    } catch (error) {
      const message = ErrorCodeStatuses({
        status: error.code ? error.code : "CUSTOM_ERROR",
        column_name: error?.meta?.target[0] || error?.meta?.cause,
      });
      throw new BadRequestException(message || error.message);
    }
  }

  async findJobById(jobId: string) {
    try {
      const job = await this.prisma.job.findUnique({
        where: {
          id: jobId,
          jobStatus: {
            not: "DELETE"
          }
        },
        include: {
          company: true,
        },
      });

      if (!job) throw new NotFoundException("Job doesn't exist!");

      return { ...job };
    } catch (error) {
      const message = ErrorCodeStatuses({
        status: error.code ? error.code : "CUSTOM_ERROR",
        column_name: error?.meta?.target[0] || error?.meta?.cause,
      });
      throw new BadRequestException(message || error.message);
    }
  }

  async updateJobById(id, updateJobDto, user) {
    try {
      const doesUserHasCompany = await this.prisma.company.findFirst({
        where: {
          userId:user.id,
          id:updateJobDto.companyId
        }
      })

      if(!doesUserHasCompany) {
        throw 'User isn`t applicable to update a job for this company'
      }
      const job = await this.prisma.job.findFirst({
        where: {
          id,
          jobStatus: {
            not: "DELETE"
          }
        },
      })

      if(!job) {
        throw "Job not found!"
      }
      const updatedJob = await this.prisma.job.update({
        where: {
          id: id,
        },
        data: updateJobDto,
      });
      return updatedJob;
    } catch (error) {
      const message = ErrorCodeStatuses({
        status: error.code ? error.code : "CUSTOM_ERROR",
        column_name: error?.meta?.target[0] || error?.meta?.cause,
      });
      throw new BadRequestException(message || error.message);
    }
  }

  async deleteJobById(id: string,user) {
    try {
      const data = await this.prisma.job.findFirst({
        where: {
          id,
        },
      });

      const doesUserHasCompany = await this.prisma.company.findFirst({
        where: {
          userId:user.id,
          id:data.companyId
        }
      })

      if(!doesUserHasCompany) {
        throw 'User isn`t applicable to delete a job for this company'
      }
      if (!data) {
        throw new BadRequestException("Job not found");
      }
      await this.prisma.job.update({
        where: {
          id,
        },
        data: {
          jobStatus:JobStatus.DELETE
        }
      });
      return data;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async applyOnJob(jobId: string, user: User, resume: Express.Multer.File) {
    let transactionResult;
    try {
      const job = await this.prisma.job.findUnique({
        where: {
          id: jobId,
          jobStatus: {
            not: "DELETE"
          }
        },
      });

      if (!job) {
        throw new NotFoundException("Job not found");
      }

      const userInfo = await this.prisma.user.findUnique({
        where: {
          email: user.email,
        },
      });
      // new Date() <= new Date(job.endTime)
      const currentDate = new Date();
      const dateFormat = new Date(job.endTime);

      if (currentDate > dateFormat) {
        throw new ForbiddenException("Job is expired!");
      }

      await this.prisma.$transaction(async (tx) => {
        //Upload Resume
        const resumeURL = await this.imageService.uploadResume(resume);

        // Create an applied job entry
        await tx.appliedJob.create({
          data: {
            name: userInfo.firstName || "",
            email: userInfo.email,
            mobilePhone: userInfo.mobilePhone || "",
            resume: resumeURL,
            Job: {
              connect: { id: jobId },
            },
            User: {
              connect: { id: user.id },
            },
          },
        });

        //update Job applicant Count
        await tx.job.update({
          where: { id: jobId },
          data: {
            applicantCount: job.applicantCount + 1,
          },
        });
      });

      transactionResult = "Successfully Applied";
      return {
        message: transactionResult,
      };
    } catch (error) {
      const message = ErrorCodeStatuses({
        status: error.code ? error.code : "CUSTOM_ERROR",
        column_name: error?.meta?.target[0] || error?.meta?.cause,
      });
      throw new BadRequestException(message || error.message);
    }
  }

  // async findJobs(filer: FindJobDto) {
  //   try {
  //     const {
  //       // search = "",
  //       companyName = "",
  //       location = "",
  //       jobType,
  //       workplaceType,
  //       maxExperience,
  //       minExperience,
  //       pageNumber,
  //       pageSize,
  //     } = filer;

  //     const [count, data] = await this.prisma.$transaction([
  //       this.prisma.job.count({
  //         where: {
  //           OR: [
  //             // { title: { contains: search, mode: "insensitive" } },
  //             { companyName: { contains: companyName, mode: "insensitive" } },
  //             { location: { contains: location, mode: "insensitive" } },
  //             { jobType: { equals: jobType } },
  //             // { maxExperience: { equal: maxExperience } },
  //             { workplaceType: { equals: workplaceType } },
  //           ],
  //         },
  //       }),
  //       this.prisma.job.findMany({
  //         skip: (pageNumber - 1) * pageSize,
  //         take: pageSize,
  //         where: {
  //           OR: [
  //             { title: { contains: search, mode: "insensitive" } },
  //             { company: { contains: companyName, mode: "insensitive" } },
  //             { location: { contains: location, mode: "insensitive" } },
  //             { jobType: { equals: jobType } },
  //             { experience: { equals: experience } },
  //             { workPlaceType: { equals: workPlace_Type } },
  //           ],
  //         },
  //         orderBy: [{ createdAt: "desc" }],
  //       }),
  //     ]);

  //     return [...data, { totalPages: Math.ceil(count / pageSize) }];
  //   } catch (error) {
  //     throw error;
  //   }
  // }
}
