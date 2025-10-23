import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CompanyDto } from "./dto/create-company.dto";
import { CommonService } from "src/common/common.service";
import { ImageService } from "src/image/image.service";
import { PrismaService } from "src/prisma/prisma.service";
// import { ErrorCodeStatuses } from "../ErrorCodes/prisma-errors.codes";
import { ErrorCodeStatuses } from "../../src/errorCodes/prisma-errors.codes";
import { Role } from "@prisma/client";
import { FollowCompanyDto } from "./dto/follow-company.dto";
import { RoomMessagesDto } from "src/user-chats/dto/create-user-chat.dto";

@Injectable()
export class CompanyService {
  constructor(
    private prisma: PrismaService,
    private imageService: ImageService
  ) {}

  async create(createCompanyDto: CompanyDto, user, logo) {
    try {
      const {
        name,
        email,
        website,
        industry,
        organizationSize,
        organizationType,
        // logo,
        tagLine,
      } = createCompanyDto;

      // Checking if the email already exists in the database
      const existingCompany = await this.prisma.company.findFirst({
        where: {
          email: email,
        },
      });
      if (existingCompany) {
        throw new BadRequestException(
          "A company with the provided email already exists, Please use a different email."
        );
      }

      const logoURL = await this.imageService.uploadImage(logo);
      const companyData = await this.prisma.company.create({
        data: {
          name: name,
          email: email,
          website: website,
          industry: industry,
          organizationSize: organizationSize,
          organizationType: organizationType,
          logo: logoURL,
          tagLine: tagLine,
          User: {
            connect: {
              id: user.id,
            },
          },
        },
        include:{
          followers:{
            include:{
              User:true
            }
          }
        }
      });

      await this.prisma.user.update({
        where: {
          id: user.id,
        },
        data: {
          role: Role.COMPANY,
        },
      });

      return companyData;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async findAll(userId: string) {
    try {
      return await this.prisma.company.findMany({
        where: {
          userId,
        },
        include: {
          jobs: {
            include: {
              AppliedJob: true,
            },
          },
          followers:{
            include:{
              User:true
            }
          }
        },
      });
    } catch (error) {
      const message = ErrorCodeStatuses({
        status: error.code ? error.code : "CUSTOM_ERROR",
        column_name: error?.meta?.target[0] || error?.meta?.cause,
      });
      throw new BadRequestException(message || error.message);
    }
  }

  async searchCompanies(query) {
    try {
      const { text } = query;
      const companies = await this.prisma.company.findMany({
        where: {
          name: {
            contains: text,
            mode: "insensitive",
          },
        },
        include:{
          followers:{
            include:{
              User:true
            }
          }
        }
      });
      return companies;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  //find
  async findOne(id: string) {
    try {
      return await this.prisma.company.findFirst({
        where: {
          id,
        },
        include: {
          jobs: {
            include: {
              AppliedJob: true,
            },
          },
          followers:{
            include:{
              User:true
            }
          }
        },
      });
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async update(id, updateCompanyDto, files) {
    try {
      if (files?.logo) {
        const logoURL = await this.imageService.uploadImage(files?.logo[0]);
        updateCompanyDto.logo = logoURL;
      }

      if (files?.cover) {
        const coverURL = await this.imageService.uploadImage(files?.cover[0]);
        updateCompanyDto.cover = coverURL;
      }

      if (files?.resume) {
        const resumeURL = await this.imageService.uploadImage(files?.resume[0]);
        updateCompanyDto.resume = resumeURL;
      }

      const existingCompany = await this.prisma.company.findFirst({
        where: {
          email: updateCompanyDto.email,
          id: {
            not: id,
          },
        },
      });

      if (existingCompany) {
        throw new ConflictException("Not allowed to Update");
      }
      const company = await this.prisma.company.update({
        where: {
          id: id,
        },
        data: updateCompanyDto,
        include: {
          jobs: {
            include: {
              AppliedJob: true,
            },
          },
          followers:{
            include:{
              User:true
            }
          }
        },
      });
      return company;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async remove(id: string) {
    try {
      const data = await this.prisma.company.findFirst({
        where: {
          id,
        },
      });
      if (!data) {
        throw new NotFoundException("Company not found");
      }
      await this.prisma.company.delete({
        where: {
          id,
        },
      });
      return data;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async followUnfollowCompany(data: FollowCompanyDto,user) {
    try {
      const { companyId, follow } = data;
      const userId = user.id
      // Attempt to find the existing record
      const existingFollow = await this.prisma.companyFollowers.findFirst({
        where: {
          userId,
          companyId,
        },
      });
  
      if (existingFollow) {
        // If the record exists, update it
        return await this.prisma.companyFollowers.update({
          where: {
            userId_companyId: { userId, companyId },
          },
          data: {
            follow
          },
          include: {
            User: true,
            Company:true
          },
        });
      } else {
        // If the record doesn't exist, create it
        return await this.prisma.companyFollowers.create({
          data: {
            userId,
            companyId,
            follow
          },
          include: {
            User: true,
            Company:true
          },
        });
      }
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async roomMessages(data: RoomMessagesDto) {
    try {
      return await this.prisma.companyMessages.findMany({
        where: {
          roomId: data.roomId,
        },
        include: {
          User: true,
          Room: true,
          Company:true
        },
      });
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async roomLists(companyId, query, pagination: { page: number; limit: number; offset: number }) {
    try {  
      const rooms = await this.prisma.companyRoom.findMany({
        where: {
          OR: [
            {
              companyRoomCreaterId: companyId,
            },
            {
              companyRoomAccepter: companyId,
            },
          ],
          // Add a search condition based on the user-entered text
          // Adjust this condition based on your actual schema and search requirements
          AND: query
            ? {
                OR: [
                  { companyRoomCreater: { firstName: { contains: query.text, mode:'insensitive' } } },
                  { companyRoomAccepter: { name: { contains: query.text, mode:'insensitive' } } },
                ],
              }
            : {},
        },
        include: {
          messages: {
            select: {
              id: true,
              time: true,
              message: true,
              author:true,
              company:true
            },
            orderBy: {
              time: 'desc',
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
      throw new BadRequestException(error);
    }
  }
}
