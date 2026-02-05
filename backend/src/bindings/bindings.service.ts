import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectEnvBinding } from './entities/binding.entity';

@Injectable()
export class BindingsService {
  constructor(
    @InjectRepository(ProjectEnvBinding)
    private bindingRepo: Repository<ProjectEnvBinding>,
  ) {}

  async create(createBindingDto: Partial<ProjectEnvBinding>): Promise<ProjectEnvBinding> {
    const existing = await this.bindingRepo.findOne({
      where: { projectId: createBindingDto.projectId, envId: createBindingDto.envId }
    });
    if (existing) {
      throw new ConflictException('Binding already exists for this project and environment');
    }
    const binding = this.bindingRepo.create(createBindingDto);
    return this.bindingRepo.save(binding);
  }

  async findAllByProject(projectId: string): Promise<ProjectEnvBinding[]> {
    return this.bindingRepo.find({
      where: { projectId },
      relations: ['environment'],
      order: { createdAt: 'DESC' }
    });
  }

  async findOne(projectId: string, envId: string): Promise<ProjectEnvBinding> {
    const binding = await this.bindingRepo.findOne({
      where: { projectId, envId },
      relations: ['environment']
    });
    if (!binding) throw new NotFoundException('Binding not found');
    return binding;
  }
  
  // Also needed for deployment to find by binding ID directly? Or just use project+env
  async findById(id: string): Promise<ProjectEnvBinding | null> {
    return this.bindingRepo.findOne({ where: { id }, relations: ['project', 'environment'] });
  }

  async update(projectId: string, envId: string, updateData: Partial<ProjectEnvBinding>) {
    const binding = await this.findOne(projectId, envId);
    this.bindingRepo.merge(binding, updateData);
    return this.bindingRepo.save(binding);
  }

  async remove(projectId: string, envId: string) {
    const result = await this.bindingRepo.delete({ projectId, envId });
    if (result.affected === 0) {
      throw new NotFoundException('Binding not found');
    }
  }
}
