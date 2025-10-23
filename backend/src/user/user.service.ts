import {
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
  BadRequestException,
  Query,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { User } from "@prisma/client";
import * as bcrypt from "bcryptjs";
import { ImageService } from "src/image/image.service";
import { PrismaService } from "src/prisma/prisma.service";
import {
  EducationDto,
  ResetPasswordDto,
  UpdatePasswordDto,
  UpdateUserDto,
  WorkExperienceDto,
} from "./dto";
import { ErrorCodeStatuses } from "../../src/errorCodes/prisma-errors.codes";
import { GenrealSearchDto } from "./dto/general-search.dto";
import { RoomMessagesDto } from "src/user-chats/dto/create-user-chat.dto";
import { NotificationTypeEnum } from "src/notifications/dto/create-notification.dto";
import { AuthService } from "src/auth/auth.service";

@Injectable()
export class UserService {
  constructor(
    private prismaService: PrismaService,
    private config: ConfigService,
    private jwt: JwtService,
    private imageService: ImageService,
    private authService: AuthService
  ) {}

  //verify token
  async verifyToken(id: string, token: string) {
    try {
      const user = await this.prismaService.user.findUnique({
        where: {
          id: id,
        },
      });
      if (!user) throw new NotFoundException("User not exist!");

      if (!token)
        throw new UnauthorizedException(
          "Please authenticate using a valid token"
        );

      const secret = this.config.get("JWT_SECRET");
      const data = await this.jwt.verify(token, { secret });

      if (user.id !== data?.id)
        throw new UnauthorizedException(
          "Please authenticate using a valid token"
        );

      return {
        message: "User Authenticated",
        token,
      };
    } catch (error) {
      throw new UnauthorizedException(
        "Please authenticate using a valid token"
      );
    }
  }

  async resetPassword(id: string, dto: ResetPasswordDto) {
    try {
      const user = await this.prismaService.user.findUnique({
        where: {
          id: id,
        },
      });

      if (!user) {
        throw new NotFoundException("User not exist!");
      }

      if (user.socialAccounts) {
        throw new ForbiddenException(
          "Cannot reset password for a social account!"
        );
      }
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(dto.password, salt);

      const updatedUser = await this.prismaService.user.update({
        where: {
          id: id,
        },
        data: {
          password: hash,
        },
      });

      if (!updatedUser) throw new NotFoundException("User not exist!");

      return {
        message: "Your password has been successfully updated.",
      };
    } catch (error) {
      const message = ErrorCodeStatuses({
        status: error.code ? error.code : "CUSTOM_ERROR",
        column_name: error?.meta?.target[0] || error?.meta?.cause,
      });
      throw new BadRequestException(message || error.message);
    }
  }

  async updatePassword(id: string, dto: UpdatePasswordDto) {
    try {
      const user = await this.prismaService.user.findUnique({
        where: {
          id: id,
        },
      });
      if (!user) throw new NotFoundException("User not exist!");
      if (user.socialAccounts) {
        throw new ForbiddenException(
          "Cannot update password for a social account!"
        );
      }

      const isPasswordMatch = await bcrypt.compare(
        dto.oldPassword,
        user.password
      );

      if (!isPasswordMatch)
        throw new ForbiddenException("Credentials incorrect");

      const salt = await bcrypt.genSalt(10);
      const hashPassword = await bcrypt.hash(dto.newPassword, salt);

      await this.prismaService.user.update({
        where: {
          id: id,
        },
        data: {
          password: hashPassword,
        },
      });

      return {
        message: "Your password has been successfully updated.",
      };
    } catch (error) {
      throw error;
    }
  }

  async getMe(user: User) {
    try {
      const savedUser = await this.prismaService.user.findFirst({
        where: {
          id: user.id,
        },
        include: {
          profile: {
            include: {
              education: true,
              work_experience: true,
              address: true,
            },
          },
          posts: true,
        },
      });
      delete savedUser.password
      if (!savedUser) throw new NotFoundException("User doesnot exist!");
      return savedUser;
    } catch (error) {
      console.log("error", error);
      throw new BadRequestException(error);
    }
  }

  async getAllUsersList(pagination) {
    try {
      const usersList = await this.prismaService.user.findMany({
        select: {
          id: true,
          firstName: true,
          middleName: true,
          lastName: true,
          email: true,
          mobilePhone: true,
          whatsapp: true,
          profile: {
            select: {
              bio: true,
              availability: true,
              headTitle: true,
              avatar: true,
              cover: true,
              education: true,
              work_experience: true,
              address: true,
            },
          },
        },
        skip: pagination.offset,
        take: pagination.limit,
      });
      if (!usersList) {
        throw new BadRequestException("User record not found");
      }
      return usersList;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async getUserById(id: string) {
    try {
      const desiredUser = await this.prismaService.user.findFirst({
        where: {
          id,
        },
      });
      delete desiredUser?.password
      if (!desiredUser) {
        throw new BadRequestException("User not found");
      }
      return this.getMe(desiredUser);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async updateUserProfile(currentUser: User, dto: UpdateUserDto) {
    try {
      const user = await this.prismaService.user.findUnique({
        where: {
          id: currentUser.id,
        },
      });
      if (!user) throw new NotFoundException("User not exist!");

      const userData = {
        firstName: dto.fullName,
        lastName: dto.lastName,
        mobilePhone: dto.mobilePhone,
        middleName: dto.middleName,
        email: dto.email,
        whatsapp: dto.whatsapp,
      };

      if (dto.password) {
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(dto.password, salt);
        userData["password"] = hashPassword;
      }

      const profileInfo: any = {
        bio: dto.bio,
      };

      if (dto.availability != null && dto.availability != undefined) {
        if (dto.availability) {
          profileInfo.availability = dto.availability;
        } else {
          dto.availability = false;
          profileInfo.availability = dto.availability;
        }
      }

      if (dto.headTitle) {
        profileInfo.headTitle = dto.headTitle;
      }

      const savedProfile = await this.prismaService.profile.findFirst({
        where: {
          userId: currentUser.id,
        },
        include: {
          education: true,
          work_experience: true,
        },
      });

      const updateData: any = {
        ...userData,
        profile: {
          update: {
            ...profileInfo,
          },
        },
      };

      if (dto.address) {
        updateData.profile.update.address = {
          upsert: {
            where: { profileId: savedProfile.id },
            create: dto.address,
            update: dto.address,
          },
        };
      }

      if (dto.education) {
        updateData.profile.update.education = {
          createMany: {
            data: dto.education.map((edu) => ({
              institute: edu.institute,
              degree: edu.degree,
              startTime: edu.startTime,
              endTime: edu.endTime,
            })),
          },
        };
      }

      if (dto.work_experience) {
        updateData.profile.update.work_experience = {
          createMany: {
            data: dto.work_experience.map((exp) => ({
              jobTitle: exp.jobTitle,
              companyName: exp.companyName,
              jobType: exp.jobType,
              workPlace_Type: exp.workPlace_Type,
              startTime: exp.startTime,
              endTime: exp.endTime,
              // currentlyWorking: exp.currentlyWorking
              //   ? exp.currentlyWorking
              //   : false,
            })),
          },
        };
      }

      await this.prismaService.user.update({
        where: {
          id: currentUser.id,
        },
        data: updateData,
      });

      const savedData = await this.getMe(currentUser);
      const { access_token } = await this.authService.signToken(
        savedData.id,
        savedData.email,
        savedData.role,
        savedData.firstName,
        savedData.profile?.avatar
      ); 
      Object.assign(savedData, { token: access_token })
      return savedData;
    } catch (error) {
      console.log("errrr", error);
      throw new BadRequestException(error);
    }
  }

  async updateProfileImage(
    id: string,
    files: {
      avatar?: Express.Multer.File[];
      cover?: Express.Multer.File[];
      resume?: Express.Multer.File[];
    }
  ) {
    try {
      let Body = {};

      if (files?.avatar) {
        try {
          const avatarUrl = await this.imageService.uploadImage(
            files.avatar[0]
          );
          Body["avatar"] = avatarUrl;
          if (!avatarUrl)
            throw new ForbiddenException("Failed to update profile image");
        } catch (e) {
          throw e;
        }
      }

      if (files?.cover) {
        try {
          const coverUrl = await this.imageService.uploadImage(files.cover[0]);
          Body["cover"] = coverUrl;
          if (!coverUrl)
            throw new ForbiddenException("Failed to update cover image");
        } catch (e) {
          throw e;
        }
      }

      if (files?.resume) {
        try {
          const resumeUrl = await this.imageService.uploadResume(
            files.resume[0]
          );
          Body["resume"] = resumeUrl;
          if (!resumeUrl)
            throw new ForbiddenException("Failed to update resume");
        } catch (e) {
          throw e;
        }
      }

      const updatedProfile = await this.prismaService.profile.update({
        where: {
          userId: id,
        },
        data: {
          ...Body,
        },
        select: {
          avatar: true,
          cover: true,
          resume: true,
        },
      });

      return { ...updatedProfile };
    } catch (error) {
      throw error;
    }
  }

  async updateEducation(id: string, user: User, payload: EducationDto) {
    try {
      const education = await this.prismaService.education.findFirst({
        where: {
          id,
          Profile: {
            userId: user.id,
          },
        },
      });

      if (!education) {
        throw new BadRequestException("Education not found");
      }
      const updatedEducation = await this.prismaService.education.update({
        where: {
          id,
        },
        data: payload,
      });

      return this.getMe(user);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async deleteEducation(id: string, user: User) {
    try {
      const education = await this.prismaService.education.findFirst({
        where: {
          id,
          Profile: {
            userId: user.id,
          },
        },
      });

      if (!education) {
        throw new BadRequestException("Education not found");
      }

      await this.prismaService.education.delete({
        where: {
          id,
        },
      });

      return this.getMe(user);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async updateExperience(id: string, user: User, payload: WorkExperienceDto) {
    try {
      const experience = await this.prismaService.workExperience.findFirst({
        where: {
          id,
          Profile: {
            userId: user.id,
          },
        },
      });

      if (!experience) {
        throw new BadRequestException("Work Experience not found");
      }

      const profile = await this.prismaService.profile.findFirst({
        where: {
          userId: user.id,
        },
      });

      await this.prismaService.workExperience.update({
        where: {
          id,
        },
        data: {
          ...payload,
          profileId: profile?.id,
        },
      });

      return this.getMe(user);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async getCompanySuggestions(@Query("query") query: string): Promise<any> {
    try {
      const distinctCompanyNames =
        await this.prismaService.workExperience.findMany({
          where: {
            companyName: {
              mode: "insensitive", // Enables Words_case-insensitive search
              contains: query,
            },
          },
          distinct: ["companyName"],
        });
      return distinctCompanyNames;
    } catch (error) {
      throw new BadRequestException(
        "Unable to fetch company name suggestions."
      );
    }
  }

  async deleteExperience(id: string, user: User) {
    try {
      const experience = await this.prismaService.workExperience.findFirst({
        where: {
          id,
          Profile: {
            userId: user.id,
          },
        },
      });

      if (!experience) {
        throw new BadRequestException("Education not found");
      }

      await this.prismaService.workExperience.delete({
        where: {
          id,
        },
      });

      return this.getMe(user);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async generalSearch(body: GenrealSearchDto) {
    try {
      const { text, company, user, job } = body;
      const mutualConnections = await this.prismaService.connections.findMany({
        where: {
          OR: [
            {
              reciever: { firstName: { contains: text, mode: "insensitive" } },
            },
            { reciever: { lastName: { contains: text, mode: "insensitive" } } },
          ],
        },
        include: {
          reciever: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              profile: {
                select: {
                  headTitle: true,
                  avatar: true,
                  work_experience: true,
                  address: true,
                },
              },
            },
          },
        },
        take: 2,
        distinct: ["recieverId"],
      });

      if (!job && !company && !user) {
        const jobs = await this.prismaService.job.findMany({
          where: {
            jobTitle: {
              contains: text,
              mode: "insensitive",
            },
          },
          select: {
            jobTitle: true,
            location: true,
            company: {
              select: {
                name: true,
                logo: true,
              },
            },
          },
          take: 3,
        });
        const users = await this.prismaService.user.findMany({
          where: {
            firstName: {
              contains: text,
              mode: "insensitive",
            },
          },
          select: {
            id: true,
            firstName: true,
            profile: {
              select: {
                headTitle: true,
                avatar: true,
                work_experience: true,
                address: true,
              },
            },
          },
          take: 3,
        });

        const companies = await this.prismaService.company.findMany({
          where: {
            name: {
              contains: text,
              mode: "insensitive",
            },
          },
          include: {
            followers: {
              include: {
                User: true,
              },
            },
          },
          take: 3,
        });
        return {
          users,
          jobs,
          companies,
          mutualConnections,
        };
      } else {
        let jobs = [];
        let users = [];
        let companies = [];

        if (job) {
          const savedJobs = await this.prismaService.job.findMany({
            where: {
              jobTitle: {
                contains: text,
                mode: "insensitive",
              },
            },
            select: {
              jobTitle: true,
              location: true,
              company: {
                select: {
                  name: true,
                  logo: true,
                },
              },
            },
            take: 3,
          });
          jobs = [...savedJobs];
        }

        if (user) {
          const savedUsers = await this.prismaService.user.findMany({
            where: {
              firstName: {
                contains: text,
                mode: "insensitive",
              },
            },
            select: {
              id: true,
              firstName: true,
              profile: {
                select: {
                  headTitle: true,
                  avatar: true,
                  work_experience: true,
                  address: true,
                },
              },
            },
            take: 3,
          });
          users = [...savedUsers];
        }

        if (company) {
          const savedCompanies = await this.prismaService.company.findMany({
            where: {
              name: {
                contains: text,
                mode: "insensitive",
              },
            },
            take: 3,
          });
          companies = [...savedCompanies];
        }

        return {
          users,
          jobs,
          companies,
          mutualConnections,
        };
      }
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async generalSearchPagination(
    body: GenrealSearchDto,
    pagination: {
      page: number;
      limit: number;
      offset: number;
    }
  ) {
    try {
      const { text, company, user, job } = body;
      if (job) {
        const savedJobs = await this.prismaService.job.findMany({
          where: {
            jobTitle: {
              contains: text,
              mode: "insensitive",
            },
          },
          select: {
            jobTitle: true,
            location: true,
            company: {
              select: {
                name: true,
                logo: true,
              },
            },
          },
          skip: pagination.offset,
          take: pagination.limit,
        });

        const count = await this.prismaService.job.count({
          where: {
            jobTitle: {
              contains: text,
              mode: "insensitive",
            },
          },
        });

        return {
          data: savedJobs,
          count,
        };
      }

      if (user) {
        const savedUsers = await this.prismaService.user.findMany({
          where: {
            firstName: {
              contains: text,
              mode: "insensitive",
            },
          },
          select: {
            id: true,
            firstName: true,
            profile: {
              select: {
                headTitle: true,
                avatar: true,
                work_experience: true,
                address: true,
              },
            },
          },
          skip: pagination.offset,
          take: pagination.limit,
        });
        const count = await this.prismaService.user.count({
          where: {
            firstName: {
              contains: text,
              mode: "insensitive",
            },
          },
        });

        return {
          data: savedUsers,
          count,
        };
      }

      if (company) {
        const savedCompanies = await this.prismaService.company.findMany({
          where: {
            name: {
              contains: text,
              mode: "insensitive",
            },
          },
          include: {
            followers: {
              include: {
                User: true,
              },
            },
          },
          skip: pagination.offset,
          take: pagination.limit,
        });

        const count = await this.prismaService.company.count({
          where: {
            name: {
              contains: text,
              mode: "insensitive",
            },
          },
        });

        return {
          data: savedCompanies,
          count,
        };
      }
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async searchInstitutes(query) {
    try {
      const { text } = query;
      const institutes = await this.prismaService.education.findMany({
        where: {
          institute: { contains: text },
        },
        select: {
          institute: true,
        },
        distinct: ["id", "institute", "degree"], // Specify fields for distinct filtering
      });
      return institutes;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async userNotifications(user) {
    try {
      return await this.prismaService.notification.findMany({
        where: {
          userRoomId:user.id
        },
        include:{
          user:{
            include:{
              profile:true
            }
          },
          event:true,
          message:true,
          connection:true
        }
      })
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async roomMessages(data: RoomMessagesDto) {
    try {
      return await this.prismaService.messages.findMany({
        where: {
          roomId: data.roomId,
        },
        include: {
          User: {
            include:{
              profile:true
            }
          },
          Room: true,
        },
      });
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async roomLists(user, query, pagination: { page: number; limit: number; offset: number }) {
    try {  
      const rooms = await this.prismaService.room.findMany({
        where: {
          OR: [
            {
              roomCreaterId: user.id,
            },
            {
              roomAccepterId: user.id,
            },
          ],
          // Add a search condition based on the user-entered text
          // Adjust this condition based on your actual schema and search requirements
          AND: query
            ? {
                OR: [
                  { roomCreater: { firstName: { contains: query.text, mode:'insensitive' } } },
                  { roomAccepter: { firstName: { contains: query.text, mode:'insensitive' } } },
                ],
              }
            : {},
        },
        include: {
          roomCreater:{
            select:{
              id:true,
              firstName:true,
              email:true,
              profile:{
                select:{
                  headTitle:true,
                  avatar:true
                }
              }
            }
          },
          roomAccepter:{
            select:{
              id:true,
              firstName:true,
              email:true,
              profile:{
                select:{
                  headTitle:true,
                  avatar:true
                }
              }
            }
          },
          messages: {
            select: {
              id: true,
              time: true,
              message: true,
            },
            orderBy: {
              createdAt: 'desc',
            },
            take: 1,
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip: pagination.offset,
        take: pagination.limit,
      });
  
      return rooms;
    } catch (error) {
      console.log("error",error)
      throw new BadRequestException(error);
    }
  }

  async requestNotifications(user, pagination: { page: number; limit: number; offset: number }) {
    try {  
      const requestsNotifications = await this.prismaService.notification.findMany({
        where: {
          roomId:user.id
        },
        include: {
          user:{
            include:{
              profile:true
            }
          },
          event:true,
          message:true,
          connection:true
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip: pagination.offset,
        take: pagination.limit,
      });
  
      return requestsNotifications;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async connectionNotifications(user, pagination: { page: number; limit: number; offset: number }) {
    try {  
      const requestsNotifications = await this.prismaService.notification.findMany({
        where: {
          userRoomId:user.id,
          type:NotificationTypeEnum.CONNECTION_APPROVAL
        },
        include: {
          user:{
            include:{
              profile:true
            }
          },
          event:true,
          message:true,
          connection:true
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip: pagination.offset,
        take: pagination.limit,
      });
  
      return requestsNotifications;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async unreadNotifications(user, pagination: { page: number; limit: number; offset: number },type) {
    try {  
      const unreadNotifications = await this.prismaService.notification.findMany({
        where: {
          userRoomId:user.id,
          type,
          read:false
        },
        include: {
          user:{
            include:{
              profile:true
            }
          },
          event:true,
          message:true,
          connection:true
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip: pagination.offset,
        take: pagination.limit,
      });
  
      return unreadNotifications;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }
  
}
