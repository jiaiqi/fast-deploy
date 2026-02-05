import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn, Unique } from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { Environment } from '../../environments/entities/environment.entity';

@Entity('project_env_bindings')
@Unique(['projectId', 'envId'])
export class ProjectEnvBinding {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'project_id' })
  projectId: string;

  @ManyToOne(() => Project, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'project_id' })
  project: Project;

  @Column({ name: 'env_id' })
  envId: string;

  @ManyToOne(() => Environment, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'env_id' })
  environment: Environment;

  @Column({ name: 'deploy_path' })
  deployPath: string; // deployment directory on server

  @Column({ default: 'main' })
  branch: string;

  @Column({ name: 'custom_build_args', nullable: true })
  customBuildArgs: string;

  @Column({ name: 'auto_deploy', default: false })
  autoDeploy: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
