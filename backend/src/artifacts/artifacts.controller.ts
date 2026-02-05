import { Controller, Get, Post, Param, Delete, UseInterceptors, UploadedFile, Body, UseGuards, Request, Res, NotFoundException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ArtifactsService } from './artifacts.service';
import { AuthGuard } from '@nestjs/passport';
import type { Response } from 'express';
import * as fs from 'fs';

@UseGuards(AuthGuard('jwt'))
@Controller('api/projects/:projectId/artifacts')
export class ArtifactsController {
  constructor(private readonly artifactsService: ArtifactsService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  async upload(
    @Param('projectId') projectId: string,
    @UploadedFile() file: Express.Multer.File,
    @Body('version') version: string,
    @Request() req: any,
  ) {
    return this.artifactsService.create(projectId, file, req.user.userId, version);
  }

  @Get()
  findAll(@Param('projectId') projectId: string) {
    return this.artifactsService.findAllByProject(projectId);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.artifactsService.remove(id);
  }

  @Get(':id/download')
  async download(@Param('id') id: string, @Res() res: Response) {
    const artifact = await this.artifactsService.findOne(id);
    const filePath = this.artifactsService.getFilePath(artifact.filePath);
    
    if (!fs.existsSync(filePath)) {
       throw new NotFoundException('File not found on disk');
    }

    res.download(filePath, artifact.originalFilename);
  }
}
