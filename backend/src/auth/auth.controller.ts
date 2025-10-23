import { Body, Controller, HttpCode, Post, Get, Query } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { ForgotPasswordDto, LogInDto, SignUpDto, SocialDto } from "./dto";
import { ApiBearerAuth, ApiTags, ApiOperation } from "@nestjs/swagger";
import { ApiResponseTags } from "src/shared/decorators/api-response-tags.decorator";

@ApiBearerAuth("Authorization")
@ApiTags("Auth")
@ApiResponseTags()
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(201)
  @Post("signup")
  @ApiOperation({
    summary: "User Registration",
    description: "Create a new user account",
  })
  register(@Body() signUpDto: SignUpDto) {
    return this.authService.signup(signUpDto);
  }

  @Post("login")
  @ApiOperation({
    summary: "User Login",
    description: "Authenticate and log in",
  })
  login(@Body() loginDto: LogInDto) {
    return this.authService.login(loginDto);
  }

  @HttpCode(200)
  @Post("forgot-Password")
  @ApiOperation({
    summary: "Forgot Password",
    description: "Reset password for a user",
  })
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.authService.forgotPassword(dto);
  }

  @HttpCode(200)
  @Get("getLinkedinData")
  @ApiOperation({
    summary: "Get LinkedIn Data",
    description: "Retrieve LinkedIn data for a user",
  })
  async getLinkedInData(@Query("code") authorizationCode: string) {
    return this.authService.handleLinkedInAuth(authorizationCode);
  }
}
