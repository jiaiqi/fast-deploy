import { Controller, Get, Post, Body, Put, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { BindingsService } from './bindings.service';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('api/projects/:projectId/bindings')
export class BindingsController {
  constructor(private readonly bindingsService: BindingsService) {}

  @Post()
  create(@Param('projectId') projectId: string, @Body() bindingDto: any) {
    return this.bindingsService.create({ ...bindingDto, projectId });
  }

  @Get()
  findAll(@Param('projectId') projectId: string) {
    return this.bindingsService.findAllByProject(projectId);
  }

  @Get(':envId')
  findOne(@Param('projectId') projectId: string, @Param('envId') envId: string) {
    return this.bindingsService.findOne(projectId, envId);
  }

  @Put(':envId')
  update(
    @Param('projectId') projectId: string,
    @Param('envId') envId: string,
    @Body() bindingDto: any,
  ) {
    return this.bindingsService.update(projectId, envId, bindingDto);
  }

  @Delete(':envId')
  remove(@Param('projectId') projectId: string, @Param('envId') envId: string) {
    return this.bindingsService.remove(projectId, envId);
  }
}
