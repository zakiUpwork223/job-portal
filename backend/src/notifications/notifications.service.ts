import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateNotificationDto, EventNotificationDto, NotificationRoomDto, NotificationRoomJoinDto, NotificationTypeEnum, RecieveNotificationDto } from './dto/create-notification.dto';
import { ConnectionsService } from 'src/connections/connections.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { ConnectionStatusEnum, CreateConnectionDto } from 'src/connections/dto/create-connection.dto';
import { Socket } from 'socket.io';

@Injectable()
export class NotificationsService {
  constructor(
    private prisma: PrismaService,
    private connectionService: ConnectionsService,
  ) {}

  async findRoom(data) {
    try{
      return await this.prisma.notificationRoom.findFirst({
        where: {
          userId:data.userId
        },
      });
    } catch(error){
      throw new BadRequestException(error);
    }
  }

  async joinRoom(client,data:NotificationRoomJoinDto) {
    try{
      const response =  await this.findRoom(data)
      client.join(response.userId);
      client.emit('notification_room_joined', { roomId: response.userId });
      console.log("notification room joining")
    } catch(error) {
      console.log(error)
      throw new BadRequestException(error);
    }
  }

  async sendConnectionRequest(client,payload: CreateConnectionDto) {
    try {
      const userId = payload.userId
      delete payload.userId
      const user = await this.prisma.user.findFirst({
        where: {
          id:userId
        }
      })
      const data:any = await this.connectionService.create(payload,user)
      const notificationRoom = await this.prisma.notificationRoom.findFirst({
        where:{
          userId:payload.recieverId 
        }
      })
      const notificationPayload:CreateNotificationDto = {
        type: NotificationTypeEnum.CONNECTION_REQUEST,
        userId: userId,
        connectionId: data.id,
        read: false,
        eventId: null,
        messageId: null,
        userRoomId: payload.recieverId,
        companyId:null,
        roomId: notificationRoom?.id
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
      client.join(payload.recieverId);
      client.to(payload.recieverId).emit('receive_notification_connection_request', notificationData);
    } catch(error) {
      console.log("error",error)
      throw new BadRequestException(error);
    }
  }

  async approveConnectionRequest(client,payload: CreateConnectionDto) {
    try {
      const { requesterId, recieverId } = payload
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
      await this.prisma.connections.update({
        where: {
          id:data.id
        },
        data:{
          status:ConnectionStatusEnum.APPROVED
        }
      })

      const roomFound = data.requesterId == payload.userId ?  payload.recieverId : payload.requesterId
      const notificationRoom = await this.prisma.notificationRoom.findFirst({
        where:{
          userId:roomFound 
        }
      })

      const notificationPayload:CreateNotificationDto = {
        type: NotificationTypeEnum.CONNECTION_APPROVAL,
        userId: payload.userId,
        connectionId: data.id,
        read: false,
        eventId: null,
        messageId: null,
        companyId:null,
        userRoomId:data.requesterId == payload.userId ?  payload.recieverId : payload.requesterId,
        roomId: notificationRoom?.id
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
      // client.emit(payload.recieverId, notificationData);
      client.join(roomFound);
      client.to(roomFound).emit('receive_notification_connection_request', notificationData);
    } catch(error) {
      console.log("error",error)
      throw new BadRequestException(error);
    }
  }

  async eventNotification(client,payload: EventNotificationDto) {
    try {
      const { eventId, organizer, userId } = payload

      const notificationRoom = await this.prisma.notificationRoom.findFirst({
        where:{
          userId:organizer 
        }
      })

      const notificationPayload:CreateNotificationDto = {
        type: NotificationTypeEnum.EVENT,
        userId: userId,
        connectionId: null,
        read: false,
        eventId,
        messageId: null,
        userRoomId:organizer,
        companyId:null,
        roomId: notificationRoom?.id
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
      client.join(organizer);
      client.to(organizer).emit('event_notification_request', notificationData);
    } catch(error) {
      console.log("error",error)
      throw new BadRequestException(error);
    }
  }
}
