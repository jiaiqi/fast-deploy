import { NestFactory } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { UsersService } from '../users/users.service';
import { UserRole } from '../users/entities/user.entity';
import * as Joi from 'joi';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validationSchema: Joi.object({
        DB_HOST: Joi.string().optional(),
        DB_PORT: Joi.number().optional(),
        DB_USERNAME: Joi.string().optional(),
        DB_PASSWORD: Joi.string().optional().allow(''),
        DB_DATABASE: Joi.string().optional(),
        PORT: Joi.number().default(3000),
        JWT_SECRET: Joi.string().required(),
        JWT_EXPIRES_IN: Joi.string().required(),
        ENCRYPTION_KEY: Joi.string().length(32).required(),
        REDIS_HOST: Joi.string().optional(),
        REDIS_PORT: Joi.number().optional().default(6379),
      }),
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        entities: [__dirname + '/../**/*.entity{.ts,.js}'],
        synchronize: true,
      }),
    }),
    UsersModule,
  ],
})
class SeedModule {}

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(SeedModule);
  const usersService = app.get(UsersService);

  const adminUsername = 'admin';
  const existingAdmin = await usersService.findOne(adminUsername);

  if (existingAdmin) {
    console.log('Admin user already exists');
  } else {
    console.log('Creating admin user...');
    await usersService.create({
      username: adminUsername,
      password: 'admin123',
      role: UserRole.ADMIN,
    });
    console.log('Admin user created: admin / admin123');
  }

  await app.close();
}

void bootstrap();
