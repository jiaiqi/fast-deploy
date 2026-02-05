import { IsString, IsEnum, IsUrl, IsOptional, Length } from 'class-validator';
import { FrameworkType } from '../entities/project.entity';

export class CreateProjectDto {
  @IsString()
  @Length(2, 50)
  name: string;

  @IsString()
  // @IsUrl() // git url often not standard http url (e.g. git@github.com:...)
  repoUrl: string;

  @IsEnum(FrameworkType)
  @IsOptional()
  framework?: FrameworkType;

  @IsString()
  @IsOptional()
  buildCommand?: string;

  @IsString()
  @IsOptional()
  distDir?: string;
}

export class UpdateProjectDto extends CreateProjectDto {}
