import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum FrameworkType {
  VUE2 = 'vue2',
  UNIAPP = 'uniapp',
}

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;

  @Column()
  repoUrl: string;

  @Column({
    type: 'enum',
    enum: FrameworkType,
    default: FrameworkType.VUE2,
  })
  framework: FrameworkType;

  @Column({ default: 'npm run build' })
  buildCommand: string;

  @Column({ default: 'dist' })
  distDir: string;

  @Column({ name: 'owner_id' })
  ownerId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'owner_id' })
  owner: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
