import {Module} from '@nestjs/common';
import {CaregiversModule} from '../caregivers/caregivers.module';
import {DashboardController} from './dashboard.controller';
import {DashboardService} from './dashboard.service';

@Module({
  imports: [CaregiversModule],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
