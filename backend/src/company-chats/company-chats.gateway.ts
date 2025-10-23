import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketServer,
} from "@nestjs/websockets";
import { CompanyChatsService } from "./company-chats.service";
import {
  CompanyChatRoomDto,
  CompanyMessageDto,
} from "./dto/create-company-chat.dto";
import { Server, Socket } from "socket.io";
import { UploadedFiles, UseInterceptors } from "@nestjs/common";
import { FileFieldsInterceptor } from "@nestjs/platform-express";

@WebSocketGateway()
export class CompanyChatsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server: Server;

  constructor(private readonly companyChatsService: CompanyChatsService) {}

  handleConnection(client: Socket) {
    console.log(`Connection Build: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Connection Disconnected: ${client.id}`);
  }

  @SubscribeMessage("company_join_room")
  handleJoinRoom(client: Socket, data: CompanyChatRoomDto) {
    return this.companyChatsService.joinRoom(client, data);
  }

  @SubscribeMessage("company_send_message")
  handleMessage(
    client: Socket,
    data: CompanyMessageDto,
  ) {
    return this.companyChatsService.sendMessage(client, data);
  }
}
