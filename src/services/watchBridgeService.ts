import {
  getInitialWatchEvents,
  sendVoiceResponseToWatch,
  subscribeToWatchEvents,
} from '@/native/WatchEventsNativeModule';
import {useCompanionStore} from '@/store/companionStore';
import type {UserRole} from '@/types/appTypes';

type WatchVoiceRecordingEvent = {
  type: 'watch_voice_recording';
  uri: string;
  fileName: string;
  mimeType: string;
};

const processedWatchRecordings = new Set<string>();

function isWatchVoiceRecording(event: unknown): event is WatchVoiceRecordingEvent {
  return Boolean(
    event &&
      typeof event === 'object' &&
      (event as {type?: string}).type === 'watch_voice_recording' &&
      typeof (event as {uri?: string}).uri === 'string',
  );
}

async function handleWatchEvent(role: UserRole, event: unknown) {
  console.log('[WATCH BRIDGE] Event received:', event);
  if (!isWatchVoiceRecording(event)) return;

  const eventKey = event.uri || event.fileName;
  if (processedWatchRecordings.has(eventKey)) {
    console.log('[WATCH BRIDGE] Skipping duplicate watch recording:', event.fileName);
    return;
  }
  processedWatchRecordings.add(eventKey);

  console.log('[WATCH BRIDGE] Uploading watch recording to backend:', event.fileName);
  const response = await useCompanionStore.getState().processWatchRecording(role, {
    uri: event.uri,
    fileName: event.fileName,
    mimeType: event.mimeType,
  });

  if (response) {
    console.log('[WATCH BRIDGE] Backend processed watch recording:', response.transcript);
    await sendVoiceResponseToWatch(response.response, response.audioUrl);
  } else {
    console.log('[WATCH BRIDGE] Backend processing returned no response');
  }
}

export function startWatchBridgeService(role: UserRole) {
  console.log('[WATCH BRIDGE] Started for role:', role);

  void getInitialWatchEvents()
    .then((events: unknown[]) => {
      console.log('[WATCH BRIDGE] Cached events found:', events.length);
      events.forEach((event) => {
        void handleWatchEvent(role, event);
      });
    })
    .catch((error: unknown) => {
      console.log(
        '[WATCH BRIDGE] Could not load cached watch events:',
        error instanceof Error ? error.message : error,
      );
    });

  const subscription = subscribeToWatchEvents((event: unknown) => {
    void handleWatchEvent(role, event);
  });

  return () => subscription.remove();
}
