import { BadRequestException, Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { ImageService } from 'src/image/image.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PostsService {

  constructor(
    private prisma: PrismaService,
    private imageService: ImageService,
  ) {}

  async create(createPostDto: CreatePostDto,logo,user) {
    try {
      const payload:any = {
        
      }

      if(createPostDto.type === 'user') {
        payload.userId = user.id
      } else {
        payload.companyId = createPostDto.companyId
      }
      if(logo) {
        let post = null
        await this.prisma.$transaction(async (tx) => {
          //Upload Image
          const imageUrl = await this.imageService.uploadResume(logo);
  
          post = await tx.post.create({
            data: {
              title: createPostDto.text ?? '',
              image: imageUrl,
              type:createPostDto.type,
              ...payload
            },
            include:{
              User:{
                include:{
                  profile:true
                }
              },
              Company:true,
              likes:{
                include: {
                  User:{
                    include:{
                      profile:true
                    }
                  }
                }
              }
            }
          });
        });
        return post
      } else {
        const post = await this.prisma.post.create({
          data:{
            title:createPostDto.text,
            type:createPostDto.type,
            ...payload
          },
          include:{
            User:{
              include:{
                profile:true
              }
            },
            Company:true,
            likes:{
              include: {
                User:{
                  include:{
                    profile:true
                  }
                }
              }
            }
          }
        })

        return post
      }

    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async findAll(user, pagination: { page: number; limit: number; offset: number }) {
    try {
      const count = await this.prisma.post.count({
        where: {
          userId:user.id
        }
      })
      const data = await this.prisma.post.findMany({
        where: {
          userId:user.id
        },
        include:{
          User:{
            select:{
              id:true,
              firstName:true,
              profile:{
                select:{
                  avatar:true
                }
              }
            }
          },
          Company:true,
          likes:{
            select:{
              id:true,
              like:true,
              User:{
                select:{
                  id:true,
                  firstName:true,
                  profile:{
                    select:{
                      avatar:true
                    }
                  }
                }
              }
            }
          }
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip: pagination.offset,
        take: pagination.limit,
      })

      return {
        count,
        data
      }
    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async companyPosts(companyId, pagination: { page: number; limit: number; offset: number }) {
    try {
      const count = await this.prisma.post.count({
        where: {
          companyId
        }
      })
      const data = await this.prisma.post.findMany({
        where: {
          companyId
        },
        include:{
          Company:true,
          likes:{
            select:{
              id:true,
              like:true,
              User:{
                select:{
                  id:true,
                  firstName:true,
                  profile:{
                    select:{
                      avatar:true
                    }
                  }
                }
              }
            }
          }
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip: pagination.offset,
        take: pagination.limit,
      })

      return {
        count,
        data
      }
    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async findOne(id: string,user) {
    try {
      const post =  await this.prisma.post.findFirst({
        where: {
          id,
          userId:user.id
        },
        select:{
          User:{
            select:{
              id:true,
              firstName:true,
              profile:{
                select:{
                  avatar:true
                }
              }
            }
          },
          Company:true,
          likes:{
            select:{
              id:true,
              like:true,
              User:{
                select:{
                  id:true,
                  firstName:true,
                  profile:{
                    select:{
                      avatar:true
                    }
                  }
                }
              }
            }
          }
        }
      })

      if(!post) {
        throw 'Post not found'
      }

      return post
    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async findOneCompanyPost(id: string,companyId:string) {
    try {
      const post =  await this.prisma.post.findFirst({
        where: {
          id,
          companyId
        },
        select:{
          Company:true,
          likes:{
            select:{
              id:true,
              like:true,
              User:{
                select:{
                  id:true,
                  firstName:true,
                  profile:{
                    select:{
                      avatar:true
                    }
                  }
                }
              }
            }
          }
        }
      })

      if(!post) {
        throw 'Post not found'
      }

      return post
    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async update(id: string, updatePostDto: CreatePostDto,logo) {
    try {
     const savedData = await this.prisma.post.findFirst({
      where:{
        id
      }
     })
      if(logo) {
        const imageUrl = await this.imageService.uploadResume(logo);
        return await this.prisma.post.update({
          where: {
            id
          },
          data:{
            image:imageUrl,
            title:updatePostDto.text ? updatePostDto.text : savedData.title
          },
          select:{
            User:{
              select:{
                id:true,
                firstName:true,
                profile:{
                  select:{
                    avatar:true
                  }
                }
              }
            },
            Company:true,
            likes:{
              select:{
                User:{
                  select:{
                    id:true,
                    firstName:true,
                    profile:{
                      select:{
                        avatar:true
                      }
                    }
                  }
                }
              }
            }
          }
        })
      }

      return await this.prisma.post.update({
          where: {
            id
          },
          data: {
            title:updatePostDto.text,
          },
          select:{
            User:{
              select:{
                id:true,
                firstName:true,
                profile:{
                  select:{
                    avatar:true
                  }
                }
              }
            },
            Company:true,
            likes:{
              select:{
                User:{
                  select:{
                    id:true,
                    firstName:true,
                    profile:{
                      select:{
                        avatar:true
                      }
                    }
                  }
                }
              }
            }
          }
        })
    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async remove(id: string) {
    try {
      const data = await this.prisma.post.findFirst({
        where: {
          id
        }
      })

      if(!data) {
        throw 'Post not found!'
      }
       await this.prisma.post.delete({
          where: {
            id
          }
        })
        return { data:data, message: 'Post Deleted successfully' }
    } catch(error) {
      throw new BadRequestException(error);
    }
  }
}
