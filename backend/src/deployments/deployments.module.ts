import { Module } from '@nestjs/common';
import { DeploymentsService } from './deployments.service';
import { DeploymentsController } from './deployments.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Deployment } from './entities/deployment.entity';
// import { BullModule } from '@nestjs/bullmq';
import { DeployProcessor } from './deployments.processor';
import { ArtifactsModule } from '../artifacts/artifacts.module';
import { EnvironmentsModule } from '../environments/environments.module';
import { BindingsModule } from '../bindings/bindings.module';
import { SshKeysModule } from '../ssh-keys/ssh-keys.module';
import { EncryptionUtil } from '../common/utils/encryption.util';

@Module({
  imports: [
    TypeOrmModule.forFeature([Deployment]),
    // BullModule.registerQueue({
    //   name: 'deployments',
    // }),
    ArtifactsModule,
    EnvironmentsModule,
    BindingsModule,
    SshKeysModule,
  ],
  controllers: [DeploymentsController],
  providers: [DeploymentsService, DeployProcessor, EncryptionUtil],
})
export class DeploymentsModule {}
