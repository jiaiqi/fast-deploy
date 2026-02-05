import { Controller, Get, Post, Body, Param, UseGuards, Request, Query } from '@nestjs/common';
import { DeploymentsService } from './deployments.service';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('api/deployments')
export class DeploymentsController {
  constructor(private readonly deploymentsService: DeploymentsService) {}

  @Post()
  create(@Body() body: any, @Request() req: any) {
     // body: { projectId, envId, artifactId, description }
    return this.deploymentsService.createManual(
      body.projectId,
      body.envId,
      body.artifactId,
      req.user.userId,
      body.description
    );
  }

  @Get()
  findAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
  ) {
    return this.deploymentsService.findAll(page, limit);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.deploymentsService.findOne(id);
  }

  // TODO: Add logs endpoint via WebSocket or streaming
}
