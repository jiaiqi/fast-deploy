import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Environment } from './environment.entity';
import { SshKey } from '../../ssh-keys/entities/ssh-key.entity';

export enum AuthType {
  KEY = 'key',
  PASSWORD = 'password',
}

@Entity('servers')
export class Server {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'env_id' })
  envId: string;

  @ManyToOne(() => Environment, env => env.servers, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'env_id' })
  environment: Environment;

  @Column()
  host: string;

  @Column({ default: 22 })
  port: number;

  @Column()
  username: string;

  @Column({
    name: 'auth_type',
    type: 'enum',
    enum: AuthType,
    default: AuthType.KEY,
  })
  authType: AuthType;

  @Column({ name: 'ssh_key_alias', nullable: true })
  sshKeyAlias: string;

  @ManyToOne(() => SshKey)
  @JoinColumn({ name: 'ssh_key_alias', referencedColumnName: 'aliasName' })
  sshKey: SshKey;

  @Column({ name: 'encrypted_password', nullable: true, select: false })
  encryptedPassword: string;

  @Column({ name: 'web_root' })
  webRoot: string;

  @Column({ name: 'post_deploy_script', type: 'text', nullable: true })
  postDeployScript: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
