import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bullmq';
import appConfig from './config/app.config';
import { PrismaModule } from './prisma/prisma.module';
import { PermissionsModule } from './common/permissions/permissions.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { FormsModule } from './modules/forms/forms.module';
import { AssignmentsModule } from './modules/assignments/assignments.module';
import { SubmissionsModule } from './modules/submissions/submissions.module';
import { ApprovalsModule } from './modules/approvals/approvals.module';
import { ExportsModule } from './modules/exports/exports.module';
import { SyncModule } from './modules/sync/sync.module';
import { HealthController } from './health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig],
    }),
    BullModule.forRoot({
      connection: {
        url: process.env.REDIS_URL || 'redis://localhost:6379',
      },
    }),
    PrismaModule,
    PermissionsModule,
    AuthModule,
    UsersModule,
    FormsModule,
    AssignmentsModule,
    SubmissionsModule,
    ApprovalsModule,
    ExportsModule,
    SyncModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
