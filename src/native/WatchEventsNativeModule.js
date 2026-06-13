import {NativeEventEmitter, NativeModules} from 'react-native';
import {
  WATCH_EVENT_EMITTER_NAME,
  WATCH_EVENT_NATIVE_MODULE,
} from '../constants/watchEventConstants';

const WatchEvents = NativeModules[WATCH_EVENT_NATIVE_MODULE];

if (!WatchEvents) {
  console.warn('WatchEvents native module is not available.');
}

export const watchEventsEmitter = WatchEvents
  ? new NativeEventEmitter(WatchEvents)
  : null;

export function subscribeToWatchEvents(callback) {
  if (!watchEventsEmitter) {
    return {remove: () => {}};
  }

  return watchEventsEmitter.addListener(WATCH_EVENT_EMITTER_NAME, callback);
}

export async function getInitialWatchEvents() {
  if (!WatchEvents?.getInitialEvents) {
    return [];
  }

  return WatchEvents.getInitialEvents();
}

export async function sendVoiceResponseToWatch(response, audioUrl) {
  if (!WatchEvents?.sendVoiceResponse) {
    return false;
  }

  return WatchEvents.sendVoiceResponse(response, audioUrl ?? '');
}
