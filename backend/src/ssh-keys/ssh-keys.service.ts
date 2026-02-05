import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SshKey } from './entities/ssh-key.entity';
import { EncryptionUtil } from '../common/utils/encryption.util';

@Injectable()
export class SshKeysService {
  constructor(
    @InjectRepository(SshKey)
    private sshKeyRepository: Repository<SshKey>,
    private encryptionUtil: EncryptionUtil,
  ) {}

  async create(aliasName: string, privateKey: string, userId: string): Promise<SshKey> {
    const existing = await this.sshKeyRepository.findOne({ where: { aliasName } });
    if (existing) {
      throw new ConflictException('SSH Key alias already exists');
    }

    const encryptedKey = this.encryptionUtil.encrypt(privateKey);
    const sshKey = this.sshKeyRepository.create({
      aliasName,
      encryptedPrivateKey: encryptedKey,
      createdById: userId,
    });

    return this.sshKeyRepository.save(sshKey);
  }

  async findAll(): Promise<SshKey[]> {
    return this.sshKeyRepository.find({
      order: { createdAt: 'DESC' },
      relations: ['createdBy'],
    });
  }

  // Internal use: retrieve decrypted key for connection
  async getDecryptedKey(aliasName: string): Promise<string> {
    const key = await this.sshKeyRepository.findOne({ 
      where: { aliasName },
      select: ['id', 'encryptedPrivateKey']
    });
    
    if (!key) {
      throw new NotFoundException(`SSH Key alias ${aliasName} not found`);
    }

    return this.encryptionUtil.decrypt(key.encryptedPrivateKey);
  }

  async remove(aliasName: string): Promise<void> {
    // TODO: check if used by any server
    const result = await this.sshKeyRepository.delete({ aliasName });
    if (result.affected === 0) {
      throw new NotFoundException(`SSH Key alias ${aliasName} not found`);
    }
  }
}
