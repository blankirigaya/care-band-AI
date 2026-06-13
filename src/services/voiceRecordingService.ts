import {voiceRecorder} from '@/native/VoiceRecorderNativeModule';

export type RecordedAudioFile = {
  uri: string;
  fileName: string;
  mimeType: string;
};

export const voiceRecordingService = {
  async startRecording(): Promise<void> {
    await voiceRecorder.startRecording();
  },

  async stopRecording(): Promise<RecordedAudioFile> {
    return voiceRecorder.stopRecording();
  },
};
