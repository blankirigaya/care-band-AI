import {MiddlewareConsumer, Module, NestModule} from '@nestjs/common';
import {ConfigModule} from '@nestjs/config';
import {validateEnv} from './config/env.validation';
import {LoggingMiddleware} from './common/middleware/logging.middleware';
import {PrismaModule} from './prisma/prisma.module';
import {AIModule} from './modules/ai/ai.module';
import {AuthModule} from './modules/auth/auth.module';
import {CaregiversModule} from './modules/caregivers/caregivers.module';
import {ConversationsModule} from './modules/conversations/conversations.module';
import {DashboardModule} from './modules/dashboard/dashboard.module';
import {HealthModule} from './modules/health/health.module';
import {SOSModule} from './modules/sos/sos.module';
import {UsersModule} from './modules/users/users.module';
import {VoiceModule} from './modules/voice/voice.module';
import {WellnessModule} from './modules/wellness/wellness.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
    }),
    PrismaModule,
    AIModule,
    AuthModule,
    UsersModule,
    CaregiversModule,
    ConversationsModule,
    HealthModule,
    VoiceModule,
    WellnessModule,
    SOSModule,
    DashboardModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggingMiddleware).forRoutes('*');
  }
}
