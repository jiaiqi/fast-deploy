import { Controller, Get, Post, Body, Put, Param, Delete, UseGuards } from '@nestjs/common';
import { EnvironmentsService } from './environments.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('api/environments')
export class EnvironmentsController {
  constructor(private readonly environmentsService: EnvironmentsService) {}

  @Roles(UserRole.ADMIN)
  @Post()
  create(@Body() createEnvDto: any) {
    return this.environmentsService.create(createEnvDto);
  }

  @Get()
  findAll() {
    return this.environmentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.environmentsService.findOne(id);
  }

  @Roles(UserRole.ADMIN)
  @Post(':id/servers')
  addServer(@Param('id') id: string, @Body() serverDto: any) {
    return this.environmentsService.addServer(id, serverDto);
  }

  @Roles(UserRole.ADMIN)
  @Delete(':id/servers/:serverId')
  removeServer(@Param('id') id: string, @Param('serverId') serverId: string) {
    return this.environmentsService.removeServer(id, serverId);
  }

  @Roles(UserRole.ADMIN)
  @Post(':id/servers/test')
  testConnection(@Body() serverDto: any) {
     return this.environmentsService.testConnection(serverDto);
  }
}
