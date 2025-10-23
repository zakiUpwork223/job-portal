import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { CloudinaryProvider } from "./cloudinary.provider";
import { ImageService } from "./image.service";

@Module({
  imports: [ConfigModule],
  exports: [CloudinaryProvider, ImageService],
  providers: [CloudinaryProvider, ImageService],
})
export class ImageModule {}
