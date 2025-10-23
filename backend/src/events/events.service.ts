import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from "@nestjs/common";

import { User } from "@prisma/client";

import { AttendEvent, EventDto, MarkNotification } from "./dto/create-event.dto";
import { ImageService } from "src/image/image.service";
import { PrismaService } from "src/prisma/prisma.service";
import { NotificationTypeEnum } from "src/notifications/dto/create-notification.dto";

@Injectable()
export class EventsService {
  constructor(
    private prisma: PrismaService,
    private imageService: ImageService
  ) {}

  async create(
    createEventDetails: EventDto,
    logo: Express.Multer.File,
    user
  ) {
    try {
      const logoURL = await this.imageService.uploadImage(logo);
      createEventDetails.logo = logoURL
      const speakers = createEventDetails.speakers ? JSON.parse(createEventDetails.speakers) : []
      const eventData = await this.prisma.event.create({
        data: {
          ...createEventDetails,
          organizer:user.id,
          speakers: {
            create: speakers.map((speakerId) => ({
              userId: speakerId,
            })),
          },
        },
        include:{
          User:{
            include:{
              profile:true
            }
          },
          speakers:{
            include:{
              event:true,
              speaker:{
                include:{
                  profile:true
                }
              }
            }
          }
        }
      });
      return eventData;
    } catch (error) {
      console.log("error",error)
      throw new BadRequestException(error);
    }
  }

  async attendWithdrawEvent(user,payload:AttendEvent) {
    try{
      const data =  await this.prisma.eventAttendes.findFirst({
        where: {
          eventId:payload.eventId,
          userId:user.id
        },
        include:{
          attende: {
            include:{
              profile:true
            }
          },
          event:true
        }
      })

      if(data) {
        await this.prisma.eventAttendes.delete({
          where: {
            id:data.id,
          }
        })
        data.attending = false
        await this.prisma.notification.deleteMany({
          where:{
            type:NotificationTypeEnum.EVENT,
            userId:user.id
          }
        })
        return data
      }

      return await this.prisma.eventAttendes.create({
        data:{
          eventId:payload.eventId,
          userId:user.id
        },
        include:{
          attende: {
            include:{
              profile:true
            }
          },
          event:true
        }
      })

    } catch(error) {
      console.log(error)
      throw new BadRequestException(error);
    }
  }

  async findAll(userId: string, pagination: { page: number; limit: number; offset: number }) {
    try {
      const count = await this.prisma.event.count({
        where: {
          organizer:userId
        }
      })
      const data =  await this.prisma.event.findMany({
        where: {
          organizer:userId,
        },
        include:{
          User:{
            select:{
              firstName:true
            }
          },
          speakers:{
            select:{
              event:true,
              speaker:{
                select:{
                  id:true,
                  firstName:true,
                  profile:{
                    select:{
                      avatar:true,
                      headTitle:true,
                      cover:true
                    }
                  }
                }
              }
            }
          },
          attendes:{
            include:{
              attende:{
                include:{
                  profile:true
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
      });
      return { 
        count,
        data
      }
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async organizerEventsNotification(id:string,pagination: { page: number; limit: number; offset: number }) {
    try {
      const count = await this.prisma.notification.count({
        where:{
          type:NotificationTypeEnum.EVENT,
          userRoomId:id
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip: pagination.offset,
        take: pagination.limit,
      })
      const data = await this.prisma.notification.findMany({
        where:{
          type:NotificationTypeEnum.EVENT,
          userRoomId:id
        },
        include:{
          user:{
            include:{
              profile:true
            }
          }
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip: pagination.offset,
        take: pagination.limit,
      })
      return { count, data }
    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async markAsRead(data:MarkNotification) {
    try {
      return await this.prisma.notification.update({
        where: {
          id:data.notificationId
        },
        data:{
          read:true
        }
      })
    } catch(error) {
      throw new BadRequestException(error);
    }
  }

  async genericEvents( pagination: { page: number; limit: number; offset: number }, user ) {
    try {
      const count = await this.prisma.event.count({
        where:{
          organizer: {
            not: user.id
          }
        }
      })
      const data = await this.prisma.event.findMany({
        where:{
          organizer: {
            not: user.id
          }
        },
        include:{
          User:{
           select:{
            firstName:true
           }
          },
          speakers:{
            include:{
              event:true,
              speaker:{
                select:{
                  id:true,
                  firstName:true,
                  profile:{
                    select:{
                      avatar:true,
                      headTitle:true,
                      cover:true
                    }
                  }
                }
              }
            }
          },
            attendes:{
              include:{
                attende:{
                  include:{
                    profile:true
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
      });
      return { 
        count,
        data
      }
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async findOne(id: string) {
    try {
      const event = await this.prisma.event.findFirst({
        where: {
          id,
        },
        include:{
          User:{
            select:{
              firstName:true
            }
          },
          speakers:{
            include:{
              event:true,
              speaker:{
                select:{
                  id:true,
                  firstName:true,
                  profile:{
                    select:{
                      avatar:true,
                      headTitle:true,
                      cover:true
                    }
                  }
                }
              }
            }
          },
          attendes:{
            include:{
              attende:{
                include:{
                  profile:true
                }
              }
            }
          }
        }
      });

      if (!event) {
        throw new NotFoundException(`Event with ID ${id} not found.`);
      }

      return event;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async searchEvents(query: { keyText: string }) {
    try {
      const { keyText } = query;
      const events = await this.prisma.event.findMany({
        where: {
          title: {
            contains: keyText,
            mode: "insensitive",
          },
        },
        include:{
          User:{
            select:{
              firstName:true
            }
          },
          speakers:{
            include:{
              event:true,
              speaker:{
                select:{
                  id:true,
                  firstName:true,
                  profile:{
                    select:{
                      avatar:true,
                      headTitle:true,
                      cover:true
                    }
                  }
                }
              }
            }
          },
          attendes:{
            include:{
              attende:{
                include:{
                  profile:true
                }
              }
            }
          }
        }
      });

      if (!events || events.length === 0) {
        throw new NotFoundException(
          `No events found with the search query: ${keyText}`
        );
      }

      return events;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async update(
    id: string,
    updateEventDetails: EventDto,
    files
  ) {
    try {
      const existingEvent = await this.prisma.event.findFirst({
        where: {
          id,
        },
      });
      if (!existingEvent) {
        throw new NotFoundException(`Event with ID ${id} not found`);
      }
      if (files.logo) {
        const logoURL = await this.imageService.uploadImage(files.logo[0]);
        updateEventDetails.logo = logoURL;
      }
      const speakers = updateEventDetails.speakers ? JSON.parse(updateEventDetails.speakers) : []
      if (speakers && speakers.length > 0) {
        await this.prisma.eventSpeakers.deleteMany({
          where: {
            eventId: id,
          },
        });

        const speakersPayload = speakers.map(speakerId => ({
          eventId: id,
          userId: speakerId,
        }))
        delete updateEventDetails.speakers        
        await this.prisma.eventSpeakers.createMany({
          data: speakersPayload
        });
      }
      const event = await this.prisma.event.update({
        where: {
          id: id,
        },
        data: updateEventDetails,
        include:{
          User:{
            select:{
              firstName:true
            }
          },
          speakers:{
            include:{
              event:true,
              speaker:{
                select:{
                  id:true,
                  firstName:true,
                  profile:{
                    select:{
                      avatar:true,
                      headTitle:true,
                      cover:true
                    }
                  }
                }
              }
            }
          },
          attendes:{
            include:{
              attende:{
                include:{
                  profile:true
                }
              }
            }
          }
        }
      });
      return event;
    } catch (error) {
      console.log(error)
      throw new BadRequestException(error);
    }
  }

  async remove(id: string) {
    try {
      const existingEvent = await this.prisma.event.findFirst({
        where: {
          id,
        },
      });

      if (!existingEvent) {
        throw new NotFoundException(`Event with ID ${id} not found`);
      }

      await this.prisma.event.delete({
        where: {
          id,
        },
      });

      return existingEvent;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }
}
