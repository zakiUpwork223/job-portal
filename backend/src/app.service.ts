import { Injectable } from '@nestjs/common'

@Injectable()
export class AppService {
  getHello(): string {
    return 'Welcome to Job Portal! Find your dream job here. :-)'
  }
}
