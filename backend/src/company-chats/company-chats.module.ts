import { Module } from '@nestjs/common';
import { CompanyChatsService } from './company-chats.service';
import { CompanyChatsGateway } from './company-chats.gateway';
import { ImageModule } from 'src/image/image.module';

@Module({
  imports: [ImageModule],
  providers: [CompanyChatsGateway, CompanyChatsService],
})
export class CompanyChatsModule {}
