import { BadRequestException, Injectable } from '@nestjs/common';
import { ChatRoomDto, MessageDto, RoomMessagesDto } from './dto/create-user-chat.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { ImageService } from 'src/image/image.service';
import { CreateNotificationDto, NotificationTypeEnum } from 'src/notifications/dto/create-notification.dto';

@Injectable()
export class UserChatsService {

  constructor(
    private prisma: PrismaService,
    private imageService: ImageService
  ) {}

  async saveRoom(data:ChatRoomDto) {
    try{
      return await this.prisma.room.create({
        data
      })
    } catch(error){
      throw new BadRequestException(error);
    }
  }

  async findRoom(data:ChatRoomDto) {
    try{
      return await this.prisma.room.findFirst({
        where: {
          OR: [
            {
              roomCreaterId: data.roomCreaterId,
              roomAccepterId: data.roomAccepterId,
            },
            {
              roomCreaterId: data.roomAccepterId,
              roomAccepterId: data.roomCreaterId,
            },
          ],
        },
      });
    } catch(error){
      throw new BadRequestException(error);
    }
  }

  async saveMessage(data:any) {
    try{
      return await this.prisma.messages.create({
        data,
        include:{
          User:true,
          Room:true
        }
      });
    } catch(error){
      throw new BadRequestException(error);
    }
  }

  async roomMessages(data:RoomMessagesDto) {
    try{
      return await this.prisma.messages.findMany({
        where: {
          roomId:data.roomId
        }
      })
    } catch(error){
      throw new BadRequestException(error);
    }
  } 

  async joinRoom(client,data: ChatRoomDto) {
    try{
      // const isConnection = await this.prisma.connections.findFirst({
      //   where:{
      //     OR:[
      //       {
      //         requesterId:data.roomCreaterId,
      //         recieverId:data.roomAccepterId
      //       },
      //       {
      //         requesterId:data.roomAccepterId,
      //         recieverId:data.roomCreaterId
      //       }
      //     ]
      //   }
      // })

      // if(!isConnection) {
      //   throw 'Message cannot be send unless user is your connection'
      // }
      // const room = data.roomId ? await this.findRoom(data) : await this.saveRoom(data)
      const room = await this.findRoom(data)
      let roomData
      if(room) {
        roomData = room
      } else {
        roomData = await this.saveRoom(data)
      }
      client.join(roomData.id);
      console.log(`User with ID: ${client.id} joined room: ${roomData.id}`);
      client.emit('room_joined', { roomId: roomData.id });
    } catch(error) {
      console.log("error",error)
      throw new BadRequestException(error);
    }
  }

  async sendMessage(client,data:any) {
    try{
      if (data.file) {
        const fileURL = await this.imageService.uploadAllExtentions(data?.file);
        data.file = fileURL;
      }
      console.log("payload",data)
      const messageSendTo = data.sendTo
      delete data.sendTo;
      const notificationRoom = await this.prisma.notificationRoom.findFirst({
        where:{
          userId:messageSendTo 
        }
      })
      const message = await this.saveMessage(data)
      const notificationPayload:CreateNotificationDto = {
        type: NotificationTypeEnum.MESSAGE,
        userId: data.author,
        connectionId: null,
        read: false,
        eventId: null,
        messageId: message.id,
        roomId:notificationRoom?.id,
        companyId:null,
        userRoomId: messageSendTo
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
      const savedMessage = await this.prisma.messages.findFirst({
        where:{
          id:message.id
        },
        include:{
          User:{
            include:{
              profile:true
            }
          }
        }
      })
      client.join(messageSendTo);
      client.to(messageSendTo).emit('receive_notification', notificationData);
      // client.emit(messageSendTo, notificationData);
      client.to(data.roomId).emit('receive_message', savedMessage);
    } catch(error) {
      console.log("error",error)
      throw new BadRequestException(error);
    }
  }
}
