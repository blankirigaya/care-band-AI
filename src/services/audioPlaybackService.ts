import {voiceRecorder} from '@/native/VoiceRecorderNativeModule';

export const audioPlaybackService = {
  async playAiResponse(audioUrl: string): Promise<void> {
    await this.stopResponse();
    await voiceRecorder.playUrl(audioUrl);
  },

  async pauseResponse(): Promise<void> {
    await this.stopResponse();
  },

  async stopResponse(): Promise<void> {
    voiceRecorder.stopPlayback();
  },
};
