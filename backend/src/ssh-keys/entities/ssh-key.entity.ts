import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('ssh_keys')
export class SshKey {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  aliasName: string;

  @Column({ select: false }) // Encrypted
  encryptedPrivateKey: string;

  @Column({ name: 'created_by' })
  createdById: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'created_by' })
  createdBy: User;

  @CreateDateColumn()
  createdAt: Date;
}
