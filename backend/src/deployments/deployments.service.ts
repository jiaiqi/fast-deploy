import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Deployment, DeploymentStatus, TriggerType } from './entities/deployment.entity';
// import { InjectQueue } from '@nestjs/bullmq';
// import { Queue } from 'bullmq';
import { BindingsService } from '../bindings/bindings.service';

@Injectable()
export class DeploymentsService {
  constructor(
    @InjectRepository(Deployment)
    private deploymentRepo: Repository<Deployment>,
    // @InjectQueue('deployments') private deployQueue: Queue,
    private bindingsService: BindingsService,
  ) {}

  async createManual(projectId: string, envId: string, artifactId: string, userId: string, description?: string): Promise<Deployment> {
    // Check binding exists
    // const binding = await this.bindingsService.findOne(projectId, envId);
    
    // Create deployment record
    const deployment = this.deploymentRepo.create({
      projectId,
      envId,
      triggerType: TriggerType.MANUAL,
      artifactId,
      triggeredById: userId,
      status: DeploymentStatus.QUEUED,
      description,
    });
    const saved = await this.deploymentRepo.save(deployment);

    // Add to queue
    // await this.deployQueue.add('deploy', {
    //   deploymentId: saved.id,
    //   projectId,
    //   envId,
    //   artifactId,
    //   deployPath: binding.deployPath, // Important: pass config to job
    //   type: 'manual',
    // });

    return saved;
  }

  async findAll(page: number = 1, limit: number = 20): Promise<{ items: Deployment[], total: number }> {
    const skip = (page - 1) * limit;
    const [items, total] = await this.deploymentRepo.findAndCount({
      skip,
      take: limit,
      order: { createdAt: 'DESC' },
      relations: ['project', 'environment', 'triggeredBy'],
    });
    
    // sanitized user
    items.forEach(i => { 
      if(i.triggeredBy) {
        delete (i.triggeredBy as any).password; 
      }
    });
    return { items, total };
  }

  async findOne(id: string): Promise<Deployment> {
    const deployment = await this.deploymentRepo.findOne({
      where: { id },
      relations: ['project', 'environment', 'artifact', 'triggeredBy'],
    });
    if (!deployment) throw new NotFoundException('Deployment not found');
    if (deployment.triggeredBy) {
      delete (deployment.triggeredBy as any).password;
    }
    return deployment;
  }

  // Internal use: processor updates status
  async updateStatus(id: string, status: DeploymentStatus, logPath?: string) {
    const updateData: Partial<Deployment> = { status };
    if (status === DeploymentStatus.DEPLOYING) updateData.startedAt = new Date();
    if (status === DeploymentStatus.SUCCESS || status === DeploymentStatus.FAILED) updateData.finishedAt = new Date();
    if (logPath) updateData.logPath = logPath;
    
    await this.deploymentRepo.update(id, updateData);
  }
}
