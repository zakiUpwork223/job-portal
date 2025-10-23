import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from "@nestjs/websockets";
import { UserChatsService } from "./user-chats.service";
import { Server, Socket } from "socket.io";
import {
  ChatRoomDto,
  MessageDto,
} from "./dto/create-user-chat.dto";

@WebSocketGateway({
  cors: { origin: "*", methods: ["GET", "POST"] },
})
export class UserChatsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server: Server;

  constructor(private readonly userChatsService: UserChatsService) {}

  handleConnection(client: Socket) {
    console.log(`Connection Build: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Connection Disconnected: ${client.id}`);
  }

  @SubscribeMessage("join_room")
  handleJoinRoom(client: Socket, data: ChatRoomDto) {
    return this.userChatsService.joinRoom(client, data);
  }

  // @UseInterceptors(FileFieldsInterceptor([{ name: "file", maxCount: 1 }]))
  @SubscribeMessage("send_message")
  handleMessage(
    client: Socket,
    data: MessageDto,
  ) {
    console.log("data",data)
    return this.userChatsService.sendMessage(client, data);
  }
}
