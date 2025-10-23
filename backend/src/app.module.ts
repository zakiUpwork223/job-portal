import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "./auth/auth.module";
import { CommonModule } from "./common/common.module";
import { PrismaModule } from "./prisma/prisma.module";
import { UserModule } from './user/user.module';
import { ImageModule } from './image/image.module';
import { JobModule } from './job/job.module';
import { CompanyModule } from './company/company.module';
import { EventsModule } from './events/events.module';
import { PostsModule } from './posts/posts.module';
import { LikesModule } from './likes/likes.module';
import { ConnectionsModule } from './connections/connections.module';
import { UserChatsModule } from './user-chats/user-chats.module';
import { CompanyChatsModule } from './company-chats/company-chats.module';
import { NotificationsModule } from './notifications/notifications.module';
import { AppController } from "./app.controller";
import { AppService } from "./app.service";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    CommonModule,
    UserModule,
    ImageModule,
    JobModule,
    CompanyModule,
    EventsModule,
    PostsModule,
    LikesModule,
    ConnectionsModule,
    UserChatsModule,
    CompanyChatsModule,
    NotificationsModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
  ],
})
export class AppModule {}
