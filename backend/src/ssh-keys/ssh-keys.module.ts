import { Module } from '@nestjs/common';
import { SshKeysService } from './ssh-keys.service';
import { SshKeysController } from './ssh-keys.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SshKey } from './entities/ssh-key.entity';
import { EncryptionUtil } from '../common/utils/encryption.util';

@Module({
  imports: [TypeOrmModule.forFeature([SshKey])],
  controllers: [SshKeysController],
  providers: [SshKeysService, EncryptionUtil],
  exports: [SshKeysService],
})
export class SshKeysModule {}
