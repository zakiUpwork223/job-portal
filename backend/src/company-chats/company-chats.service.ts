import { BadRequestException, Injectable } from '@nestjs/common';
import { CompanyChatRoomDto, CompanyMessageDto } from './dto/create-company-chat.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { ImageService } from 'src/image/image.service';
import { CreateNotificationDto, NotificationTypeEnum } from 'src/notifications/dto/create-notification.dto';

@Injectable()
export class CompanyChatsService {
  constructor(
    private prisma: PrismaService,
    private imageService: ImageService
  ) {}

  async saveRoom(data:CompanyChatRoomDto) {
    try{
      return await this.prisma.companyRoom.create({
        data
      })
    } catch(error){
      throw new BadRequestException(error);
    }
  }

  async findRoom(data:CompanyChatRoomDto) {
    try{
      return await this.prisma.companyRoom.findFirst({
        where: {
          companyRoomCreaterId:data.companyRoomCreaterId,
          companyRoomAccepterId:data.companyRoomAccepterId
        },
      });
    } catch(error){
      throw new BadRequestException(error);
    }
  }
  
  async joinRoom(client,data: CompanyChatRoomDto) {
    try{
      console.log("company rooms")
      const room = await this.findRoom(data)
      let roomData
      if(room) {
        roomData = room
      } else {
        roomData = await this.saveRoom(data)
      }
      client.join(roomData.id);
      console.log("roomData",roomData)
      console.log(`User with ID: ${client.id} joined room: ${roomData.id}`);
      client.emit('company_room_joined', { roomId: roomData.id });
    } catch(error) {
      console.log("error",error)
      throw new BadRequestException(error);
    }
  }

  async saveMessage(data:CompanyMessageDto) {
    try{
      return await this.prisma.companyMessages.create({
        data,
        include:{
          User:{
            include:{
              profile:true
            }
          },
          Room:true,
          Company:true
        }
      });
    } catch(error){
      throw new BadRequestException(error);
    }
  }

  async sendMessage(client,data:CompanyMessageDto) {
    try{
      if (data?.file) {
        const fileURL = await this.imageService.uploadAllExtentions(data?.file);
        console.log("fileURL",fileURL)
        data.file = fileURL;
      }
      const message = await this.saveMessage(data)
      const notificationRoom = await this.prisma.notificationRoom.findFirst({
        where:{
          userId:data.author 
        }
      })
      const notificationPayload:CreateNotificationDto = {
        type: NotificationTypeEnum.MESSAGE,
        userId: data.author,
        connectionId: null,
        read: false,
        eventId: null,
        messageId: message.id,
        roomId:notificationRoom?.id,
        companyId:data.company,
        userRoomId: data.author
      }
      const notificationData = await this.prisma.notification.create({
        data:notificationPayload,
        include: {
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
      client.to(data.author).emit('receive_notification', notificationData);
      client.to(data.roomId).emit('company_receive_message', message);
    } catch(error) {
      throw new BadRequestException(error);
    }
  }
}
