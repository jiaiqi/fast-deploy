import { Controller, Get, Post, Delete, Param, UseInterceptors, UploadedFile, Body, UseGuards, Request, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { SshKeysService } from './ssh-keys.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('api/ssh-keys')
export class SshKeysController {
  constructor(private readonly sshKeysService: SshKeysService) {}

  @Roles(UserRole.ADMIN)
  @Post()
  @UseInterceptors(FileInterceptor('privateKey'))
  async uploadKey(
    @UploadedFile() file: Express.Multer.File,
    @Body('alias') alias: string,
    @Request() req: any,
  ) {
    if (!file || !alias) {
      throw new BadRequestException('File and alias are required');
    }
    
    const privateKeyContent = file.buffer.toString('utf-8');
    // Basic validation
    if (!privateKeyContent.includes('PRIVATE KEY')) {
      throw new BadRequestException('Invalid private key format');
    }

    return this.sshKeysService.create(alias, privateKeyContent, req.user.userId);
  }

  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.sshKeysService.findAll();
  }

  @Roles(UserRole.ADMIN)
  @Delete(':alias')
  remove(@Param('alias') alias: string) {
    return this.sshKeysService.remove(alias);
  }
}
