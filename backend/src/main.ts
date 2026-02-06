import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { exec } from 'child_process';
import { createInterface } from 'readline';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  /* Swagger Configuration */
  const config = new DocumentBuilder()
    .setTitle('Fast Deploy API')
    .setDescription('API documentation for Fast Deploy system')
    .setVersion('1.0')
    .addTag('Base')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  /* Custom Port Handling Logic */
  let port = Number(process.env.PORT) || 3000;
  // Helper to handle EADDRINUSE
  const handlePortError = async (err: any, currentPort: number): Promise<number | null> => {
    if (err.code !== 'EADDRINUSE') throw err;

    console.log(`\n⚠️  端口 ${currentPort} 已被占用。`);
    // Find PID (Windows specific implementation as requested)
    // netstat -aon | findstr :3000
    try {
      // exec is now imported at top level
      const getPidCommand =
        process.platform === 'win32'
          ? `netstat -ano | findstr :${currentPort}`
          : `lsof -i :${currentPort} -t`; // Basic fallback for Linux/Mac, though user is on Win

      const pidOutput = await new Promise<string>((resolve) => {
        exec(getPidCommand, (error: any, stdout: string) => {
          resolve(stdout || '');
        });
      });

      let pid = '';
      if (process.platform === 'win32' && pidOutput) {
        // Output format: TCP 0.0.0.0:3000 0.0.0.0:0 LISTENING 1234
        const lines = pidOutput.trim().split('\n');
        if (lines.length > 0) {
          const parts = lines[0].trim().split(/\s+/);
          pid = parts[parts.length - 1]; // PID is usually the last column
        }
      }

      if (pid) {
        console.log(`⚠️  占用进程 ID (PID): ${pid}`);
      }

      // Ask User
      const rl = createInterface({
        input: process.stdin,
        output: process.stdout
      });

      const answer = await new Promise<string>((resolve) => {
        rl.question(
          `\n请选择操作：\n [y] 终止进程 ${pid} 并重试\n [n] 尝试下一个端口 (${currentPort + 1})\n [e] 退出\n> `,
          (ans: string) => {
            rl.close();
            resolve(ans.trim().toLowerCase());
          }
        );
      });

      if (answer === 'y' && pid) {
        console.log(`正在终止进程 ${pid}...`);
        await new Promise<void>((resolve, reject) => {
          exec(`taskkill /F /PID ${pid}`, (err: any) => {
            if (err) {
              console.error('终止进程失败:', err.message);
              reject(err);
            } else {
              console.log('进程已终止。');
              setTimeout(resolve, 1000); // Wait a bit for port release
            }
          });
        });
        return currentPort; // Retry same port
      } else if (answer === 'n' || answer === '') { // Default to next port if 'n' or empty
        return currentPort + 1;
      } else {
        console.log('正在退出...');
        process.exit(0);
      }

    } catch (checkErr) {
      console.error('处理端口冲突时出错:', checkErr);
      throw err; // Re-throw original if handling failed
    }
  };

  const listenWithRetry = async (tryPort: number) => {
    try {
      await app.listen(tryPort);
      const url = await app.getUrl();
      console.log(`应用已启动，访问地址: ${url}`);
      console.log(`Swagger 文档地址: ${url}/api`);
    } catch (err: any) {
      if (err.code === 'EADDRINUSE') {
        const nextPort = await handlePortError(err, tryPort);
        if (nextPort) {
          await listenWithRetry(nextPort);
        }
      } else {
        throw err;
      }
    }
  };

  await listenWithRetry(port);
}
bootstrap();
