import { Module } from '@nestjs/common';
import { EnvironmentsService } from './environments.service';
import { EnvironmentsController } from './environments.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Environment } from './entities/environment.entity';
import { Server } from './entities/server.entity';
import { SshKeysModule } from '../ssh-keys/ssh-keys.module';
import { EncryptionUtil } from '../common/utils/encryption.util';

@Module({
  imports: [
    TypeOrmModule.forFeature([Environment, Server]),
    SshKeysModule,
  ],
  controllers: [EnvironmentsController],
  providers: [EnvironmentsService, EncryptionUtil],
  exports: [EnvironmentsService], // Export for Deployment module
})
export class EnvironmentsModule {}
