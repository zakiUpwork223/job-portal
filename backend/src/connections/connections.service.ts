import { BadRequestException, Injectable } from '@nestjs/common';
import { ConnectionStatusEnum, CreateConnectionDto } from './dto/create-connection.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ConnectionsService {

  constructor(
    private prisma: PrismaService,
  ) {}

  async create(createConnectionDto: CreateConnectionDto,user) {
    try{
      const data =  await this.prisma.connections.create({
        data : {
          requesterId:user.id,
          recieverId:createConnectionDto.recieverId,
          status:ConnectionStatusEnum.PENDING,
          createdAt:new Date()
        },
        include:{
          requester:{
            select:{
              id:true,
              firstName:true,
              profile:{
                select:{
                  id:true,
                  headTitle:true,
                  avatar:true,
                  cover:true,
                  work_experience:true,
                  address:true
                }
              }
            }
          },
          reciever:{
            select:{
              id:true,
              firstName:true,
              profile:{
                select:{
                  id:true,
                  headTitle:true,
                  avatar:true,
                  cover:true,
                  work_experience:true,
                  address:true
                }
              }
            }
          }
        },
      })
      return data
    } catch(error) {
      console.log("error",error)
      throw new BadRequestException(error);
    }
  }

  async cancel(createConnectionDto: CreateConnectionDto,user) {
    try{
      const { recieverId } = createConnectionDto
      const requesterId = user.id
      const data = await this.prisma.connections.findFirst({
        where: {
          OR: [
            {
              requesterId,
              recieverId
            },
            {
              requesterId:recieverId,
              recieverId:requesterId
            },
          ],
        }
      })

      if(!data) {
        throw ' Connection not found'
      }
      await this.prisma.connections.delete({
        where: {
          id:data.id
        }
      })

      return {
        data,message:"Connection request Cancelled"
      }
    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async decline(createConnectionDto: CreateConnectionDto) {
    try{
      const { requesterId, recieverId } = createConnectionDto
      const data = await this.prisma.connections.findFirst({
        where: {
          OR: [
            {
              requesterId,
              recieverId
            },
            {
              requesterId:recieverId,
              recieverId:requesterId
            },
          ],
        }
      })

      if(!data) {
        throw ' Connection not found'
      }
      await this.prisma.connections.delete({
        where: {
          id:data.id
        }
      })

      return {
        data,message:"Connection request Cancelled"
      }
    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async approve(createConnectionDto: CreateConnectionDto) {
    try{
      const { requesterId, recieverId } = createConnectionDto
      const data = await this.prisma.connections.findFirst({
        where: {
          OR: [
            {
              requesterId,
              recieverId
            },
            {
              requesterId:recieverId,
              recieverId:requesterId
            },
          ],
        }
      })
      return await this.prisma.connections.update({
        where: {
          id:data.id
        },
        data:{
          status:ConnectionStatusEnum.APPROVED
        },
        include:{
          requester:{
            select:{
              id:true,
              firstName:true,
              profile:{
                select:{
                  id:true,
                  headTitle:true,
                  avatar:true,
                  cover:true,
                  work_experience:true,
                  address:true
                }
              }
            }
          },
          reciever:{
            select:{
              id:true,
              firstName:true,
              profile:{
                select:{
                  id:true,
                  headTitle:true,
                  avatar:true,
                  cover:true,
                  work_experience:true,
                  address:true
                }
              }
            }
          }
        },
      })
    } catch(error) {
      console.log("error",error)
      throw new BadRequestException(error);
    }
  }

  async userConnections(id: string,pagination: { page: number; limit: number; offset: number }) {
    try {
      return await this.prisma.connections.findMany({
        where : {
          OR:[
            {
              requesterId: id,
              status:ConnectionStatusEnum.APPROVED
            },
            {
              recieverId: id,
              status:ConnectionStatusEnum.APPROVED
            }
          ]
        },
        include:{
          requester:{
            select:{
              id:true,
              firstName:true,
              profile:{
                select:{
                  id:true,
                  headTitle:true,
                  avatar:true,
                  cover:true,
                  work_experience:true,
                  address:true
                }
              }
            }
          },
          reciever:{
            select:{
              id:true,
              firstName:true,
              profile:{
                select:{
                  id:true,
                  headTitle:true,
                  avatar:true,
                  cover:true,
                  work_experience:true,
                  address:true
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
    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async pendingConnections(id: string,pagination: { page: number; limit: number; offset: number }) {
    try {
      return await this.prisma.connections.findMany({
        where : {
              recieverId: id,
              status:ConnectionStatusEnum.PENDING
        },
        include:{
          requester:{
            select:{
              id:true,
              firstName:true,
              profile:{
                select:{
                  id:true,
                  headTitle:true,
                  avatar:true,
                  cover:true,
                  work_experience:true,
                  address:true
                }
              }
            }
          },
          reciever:{
            select:{
              id:true,
              firstName:true,
              profile:{
                select:{
                  id:true,
                  headTitle:true,
                  avatar:true,
                  cover:true,
                  work_experience:true,
                  address:true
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
    } catch(error) {
      throw new BadRequestException(error);
    }
  }


  async sendedConnections(id: string,pagination: { page: number; limit: number; offset: number }) {
    try {
      return await this.prisma.connections.findMany({
        where : {
              requesterId: id,
              status:ConnectionStatusEnum.PENDING
        },
        include:{
          requester:{
            select:{
              id:true,
              firstName:true,
              profile:{
                select:{
                  id:true,
                  headTitle:true,
                  avatar:true,
                  cover:true,
                  work_experience:true,
                  address:true
                }
              }
            }
          },
          reciever:{
            select:{
              id:true,
              firstName:true,
              profile:{
                select:{
                  id:true,
                  headTitle:true,
                  avatar:true,
                  cover:true,
                  work_experience:true,
                  address:true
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
    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async remove(requesterId: string, recieverId:string) {
    try {
      const data = await this.prisma.connections.findFirst({
        where : {
          OR: [
            {
              requesterId,
              recieverId,
            },
            {
              requesterId:recieverId,
              recieverId: requesterId,
            },
          ],
        },
        include:{
          requester:{
            select:{
              firstName:true,
              profile:{
                select:{
                  headTitle:true,
                  avatar:true,
                  cover:true,
                  work_experience:true,
                  address:true
                }
              }
            }
          }
        }
      })

      if(!data) {
        throw "Connection not found"
      }

      await this.prisma.connections.deleteMany({
        where: {
          id:data?.id
        },
      });
      

      return {
        data,
        message:'Data deleted successfully'
      }
    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async connectionPostsFetch(connectionsPosts,userId) {
    try{
      if(connectionsPosts.length > 0) {
        let posts = []
        posts = connectionsPosts.flatMap((connection) => {
          if(connection.requester.id === userId) {
            const recieverPosts = connection.reciever.posts.map((post) => ({
              ...post,
              User: connection.reciever,
          }));
          return recieverPosts
          } else {
            const requesterPosts = connection.requester.posts.map((post) => ({
              ...post,
              User: connection.requester,
            }));
            return requesterPosts
          }
        });
        return posts
      } else {
        return []
      }
    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async userPosts (userId,offset,limit) {
    try {
      return await await this.prisma.post.findMany({
        where: {
          userId
        },
        select:{
          id: true,
          title: true,
          image: true,
          User:{
            select:{
              id:true,
              firstName:true,
              profile: {
                select: {
                  headTitle: true,
                  avatar: true,
                  work_experience: true,
                  address: true,
                },
              },
            }
          },
          likes: {
            select: {
              User: true,
              like: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip: offset,
        take: limit,
        })
    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async connectionPosts (userId,offset,limit) {
    try {
      return await this.prisma.connections.findMany({
        where: {
            OR: [
                { requesterId: userId },
                { recieverId: userId },
            ],
        },
        include: {
            requester: {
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
                    posts: {
                        select: {
                            id: true,
                            title: true,
                            image: true,
                            likes: {
                                select: {
                                    User: true,
                                    like: true,
                                },
                            },
                        },
                    },
                },
            },
            reciever: {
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
                    posts: {
                        select: {
                            id: true,
                            title: true,
                            image: true,
                            likes: {
                                select: {
                                    User: true,
                                    like: true,
                                },
                            },
                        },
                    },
                },
            },
        },
        orderBy: {
            createdAt: 'desc',
        },
        skip: offset,
        take: limit,
      });

    } catch(error) {
      throw new BadRequestException(error);
    }
  }
  
  async feed(userId: string, pagination: { page: number; limit: number; offset: number }) {
    try {
        // Connection Posts
        const connectionsPosts = await this.connectionPosts(userId,pagination.offset,pagination.limit)
        
        // User Posts
        const userPosts =  await this.userPosts(userId,pagination.offset,pagination.limit)

        let connectionPosts = await this.connectionPostsFetch(connectionsPosts,userId)
        
      const totalPosts = [...connectionPosts,...userPosts]

      return { data: totalPosts };
    } catch (error) {
        throw new BadRequestException(error);
    }
  }


  async peopleYouMayKnow(userId: string, pagination: { page: number; limit: number; offset: number }): Promise<any[]> {
    try {
      const selectedUser:any = await this.prisma.user.findUnique({
        where: { id: userId },
        include: {
          company: {
            include: {
              followers: true,
            },
          },
          following: {
            select: {
              recieverId: true,
            },
          },
          followedBy: {
            select: {
              requesterId: true,
            },
          },
          profile:{
            select:{
              headTitle:true
            }
          }
        },
      });
  
      if (!selectedUser || !selectedUser.company) {
        return []; // Return an empty array if the user or user's company is not found
      }
      const connections = await this.prisma.connections.findMany({
        where: {
          requesterId:selectedUser.id
        },
        select:{
          recieverId:true
        }
      })
      // Exclude Connection ids that are present in user
      const connectionsPayload = connections.map((connect)=>connect.recieverId)

      // Find people from the same company who are not in connections
      const peopleYouMayKnow = await this.prisma.user.findMany({
        where: {
          OR: [
            {
              company: {
                some: {
                  id: selectedUser.company?.id,
                },
              },
            },
            {
              AND: [
                {
                  profile: {
                    headTitle: {
                      contains: selectedUser.profile.headTitle ?? '', // Replace with the actual search text
                      mode: 'insensitive',
                    },
                  },
                },
                {
                  company: {
                    none: {}, // To ensure there is no company present
                  },
                },
              ],
            },
          ],
          id: {
            notIn: connectionsPayload,
          },
        },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          profile: {
            select: {
              headTitle: true,
              avatar: true,
              work_experience: {
                select: {
                  jobTitle: true,
                  companyName: true,
                },
              },
              address: true,
            },
          },
        },
        skip: pagination.offset,
        take: pagination.limit,
      });
      
      
  
      return peopleYouMayKnow;
    } catch(error) {
      console.log("error",error)
      throw new BadRequestException(error);
    }
  }
  

}
