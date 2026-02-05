import { OnWorkerEvent, Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';
import { DeploymentsService } from './deployments.service';
import { DeploymentStatus } from './entities/deployment.entity';
import { ArtifactsService } from '../artifacts/artifacts.service';
import { EnvironmentsService } from '../environments/environments.service';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';
import * as unzipper from 'unzipper';
import { NodeSSH } from 'node-ssh';
import { AuthType } from '../environments/entities/server.entity';
import { SshKeysService } from '../ssh-keys/ssh-keys.service';
import { EncryptionUtil } from '../common/utils/encryption.util';

@Processor('deployments')
export class DeployProcessor extends WorkerHost {
  private readonly logger = new Logger(DeployProcessor.name);

  constructor(
    private deploymentsService: DeploymentsService,
    private artifactsService: ArtifactsService,
    private environmentsService: EnvironmentsService,
    private sshKeysService: SshKeysService,
    private encryptionUtil: EncryptionUtil,
  ) {
    super();
  }

  async process(job: Job): Promise<any> {
    const { deploymentId, artifactId, envId, deployPath } = job.data;
    this.logger.log(`Start processing deployment ${deploymentId}`);
    
    await this.deploymentsService.updateStatus(deploymentId, DeploymentStatus.DEPLOYING);

    const tempDir = path.join('/tmp', `deploy-${deploymentId}`);
    if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });

    try {
      // 1. Get Artifact
      const artifact = await this.artifactsService.findOne(artifactId);
      const artifactPath = this.artifactsService.getFilePath(artifact.filePath);
      
      // 2. Extract
      this.logger.log(`Extracting ${artifactPath}...`);
      await fs.createReadStream(artifactPath)
        .pipe(unzipper.Extract({ path: tempDir }))
        .promise();
      
      // 3. Get Servers
      const env = await this.environmentsService.findOne(envId);
      if (!env.servers || env.servers.length === 0) {
         throw new Error('No servers found in environment');
      }

      // 4. Deploy to each server (Sequential for now, could be parallel)
      for (const server of env.servers) {
        this.logger.log(`Deploying to server ${server.host}...`);
        const ssh = new NodeSSH();
        
        let password, privateKey;
        
        if (server.authType === AuthType.KEY) {
           privateKey = await this.sshKeysService.getDecryptedKey(server.sshKeyAlias);
        } else {
           password = this.encryptionUtil.decrypt(server.encryptedPassword);
        }

        await ssh.connect({
          host: server.host,
          port: server.port || 22,
          username: server.username,
          privateKey,
          password
        });
        
        // Clean and Upload
        const targetPath = path.isAbsolute(deployPath) ? deployPath : path.join(server.webRoot, deployPath);
        
        // Ensure parent dir exists (mkdir -p) logic... skipped for brevity, assuming targetPath is valid
        // Clear directory content? Be careful.
        // await ssh.execCommand(`rm -rf ${targetPath}/*`); // Dangerous!
        
        // Upload - node-ssh putDirectory
        await ssh.putDirectory(tempDir, targetPath, {
           recursive: true,
           concurrency: 10,
        });

        // Post deploy script
        if (server.postDeployScript) {
           await ssh.execCommand(server.postDeployScript);
        }
        
        ssh.dispose();
      }

      await this.deploymentsService.updateStatus(deploymentId, DeploymentStatus.SUCCESS);
      this.logger.log(`Deployment ${deploymentId} success`);

    } catch (error) {
      this.logger.error(`Deployment ${deploymentId} failed`, error.stack);
      await this.deploymentsService.updateStatus(deploymentId, DeploymentStatus.FAILED);
      throw error;
    } finally {
       // Cleanup temp
       if(fs.existsSync(tempDir)) {
          fs.rmSync(tempDir, { recursive: true, force: true });
       }
    }
  }
}
