import { AppDataSource } from '../config/sqlite-datasource';
import { User, UserRole } from '../users/entities/user.entity';
import { Project, FrameworkType } from '../projects/entities/project.entity';
import { Environment, EnvironmentType } from '../environments/entities/environment.entity';
import * as bcrypt from 'bcrypt';

async function seed() {
  try {
    console.log('Initializing database connection...');
    await AppDataSource.initialize();
    console.log('Database connected.');

    const userRepo = AppDataSource.getRepository(User);
    const projectRepo = AppDataSource.getRepository(Project);
    const envRepo = AppDataSource.getRepository(Environment);

    // 1. Create Admin User
    const adminEmail = 'admin@example.com';
    let admin = await userRepo.findOne({ where: { email: adminEmail } });

    if (!admin) {
      console.log('Creating admin user...');
      const hashedPassword = await bcrypt.hash('admin123', 10);
      admin = userRepo.create({
        username: 'admin',
        email: adminEmail,
        password: hashedPassword,
        role: UserRole.ADMIN,
      });
      await userRepo.save(admin);
      console.log('Admin user created (admin / admin123).');
    } else {
      console.log('Admin user already exists.');
    }

    // 2. Create Sample Project
    const projectName = 'Fast Deploy Frontend';
    let project = await projectRepo.findOne({ where: { name: projectName } });

    if (!project) {
      console.log('Creating sample project...');
      project = projectRepo.create({
        name: projectName,
        repoUrl: 'https://github.com/example/fast-deploy-frontend.git',
        framework: FrameworkType.VUE2, // Using VUE2 as default for now, can change
        buildCommand: 'npm run build',
        distDir: 'dist',
        owner: admin,
      });
      await projectRepo.save(project);
      console.log('Sample project created.');
    } else {
      console.log('Sample project already exists.');
    }

    // 3. Create Sample Environment
    const envName = 'Production';
    let env = await envRepo.findOne({ where: { name: envName } });

    if (!env) {
      console.log('Creating sample environment...');
      env = envRepo.create({
        name: envName,
        envType: EnvironmentType.ON_PREMISE,
        description: 'Primary production environment',
      });
      await envRepo.save(env);
      console.log('Sample environment created.');
    } else {
      console.log('Sample environment already exists.');
    }

    console.log('Seeding completed.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
