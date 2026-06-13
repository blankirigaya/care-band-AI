import {NativeModules} from 'react-native';

export type RecordedAudio = {
  path: string;
  uri: string;
  mimeType: string;
  fileName: string;
};

type VoiceRecorderModule = {
  startRecording: () => Promise<string>;
  stopRecording: () => Promise<RecordedAudio>;
  playUrl: (url: string) => Promise<boolean>;
  stopPlayback: () => void;
};

const VoiceRecorder = NativeModules.VoiceRecorder as VoiceRecorderModule | undefined;

function requireVoiceRecorder(): VoiceRecorderModule {
  if (!VoiceRecorder) {
    throw new Error('Voice recorder native module is not available. Rebuild the Android app.');
  }
  return VoiceRecorder;
}

export const voiceRecorder = {
  startRecording: () => requireVoiceRecorder().startRecording(),
  stopRecording: () => requireVoiceRecorder().stopRecording(),
  playUrl: (url: string) => requireVoiceRecorder().playUrl(url),
  stopPlayback: () => requireVoiceRecorder().stopPlayback(),
};
