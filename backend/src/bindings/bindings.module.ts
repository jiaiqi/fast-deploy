import { Module } from '@nestjs/common';
import { BindingsService } from './bindings.service';
import { BindingsController } from './bindings.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectEnvBinding } from './entities/binding.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectEnvBinding])],
  controllers: [BindingsController],
  providers: [BindingsService],
  exports: [BindingsService],
})
export class BindingsModule {}
