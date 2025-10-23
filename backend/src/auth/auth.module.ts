import { HttpModule } from "@nestjs/axios";
import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { ImageModule } from "src/image/image.module";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { JwtStrategy } from "./strategy";
import { UserService } from "src/user/user.service";
@Module({
  imports: [
    JwtModule.register({}),
    HttpModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        timeout: configService.get<number>("HTTP_TIMEOUT"),
        maxRedirects: configService.get<number>("HTTP_MAX_REDIRECTS"),
      }),
      inject: [ConfigService],
    }),
    ImageModule,
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, UserService],
  exports: [AuthService]
})
export class AuthModule {}
