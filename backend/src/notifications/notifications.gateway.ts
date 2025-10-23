// import { WebSocketGateway, SubscribeMessage, MessageBody, WebSocketServer, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
// import { NotificationsService } from './notifications.service';
// import {  NotificationRoomJoinDto } from './dto/create-notification.dto';
// import { Server, Socket } from 'socket.io';
// import { CreateConnectionDto } from 'src/connections/dto/create-connection.dto';

// @WebSocketGateway({
//   cors: { origin: "*", methods: ["GET", "POST"] },
// })
// export class NotificationsGateway implements OnGatewayConnection, OnGatewayDisconnect {
//   @WebSocketServer() server: Server;

//   constructor(private readonly notificationsService: NotificationsService) {}

//   handleConnection(client: Socket) {
//     console.log(`Connection Build notifications: ${client.id}`);
//   }

//   handleDisconnect(client: Socket) {
//     console.log(`Connection Disconnected notifications: ${client.id}`);
//   }

//   @SubscribeMessage('join_notification_room')
//   joinRoom(client: Socket, @MessageBody() data:NotificationRoomJoinDto) {
//     console.log("notification room gateway",client)
//     return this.notificationsService.joinRoom(client,data);
//   }

//   @SubscribeMessage('send_connection_request')
//   sendConnectionRequest(client: Socket,@MessageBody() data: CreateConnectionDto) {
//     return this.notificationsService.sendConnectionRequest(client,data);
//   }

//   @SubscribeMessage('approve_connection_request')
//   approveConnectionRequest(client: Socket,@MessageBody() data: CreateConnectionDto) {
//     return this.notificationsService.approveConnectionRequest(client,data);
//   }
// }

import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from "@nestjs/websockets";
// import { NotificationsService } from './notifications.service';
import { Server, Socket } from "socket.io";
import { CreateConnectionDto } from 'src/connections/dto/create-connection.dto';
import {  EventNotificationDto, NotificationRoomJoinDto } from './dto/create-notification.dto';
import { NotificationsService } from "./notifications.service";


@WebSocketGateway({
  cors: { origin: "*", methods: ["GET", "POST"] },
})
export class NotificationsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server: Server;

  constructor(private readonly notificationsService: NotificationsService) {}

  handleConnection(client: Socket) {
    console.log(`Connection Build notification: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Connection Disconnected notification: ${client.id}`);
  }

  @SubscribeMessage("join_notification_room")
  handleJoinRoom(client: Socket, data: NotificationRoomJoinDto) {
    return this.notificationsService.joinRoom(client, data);
  }

  @SubscribeMessage("send_connection_request")
  sendConnectionRequest(client: Socket, data: CreateConnectionDto) {
    return this.notificationsService.sendConnectionRequest(client, data);
  }

  @SubscribeMessage("approve_connection_request")
  approveConnectionRequest(client: Socket, data: CreateConnectionDto) {
    return this.notificationsService.approveConnectionRequest(client, data);
  }

  @SubscribeMessage("event_connection_notification")
  eventNotification(client: Socket, data:EventNotificationDto) {
    return this.notificationsService.eventNotification(client, data);
  }
}

