import { Module } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ImageModule } from "src/image/image.module";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { AuthModule } from "src/auth/auth.module";

@Module({
  imports: [ImageModule,AuthModule],
  controllers: [UserController],
  providers: [UserService, JwtService],
})
export class UserModule {}
