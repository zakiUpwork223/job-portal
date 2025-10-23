import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { LikesService } from './likes.service';
import { LikeRequestDto } from './dto/create-like.dto';
import { JwtGuard } from 'src/auth/guard';
import { ApiTags } from '@nestjs/swagger';
import { ApiResponseTags } from 'src/shared/decorators/api-response-tags.decorator';

@Controller('likes')
@ApiTags("Likes")
@ApiResponseTags()
@UseGuards(JwtGuard)
export class LikesController {
  constructor(private readonly likesService: LikesService) {}

  @Post()
  create(@Body() createLikeDto: LikeRequestDto) {
    return this.likesService.addOrUpdate(createLikeDto);
  }
}
