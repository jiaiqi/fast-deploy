import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Artifact } from './entities/artifact.entity';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';
import * as unzipper from 'unzipper';

@Injectable()
export class ArtifactsService {
  private readonly uploadPath: string;

  constructor(
    @InjectRepository(Artifact)
    private artifactRepo: Repository<Artifact>,
    private configService: ConfigService,
  ) {
    this.uploadPath = this.configService.get<string>('STORAGE_PATH', './uploads');
    if (!fs.existsSync(this.uploadPath)) {
      fs.mkdirSync(this.uploadPath, { recursive: true });
    }
  }

  async create(projectId: string, file: Express.Multer.File, uploaderId: string, version?: string, remark?: string): Promise<Artifact> {
    if (!file) throw new BadRequestException('File is required');
    
    // Safety check for file extension
    const ext = path.extname(file.originalname).toLowerCase();
    if (!['.zip', '.tar.gz', '.tgz'].includes(ext)) {
       throw new BadRequestException('Only .zip and .tar.gz files are allowed');
    }

    // Basic ZIP content check - looking for index.html or similar (optional, warning based)
    // For now, valid zip structure check could be implemented here

    const filename = `${projectId}-${Date.now()}${ext}`;
    const filePath = path.join(this.uploadPath, filename);
    
    fs.writeFileSync(filePath, file.buffer);

    const artifact = this.artifactRepo.create({
      projectId,
      originalFilename: file.originalname,
      filePath: filename, // store relative filename
      fileSize: file.size,
      uploaderId,
      version: version || `v-${Date.now()}`,
    });

    return this.artifactRepo.save(artifact);
  }

  async findAllByProject(projectId: string): Promise<Artifact[]> {
    return this.artifactRepo.find({
      where: { projectId },
      order: { createdAt: 'DESC' },
      relations: ['uploader']
    });
  }

  async findOne(id: string): Promise<Artifact> {
    const artifact = await this.artifactRepo.findOne({ where: { id } });
    if (!artifact) throw new NotFoundException('Artifact not found');
    return artifact;
  }

  async remove(id: string) {
    const artifact = await this.findOne(id);
    const fullPath = path.join(this.uploadPath, artifact.filePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
    await this.artifactRepo.delete(id);
  }

  getFilePath(filename: string): string {
    return path.join(this.uploadPath, filename);
  }
}
