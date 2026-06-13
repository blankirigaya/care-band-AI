import {io, Socket} from 'socket.io-client';
import {API_BASE_URL, type WellnessInsightDto} from '@/services/apiClient';
import {useCompanionStore} from '@/store/companionStore';
import {useWellnessStore} from '@/store/wellnessStore';
import type {UserRole} from '@/types/appTypes';

export type VoiceInteractionCreatedEvent = {
  elderId: string;
  transcript: string;
  response: string;
  audioUrl: string | null;
  timestamp: string;
  wellnessSummary: WellnessInsightDto;
};

let socket: Socket | null = null;

export function startRealtimeService(role: UserRole, elderId?: string | null) {
  if (role !== 'caregiver' || !elderId) {
    return () => {};
  }

  socket?.disconnect();
  socket = io(API_BASE_URL, {transports: ['websocket']});
  socket.emit('subscribeToElder', {elderId});

  socket.on('voiceInteractionCreated', (event: VoiceInteractionCreatedEvent) => {
    if (event.elderId !== elderId) return;
    useCompanionStore.getState().applyVoiceInteraction(event);
    useWellnessStore.getState().applyVoiceInteraction(event);
  });

  return () => {
    socket?.disconnect();
    socket = null;
  };
}
