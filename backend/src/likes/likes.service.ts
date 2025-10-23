import { BadRequestException, Injectable } from '@nestjs/common';
import { LikeRequestDto } from './dto/create-like.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class LikesService {

  constructor(
    private prisma: PrismaService,
  ) {}

  async companyPostAddOrUpdate(data: LikeRequestDto) {
    try {
      const { postId, like, companyId,type } = data;
      const existingLike = await this.prisma.postLikes.findFirst({
        where: {
          companyId,
          postId,
        },
      });

      if (existingLike) {
        // If the record exists, update it
         await this.prisma.postLikes.delete({
          where:{
            id:existingLike.id
          }
         })
        return existingLike
      } else {
        return await this.prisma.postLikes.create({
          data: {
            type,
            postId,
            companyId,
            like
          },
          include: {
            Company: true,
          },
        });
      }

    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async userPostAddOrUpdate(data: LikeRequestDto) {
    try {
      const { userId, postId, like,type } = data;
      const existingLike = await this.prisma.postLikes.findFirst({
        where: {
          userId,
          postId,
        },
      });

      if (existingLike) {
        // If the record exists, update it
         await this.prisma.postLikes.delete({
          where:{
            id:existingLike.id
          }
         })
        return existingLike
      } else {
        return await this.prisma.postLikes.create({
          data: {
            type,
            postId,
            userId,
            like
          },
          include: {
            User: true,
          },
        });
      }

    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async addOrUpdate(createLikeDto: LikeRequestDto) {
    try {
      const { type } = createLikeDto;
      if(type === 'company') {
        return this.companyPostAddOrUpdate(createLikeDto)
      } else {
        return this.userPostAddOrUpdate(createLikeDto)
      }
    } catch (error) {
      throw new BadRequestException(error);
    }
  }
}
