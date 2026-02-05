import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, OneToMany } from 'typeorm';
import { Server } from './server.entity';

export enum EnvironmentType {
  CLOUD = 'cloud',
  ON_PREMISE = 'on-premise',
}

@Entity('environments')
export class Environment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;

  @Column({
    type: 'enum',
    enum: EnvironmentType,
  })
  envType: EnvironmentType;

  @Column({ type: 'text', nullable: true })
  description: string;

  @OneToMany(() => Server, server => server.environment, { cascade: true })
  servers: Server[];

  @CreateDateColumn()
  createdAt: Date;
}
