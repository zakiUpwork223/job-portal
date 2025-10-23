import { Module } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { NotificationsGateway } from './notifications.gateway';
import { ConnectionsModule } from 'src/connections/connections.module';
import { ConnectionsService } from 'src/connections/connections.service';

@Module({
  imports: [ConnectionsModule],
  providers: [NotificationsGateway, NotificationsService, ConnectionsService],
})
export class NotificationsModule {}
