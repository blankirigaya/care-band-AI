import {Module} from '@nestjs/common';
import {AIModule} from '../ai/ai.module';
import {ConversationsModule} from '../conversations/conversations.module';
import {CoquiModule} from '../coqui/coqui.module';
import {RealtimeModule} from '../realtime/realtime.module';
import {VoiceController} from './voice.controller';
import {VoiceService} from './voice.service';

@Module({
  imports: [AIModule, ConversationsModule, CoquiModule, RealtimeModule],
  controllers: [VoiceController],
  providers: [VoiceService],
  exports: [VoiceService],
})
export class VoiceModule {}
