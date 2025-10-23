import { Module } from "@nestjs/common";
import { ImageModule } from "src/image/image.module";
import { JobController } from "./job.controller";
import { JobService } from "./job.service";

@Module({
  imports: [ImageModule],
  controllers: [JobController],
  providers: [JobService],
})
export class JobModule {}
