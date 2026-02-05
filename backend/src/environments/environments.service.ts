import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Environment } from './entities/environment.entity';
import { Server, AuthType } from './entities/server.entity';
import { EncryptionUtil } from '../common/utils/encryption.util';
import { NodeSSH } from 'node-ssh';
import { SshKeysService } from '../ssh-keys/ssh-keys.service';

@Injectable()
export class EnvironmentsService {
  constructor(
    @InjectRepository(Environment)
    private envRepo: Repository<Environment>,
    @InjectRepository(Server)
    private serverRepo: Repository<Server>,
    private encryptionUtil: EncryptionUtil,
    private sshKeysService: SshKeysService,
  ) {}

  async create(createEnvDto: Partial<Environment>): Promise<Environment> {
    const existing = await this.envRepo.findOne({ where: { name: createEnvDto.name } });
    if (existing) throw new ConflictException('Environment name already exists');
    return this.envRepo.save(this.envRepo.create(createEnvDto));
  }

  async findAll(): Promise<Environment[]> {
    return this.envRepo.find({ relations: ['servers'] });
  }

  async findOne(id: string): Promise<Environment> {
    const env = await this.envRepo.findOne({ where: { id }, relations: ['servers'] });
    if (!env) throw new NotFoundException('Environment not found');
    return env;
  }

  async addServer(envId: string, serverData: Partial<Server>): Promise<Server> {
    // Basic validation
    if (serverData.authType === AuthType.PASSWORD && (serverData as any)['password']) {
       serverData.encryptedPassword = this.encryptionUtil.encrypt((serverData as any)['password']);
       delete (serverData as any)['password'];
    } else if (serverData.authType === AuthType.KEY && !serverData.sshKeyAlias) {
       throw new BadRequestException('sshKeyAlias required for KEY auth type');
    }

    const server = this.serverRepo.create({
      ...serverData,
      envId,
    });
    return this.serverRepo.save(server);
  }

  async updateServer(envId: string, serverId: string, serverData: Partial<Server>) {
    // Similar logic to addServer (omitted for brevity)
    if ((serverData as any)['password']) {
       serverData.encryptedPassword = this.encryptionUtil.encrypt((serverData as any)['password']);
       delete (serverData as any)['password'];
    }
    await this.serverRepo.update({ id: serverId, envId }, serverData);
    return this.serverRepo.findOneBy({ id: serverId });
  }

  async removeServer(envId: string, serverId: string) {
    await this.serverRepo.delete({ id: serverId, envId });
  }

  // SSH Connection Test
  async testConnection(server: Partial<Server> & { password?: string }): Promise<{ success: boolean; message?: string }> {
    const ssh = new NodeSSH();
    let privateKey, password;

    try {
      if (server.authType === AuthType.KEY) {
        if (!server.sshKeyAlias) throw new Error('No SSH Key alias provided');
        privateKey = await this.sshKeysService.getDecryptedKey(server.sshKeyAlias);
      } else {
        // If password provided in request (new server), use it. Else decrypt existing.
        if (server['password']) {
          password = server['password'];
        } else if (server.encryptedPassword) {
          password = this.encryptionUtil.decrypt(server.encryptedPassword);
        } else {
           // try fetch from DB if ID exists
           if (server.id) {
              const dbServer = await this.serverRepo.findOne({ where: { id: server.id }, select: ['encryptedPassword'] });
              if (dbServer?.encryptedPassword) {
                 password = this.encryptionUtil.decrypt(dbServer.encryptedPassword);
              }
           }
        }
        if (!password) throw new Error('No password provided');
      }

      await ssh.connect({
        host: server.host,
        port: server.port || 22,
        username: server.username,
        privateKey,
        password,
      });

      ssh.dispose();
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }
}
