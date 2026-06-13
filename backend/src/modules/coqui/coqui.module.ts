import {Module} from '@nestjs/common';
import {CoquiService} from './coqui.service';

@Module({
  providers: [CoquiService],
  exports: [CoquiService],
})
export class CoquiModule {}
