import { Module } from '@nestjs/common';
import { UserChatsService } from './user-chats.service';
import { UserChatsGateway } from './user-chats.gateway';
import { ImageModule } from 'src/image/image.module';

@Module({
  imports: [ImageModule],
  providers: [UserChatsGateway, UserChatsService],
})
export class UserChatsModule {}
