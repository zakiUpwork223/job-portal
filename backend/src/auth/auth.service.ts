import { HttpService } from "@nestjs/axios";
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
// import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import * as bcrypt from 'bcryptjs';
import { CommonService } from "src/common/common.service";
import { ImageService } from "src/image/image.service";
import { PrismaService } from "src/prisma/prisma.service";
import { ForgotPasswordDto, SocialDto } from "./dto";
import { LogInDto } from "./dto/login.dto";
import { SignUpDto } from "./dto/signup.dto";
import axios from "axios";


@Injectable()
export class AuthService {
  constructor(
    private prismaService: PrismaService,
    private configService: ConfigService,
    private common: CommonService,
    private readonly httpService: HttpService,
    private jwt: JwtService,
    private imageService: ImageService
  ) {}
  private readonly accessTokenUrl = process.env.LINKEDIN_ACCESS_TOKEN_URL;
  private readonly userInfoUrl = process.env.LINKEDIN_USER_INFO_URL;
  private readonly clientId = process.env.LINKEDIN_CLIENT_ID;
  private readonly clientSecret = process.env.LINKEDIN_CLIENT_SECRET;
  private readonly redirectUri = process.env.LINKEDIN_REDIRECT_URI;

  async signup(signupDto: SignUpDto) {
    try {
      const user = await this.prismaService.user.findUnique({
        where: {
          email: signupDto.email,
        },
      });

      if (user) throw new ConflictException("User already exist!");

      if (signupDto.avatar) {
        const avatarUrl = await this.imageService.uploadImage(signupDto.avatar);
        if (!avatarUrl) throw new BadRequestException("Error uploading image");

        signupDto["avatar"] = avatarUrl;
      }

      const { password } = signupDto;
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const userData = {
        firstName: signupDto.fullName,
        email: signupDto.email,
        password: hashedPassword,
        mobilePhone: signupDto.mobilePhone,
        role: signupDto.role,
        socialAccounts: false, // Set LINKEDIN as a boolean
      };

      const profileData = {
        bio: signupDto.bio,
        avatar: signupDto?.avatar,
        // education: JSON.stringify(signupDto.education),
        // work_experience: JSON.stringify(signupDto.work_experience),
      };

      const educationData =
        signupDto?.education?.map((edu) => ({
          institute: edu.institute,
          degree: edu.degree,
          startTime: edu.startTime,
          endTime: edu.endTime,
        })) || [];

      const workExperienceData =
        signupDto?.work_experience?.map((exp: any) => ({
          jobTitle: exp.jobTitle,
          companyName: exp.companyName,
          jobType: exp.jobType,
          workPlace_Type: exp.workPlace_Type,
          startTime: exp.startTime,
          endTime: exp.endTime,
        })) || [];

      const newUser = await this.prismaService.user.create({
        // data: queryData,
        data: {
          ...userData,
          profile: {
            create: {
              ...profileData,
              education: {
                createMany: {
                  data: educationData,
                },
              },
              work_experience: {
                createMany: {
                  data: workExperienceData,
                },
              },
            },
          },
        },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          role: true,
          profile: {
            select: {
              avatar: true,
              work_experience: true,
              education: true,
            },
          },
        },
      });

      const { access_token } = await this.signToken(
        newUser.id,
        newUser.email,
        newUser.role,
        newUser.firstName,
        newUser.profile?.avatar
      );

      await this.prismaService.notificationRoom.create({
        data:{
          userId:newUser.id
        }
      })
      return {
        fullName: newUser.firstName,
        email: newUser.email,
        role: newUser.role,
        avatar: newUser.profile.avatar,
        access_token,
      };
    } catch (error) {
      {
        if (error.code === "P2002") {
          throw new ForbiddenException("Credentials taken");
        }
      }
      throw error;
    }
  }

  async login(loginDto: LogInDto) {
    try {
      const user = await this.prismaService.user.findFirst({
        where: {
          email: loginDto.email,
        },
        include: {
          profile: {
            include: {
              education: true,
              work_experience: true,
            },
          },
        },
      });
      if (!user) throw new NotFoundException("User does not exist!");

      if (user.socialAccounts) {
        throw new ForbiddenException("Cannot log in with a social account!");
      }

      if (!user.password.trim().length) {
        throw new ForbiddenException("Password does not match!");
      }

      const isPasswordMatch = await bcrypt.compare(loginDto.password, user.password)

      if (!isPasswordMatch) {
        throw new ForbiddenException("Password incorrect!");
      }
      const { access_token } = await this.signToken(
        user.id,
        user.email,
        user.role,
        user.firstName,
        user.profile?.avatar
      );

      const notificationRoom = await this.prismaService.notificationRoom.findFirst({
        where: {
          userId:user.id
        }
      })

      if(!notificationRoom) {
        await this.prismaService.notificationRoom.create({
          data:{
            userId:user.id
          }
        })
      }

      return {
        fullName: user.firstName,
        email: user.email,
        role: user.role,
        avatar: user.profile.avatar,
        access_token,
      };
    } catch (err) {
      console.log(err)
      throw err;
    }
  }

  async signToken(id: string, email: string, role: string, name: string, avatar: string) {
    const payload = {
      id,
      email,
      role,
      name,
      avatar
    };

    const jwt_secret = this.configService.get("JWT_SECRET");

    const token = await this.jwt.signAsync(payload, {
      expiresIn: "20h",
      secret: jwt_secret,
    });

    return {
      access_token: token,
    };
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    try {
      const { email } = dto;
      const user = await this.prismaService.user.findUnique({
        where: {
          email: dto.email,
        },
        include:{
          profile:true
        }
      });
      if (!user) throw new ForbiddenException("User does not exist!");

      if (user.socialAccounts) {
        throw new ForbiddenException(
          "Cannot reset password for a social account!"
        );
      }

      const { access_token } = await this.signToken(
        user.id,
        user.email,
        user.role,
        user.firstName,
        user.profile?.avatar
      );

      const url = `${this.configService.get("HOST")}/reset-password?id=${
        user.id
      }&token=${access_token}`;

      await this.common.sendMail(email, "JobPortal Forgot Password", url);

      return { message: "Email sent successfully" };
    } catch (error) {
      throw error;
    }
  }

  async handleLinkedInAuth(authorizationCode: string): Promise<any> {
    try {
      const accessToken = await this.getAccessToken(authorizationCode);
      const linkedInData = await this.getUserInfo(accessToken);
      // return this.signupFromLinkedIn(linkedInData);
      const existingUser = await this.prismaService.user.findUnique({
        where: {
          email: linkedInData.email,
        },
      });

      if (existingUser) {
        // User exists, proceed with login
        return this.loginWithLinkedIn(linkedInData);
      } else {
        // User does not exist, proceed with signup
        return this.signupFromLinkedIn(linkedInData);
      }
    } catch (error) {
      throw error;
    }
  }

  async getAccessToken(authorizationCode: string): Promise<string> {
    const requestBody = {
      grant_type: "authorization_code",
      client_id: this.clientId,
      client_secret: this.clientSecret,
      code: authorizationCode,
      redirect_uri: this.redirectUri,
      scope: "profile email openid",
    };
    const headers = {
      method: "POST",
      "Content-Type": "application/x-www-form-urlencoded",
    };
    try {
      const response = await axios.post(this.accessTokenUrl, null, {
        params: requestBody,
        headers, // Add the headers option here
      });
      return response.data.access_token;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async getUserInfo(accessToken: string): Promise<any> {
    try {
      const response = await axios.get(this.userInfoUrl, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      return response.data;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }

  async loginWithLinkedIn(linkedInData: any): Promise<any | null> {
    try {
      const email = linkedInData.email;

      // Check if a user with the same email exists
      const existingUser = await this.prismaService.user.findUnique({
        where: {
          email,
        },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          role: true,
          socialAccounts: true,
          profile: {
            select: {
              avatar: true,
            },
          },
        },
      });

      if (!existingUser || !existingUser.socialAccounts) {
        // User does not exist or is not a social account, return error
        throw new ForbiddenException("Invalid login attempt");
      }

      // Update socialAccounts to include LINKEDIN as a boolean
      await this.prismaService.user.update({
        where: {
          id: existingUser.id,
        },
        data: {
          socialAccounts: true, // Set LINKEDIN as a boolean
        },
      });

      const { access_token } = await this.signToken(
        existingUser.id,
        existingUser.email,
        existingUser.role,
        existingUser?.firstName,
        existingUser.profile?.avatar
      );

      // Check if the "avatar" value is null, and return an empty array if it is
      const avatar = existingUser.profile?.avatar || null;

      const notificationRoom = await this.prismaService.notificationRoom.findFirst({
        where: {
          userId:existingUser.id
        }
      })

      if(!notificationRoom) {
        await this.prismaService.notificationRoom.create({
          data:{
            userId:existingUser.id
          }
        })
      }

      return {
        message: "Login Successfully",
        fullName: existingUser.firstName,
        email: existingUser.email,
        role: existingUser.role,
        avatar,
        access_token,
      };
    } catch (error) {
      console.log("error", error);
      // Handle any errors, such as database errors
      if (error.code === "P2002") {
        throw new ForbiddenException("Credentials taken");
      }
      throw new BadRequestException(error);
    }
  }

  async signupFromLinkedIn(linkedInData: any): Promise<any | null> {
    try {
      const email = linkedInData.email;

      // Check if a user with the same email already exists
      const existingUser = await this.prismaService.user.findUnique({
        where: {
          email,
        },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          role: true,
          socialAccounts: true,
          profile: {
            select: {
              avatar: true,
            },
          },
        },
      });

      if (existingUser) {
        // User with this email already exists, return an error
        throw new ForbiddenException("User with this email already exists");
      }

      // Proceed to create a new user
      const userData: any = {
        firstName: linkedInData.name,
        email: linkedInData.email,
        role: "USER", // Set the default role value here
        mobilePhone: "null",
        password: "null",
        socialAccounts: true, // Set LINKEDIN as a boolean
      };

      const profileData = {
        avatar: linkedInData?.picture,
        bio: "User from LINKED In",
      };

      // Create a new user in the database
      const newUser = await this.prismaService.user.create({
        data: {
          ...userData,
          profile: {
            create: {
              ...profileData,
            },
          },
        },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          role: true,
          profile: {
            select: {
              avatar: true,
            },
          },
        },
      });

      // Generate an access token for the new user
      const { access_token } = await this.signToken(
        newUser.id,
        newUser.email,
        newUser.role,
        newUser.firstName,
        newUser.profile?.avatar
      );

      await this.prismaService.notificationRoom.create({
        data:{
          userId:newUser.id
        }
      })

      // Check if the "avatar" value is null, and return an empty array if it is
      const avatar = newUser.profile?.avatar || null;
      return {
        message: "Signup Successfully",
        fullName: newUser.firstName,
        email: newUser.email,
        role: newUser.role,
        avatar,
        access_token,
      };
    } catch (error) {
      console.log("error", error);
      // Handle any errors, such as database errors
      if (error.code === "P2002") {
        throw new ForbiddenException("Credentials taken");
      }
      throw new BadRequestException(error);
    }
  }
}
