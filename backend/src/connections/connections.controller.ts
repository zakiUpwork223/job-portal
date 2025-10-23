import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { ConnectionsService } from './connections.service';
import { CreateConnectionDto } from './dto/create-connection.dto';
import { JwtGuard } from 'src/auth/guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ApiResponseTags } from 'src/shared/decorators/api-response-tags.decorator';
import { GetUser } from 'src/shared';
import { Pagination } from 'src/shared/decorators/pagination.decorator';

@ApiBearerAuth("Authorization")
@ApiTags("Connections")
@ApiResponseTags()
@Controller('connections')
@UseGuards(JwtGuard)
export class ConnectionsController {
  constructor(private readonly connectionsService: ConnectionsService) {}

  @Post()
  create(@GetUser() user,@Body() createConnectionDto: any) {
    return this.connectionsService.create(createConnectionDto,user);
  }

  @Post("/cancel")
  cancel(@GetUser() user,@Body() createConnectionDto: CreateConnectionDto) {
    return this.connectionsService.cancel(createConnectionDto,user);
  }

  @Post("/decline")
  decline(@Body() createConnectionDto: CreateConnectionDto) {
    return this.connectionsService.decline(createConnectionDto);
  }

  @Post("/approve")
  approve(@Body() createConnectionDto: CreateConnectionDto) {
    return this.connectionsService.approve(createConnectionDto);
  }

  @Get('feed')
  feed(@GetUser() user, @Pagination() pagination: { page: number; limit: number; offset: number }) {
    return this.connectionsService.feed(user.id, pagination);
  }

  @Get('people-you-may-know')
  peopleYouMayKnow(@GetUser() user, @Pagination() pagination: { page: number; limit: number; offset: number }) {
    return this.connectionsService.peopleYouMayKnow(user.id, pagination);
  }

  @Get('')
  findConnections(@GetUser() user, @Pagination() pagination: { page: number; limit: number; offset: number }) {
    return this.connectionsService.userConnections(user.id, pagination);
  }

  @Get('pending-connections')
  pendingConnections(@GetUser() user, @Pagination() pagination: { page: number; limit: number; offset: number }) {
    return this.connectionsService.pendingConnections(user.id, pagination);
  }

  @Get('sended-connections')
  sendedConnections(@GetUser() user, @Pagination() pagination: { page: number; limit: number; offset: number }) {
    return this.connectionsService.sendedConnections(user.id, pagination);
  }

  @Delete(':requesterId/:recieverId')
  remove(@Param('requesterId') requesterId: string, @Param('recieverId') recieverId: string) {
    return this.connectionsService.remove(requesterId,recieverId);
  }
}
