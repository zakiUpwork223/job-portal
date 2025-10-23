import { Module } from "@nestjs/common";

import { EventsService } from "./events.service";
import { EventsController } from "./events.controller";
import { ImageModule } from "src/image/image.module";

@Module({
  imports: [ImageModule],
  controllers: [EventsController],
  providers: [EventsService],
})
export class EventsModule {}
