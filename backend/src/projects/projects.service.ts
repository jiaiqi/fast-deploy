import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Project, FrameworkType } from './entities/project.entity';
import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private projectsRepository: Repository<Project>,
  ) {}

  async create(createProjectDto: CreateProjectDto, ownerId: string): Promise<Project> {
    const existing = await this.projectsRepository.findOne({ where: { name: createProjectDto.name } });
    if (existing) {
      throw new ConflictException('Project name already exists');
    }

    // Auto-detect framework simple logic if not provided
    if (!createProjectDto.framework) {
      if (createProjectDto.repoUrl.includes('uni-app')) {
         createProjectDto.framework = FrameworkType.UNIAPP;
         createProjectDto.buildCommand = 'npm run build:h5';
      } else {
         createProjectDto.framework = FrameworkType.VUE2;
      }
    }

    const project = this.projectsRepository.create({
      ...createProjectDto,
      ownerId,
    });
    return this.projectsRepository.save(project);
  }

  async findAll(page: number = 1, limit: number = 20, search?: string): Promise<{ items: Project[], total: number }> {
    const skip = (page - 1) * limit;
    const where = search ? { name: Like(`%${search}%`) } : {};
    
    const [items, total] = await this.projectsRepository.findAndCount({
      where,
      skip,
      take: limit,
      order: { createdAt: 'DESC' },
      relations: ['owner'], // populate owner info
    });

    // Sanitized owner info
    items.forEach(item => {
      if (item.owner) {
        delete (item.owner as any).password;
      }
    });

    return { items, total };
  }

  async findOne(id: string): Promise<Project> {
    const project = await this.projectsRepository.findOne({ 
      where: { id },
      relations: ['owner'] 
    });
    if (!project) throw new NotFoundException(`Project with ID ${id} not found`);
    if (project.owner) {
      delete (project.owner as any).password;
    }
    return project;
  }

  async update(id: string, updateProjectDto: UpdateProjectDto): Promise<Project> {
    const project = await this.findOne(id);
    this.projectsRepository.merge(project, updateProjectDto);
    return this.projectsRepository.save(project);
  }

  async remove(id: string): Promise<void> {
    // TODO: Check bindings before delete
    const result = await this.projectsRepository.delete(id);
    if (result.affected === 0) {
       throw new NotFoundException(`Project with ID ${id} not found`);
    }
  }
}
