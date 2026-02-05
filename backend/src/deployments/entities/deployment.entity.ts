import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { Environment } from '../../environments/entities/environment.entity';
import { Artifact } from '../../artifacts/entities/artifact.entity';
import { User } from '../../users/entities/user.entity';

export enum DeploymentStatus {
  PENDING = 'pending',
  QUEUED = 'queued',
  BUILDING = 'building', // if git deploy
  DEPLOYING = 'deploying',
  SUCCESS = 'success',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}

export enum TriggerType {
  GIT = 'git',
  MANUAL = 'manual',
  ROLLBACK = 'rollback',
}

@Entity('deployments')
export class Deployment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'project_id' })
  projectId: string;

  @ManyToOne(() => Project)
  @JoinColumn({ name: 'project_id' })
  project: Project;

  @Column({ name: 'env_id' })
  envId: string;

  @ManyToOne(() => Environment)
  @JoinColumn({ name: 'env_id' })
  environment: Environment;

  @Column({
    name: 'trigger_type',
    type: 'enum',
    enum: TriggerType,
    default: TriggerType.MANUAL,
  })
  triggerType: TriggerType;

  @Column({ name: 'artifact_id', nullable: true })
  artifactId: string;

  @ManyToOne(() => Artifact)
  @JoinColumn({ name: 'artifact_id' })
  artifact: Artifact;

  @Column({ nullable: true })
  branch: string; // for git deploy

  @Column({
    type: 'enum',
    enum: DeploymentStatus,
    default: DeploymentStatus.PENDING,
  })
  status: DeploymentStatus;

  @Column({ name: 'triggered_by', nullable: true })
  triggeredById: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'triggered_by' })
  triggeredBy: User;

  @Column({ name: 'log_path', nullable: true })
  logPath: string;

  @Column({ nullable: true })
  description: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ name: 'started_at', nullable: true })
  startedAt: Date;

  @Column({ name: 'finished_at', nullable: true })
  finishedAt: Date;
}
