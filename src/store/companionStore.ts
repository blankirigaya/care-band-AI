import {create} from 'zustand';
import {companionMessages} from '@/mock/mockData';
import {audioPlaybackService} from '@/services/audioPlaybackService';
import {
  getConversations,
  getVoiceHistory,
  sendVoiceCheckIn,
  sendVoiceMessage,
  type VoiceChatResponse,
} from '@/services/apiClient';
import {voiceRecordingService} from '@/services/voiceRecordingService';
import type {CompanionMessage, UserRole} from '@/types/appTypes';

type VoiceStatus = 'idle' | 'recording' | 'loading' | 'playing' | 'connected' | 'error';

type CompanionState = {
  messages: CompanionMessage[];
  lastCheckIn: string;
  backendStatus: 'idle' | 'loading' | 'connected' | 'error';
  backendMessage: string;
  conversationId: string | null;
  voiceStatus: VoiceStatus;
  isRecording: boolean;
  isLoading: boolean;
  isPlaying: boolean;
  latestWatchTranscript: string | null;
  latestWatchResponse: string | null;
  latestWatchTimestamp: string | null;
  latestWellnessSummary: {mood: string; energy: string; activityConcern: boolean; summary: string} | null;
  loadFromBackend: (role: UserRole, elderId?: string) => Promise<void>;
  startRecording: () => Promise<void>;
  stopRecording: () => Promise<void>;
  sendVoiceMessage: (role: UserRole) => Promise<void>;
  playResponse: (audioUrl: string) => Promise<void>;
  pauseResponse: () => Promise<void>;
  stopResponse: () => Promise<void>;
  processWatchRecording: (role: UserRole, audio: {uri: string; fileName: string; mimeType: string}) => Promise<VoiceChatResponse | null>;
  applyVoiceInteraction: (event: {
    transcript: string;
    response: string;
    audioUrl: string | null;
    timestamp: string;
    wellnessSummary?: {mood: string; energy: string; activityConcern: boolean; summary: string};
  }) => void;
  setCheckIn: (role: UserRole, text: string) => Promise<void>;
};

export const useCompanionStore = create<CompanionState>((set, get) => ({
  messages: companionMessages,
  lastCheckIn: 'I feel tired today.',
  backendStatus: 'idle',
  backendMessage: 'Using mock conversation',
  conversationId: null,
  voiceStatus: 'idle',
  isRecording: false,
  isLoading: false,
  isPlaying: false,
  latestWatchTranscript: null,
  latestWatchResponse: null,
  latestWatchTimestamp: null,
  latestWellnessSummary: null,
  loadFromBackend: async (role, elderId) => {
    set({backendStatus: 'loading', backendMessage: 'Loading companion history...', isLoading: true});
    try {
      if (role === 'elder') {
        const conversations = await getConversations(role);
        const activeConversation = conversations[0];
        const activeMessages = activeConversation?.messages ?? [];

        if (activeMessages.length > 0) {
          const userMessages = activeMessages.filter((message) => message.role === 'user');
          set({
            backendStatus: 'connected',
            backendMessage: 'Asha memory loaded',
            conversationId: activeConversation.id,
            lastCheckIn: userMessages[userMessages.length - 1]?.content ?? get().lastCheckIn,
            messages: activeMessages.map((message) => ({
              id: message.id,
              type: message.role === 'assistant' ? 'ai' : 'user',
              text: message.content,
              audioUrl: message.audioUrl,
              createdAt: message.createdAt,
            })),
            isLoading: false,
          });
          return;
        }

        if (activeConversation) {
          set({conversationId: activeConversation.id});
        }
      }

      const history = await getVoiceHistory(role, elderId);
      if (history.length === 0) {
        set({backendStatus: 'connected', backendMessage: 'Backend connected. No voice history yet.', isLoading: false});
        return;
      }

      const newest = history[0];
      set({
        backendStatus: 'connected',
        backendMessage: 'Live backend conversation',
        lastCheckIn: newest.transcript,
        messages: history
          .slice(0, 3)
          .reverse()
          .flatMap((item) => [
            {id: `${item.id}-user`, type: 'user' as const, text: item.transcript},
            {id: `${item.id}-ai`, type: 'ai' as const, text: item.aiResponse},
          ]),
        isLoading: false,
      });
    } catch (error) {
      set({
        backendStatus: 'error',
        backendMessage: error instanceof Error ? error.message : 'Backend connection failed',
        isLoading: false,
      });
    }
  },
  startRecording: async () => {
    set({
      voiceStatus: 'recording',
      isRecording: true,
      isLoading: false,
      backendStatus: 'loading',
      backendMessage: 'Listening...',
    });

    try {
      await voiceRecordingService.startRecording();
    } catch (error) {
      set({
        voiceStatus: 'error',
        isRecording: false,
        backendStatus: 'error',
        backendMessage: error instanceof Error ? error.message : 'Could not start recording',
      });
    }
  },
  stopRecording: async () => {
    await voiceRecordingService.stopRecording();
    set({voiceStatus: 'connected', isRecording: false, backendMessage: 'Recording stopped'});
  },
  sendVoiceMessage: async (role) => {
    try {
      const recording = await voiceRecordingService.stopRecording();
      set({
        voiceStatus: 'loading',
        isRecording: false,
        isLoading: true,
        backendStatus: 'loading',
        backendMessage: 'Asha is listening back...',
      });

      const voiceChat = await sendVoiceMessage(role, recording, get().conversationId);
      const userMessage = {
        id: voiceChat.messages[0]?.id ?? `${Date.now()}-user`,
        type: 'user' as const,
        text: voiceChat.transcript,
        createdAt: voiceChat.messages[0]?.createdAt,
      };
      const aiMessage = {
        id: voiceChat.messages[1]?.id ?? `${Date.now()}-ai`,
        type: 'ai' as const,
        text: voiceChat.response,
        audioUrl: voiceChat.audioUrl,
        createdAt: voiceChat.messages[1]?.createdAt,
      };

      set({
        conversationId: voiceChat.conversationId,
        lastCheckIn: voiceChat.transcript,
        messages: [...get().messages, userMessage, aiMessage],
        backendStatus: 'connected',
        backendMessage:
          voiceChat.mode === 'demo'
            ? 'OpenAI key missing. Using demo voice response.'
            : voiceChat.audioUrl
              ? 'Playing Asha in cloned voice...'
              : 'Asha replied',
        voiceStatus: voiceChat.audioUrl ? 'playing' : 'connected',
        isLoading: false,
        isPlaying: Boolean(voiceChat.audioUrl),
        latestWellnessSummary: voiceChat.wellnessSummary ?? null,
      });

      if (voiceChat.audioUrl) {
        await get().playResponse(voiceChat.audioUrl);
        setTimeout(() => {
          if (get().isPlaying) {
            set({voiceStatus: 'connected', isPlaying: false, backendMessage: 'Asha is ready'});
          }
        }, 4000);
      }
    } catch (error) {
      set({
        voiceStatus: 'error',
        isRecording: false,
        isLoading: false,
        isPlaying: false,
        backendStatus: 'error',
        backendMessage: error instanceof Error ? error.message : 'Voice chat failed',
      });
    }
  },
  playResponse: async (audioUrl) => {
    set({voiceStatus: 'playing', isPlaying: true, backendMessage: 'Playing Asha in cloned voice...'});
    try {
      await audioPlaybackService.playAiResponse(audioUrl);
    } catch (error) {
      set({
        voiceStatus: 'error',
        isPlaying: false,
        backendStatus: 'error',
        backendMessage: error instanceof Error ? error.message : 'Could not play Asha response',
      });
    }
  },
  pauseResponse: async () => {
    await audioPlaybackService.pauseResponse();
    set({voiceStatus: 'connected', isPlaying: false, backendMessage: 'Asha paused'});
  },
  stopResponse: async () => {
    await audioPlaybackService.stopResponse();
    set({voiceStatus: 'connected', isPlaying: false, backendMessage: 'Asha stopped'});
  },
  processWatchRecording: async (role, audio) => {
    set({
      voiceStatus: 'loading',
      isLoading: true,
      backendStatus: 'loading',
      backendMessage: 'Processing watch voice check-in...',
    });

    try {
      const voiceChat = await sendVoiceMessage(role, audio, get().conversationId);
      const timestamp = new Date().toISOString();
      get().applyVoiceInteraction({
        transcript: voiceChat.transcript,
        response: voiceChat.response,
        audioUrl: voiceChat.audioUrl,
        timestamp,
        wellnessSummary: voiceChat.wellnessSummary,
      });
      set({
        conversationId: voiceChat.conversationId,
        latestWatchTranscript: voiceChat.transcript,
        latestWatchResponse: voiceChat.response,
        latestWatchTimestamp: timestamp,
        isLoading: false,
        backendStatus: 'connected',
        backendMessage: voiceChat.audioUrl ? 'Watch check-in complete. Playing Asha.' : 'Watch check-in complete.',
        latestWellnessSummary: voiceChat.wellnessSummary ?? null,
      });
      if (voiceChat.audioUrl) {
        await get().playResponse(voiceChat.audioUrl);
      }
      return voiceChat;
    } catch (error) {
      set({
        voiceStatus: 'error',
        isLoading: false,
        backendStatus: 'error',
        backendMessage: error instanceof Error ? error.message : 'Could not process watch recording',
      });
      return null;
    }
  },
  applyVoiceInteraction: (event) => {
    set({
      lastCheckIn: event.transcript,
      latestWellnessSummary: event.wellnessSummary ?? get().latestWellnessSummary,
      messages: [
        ...get().messages,
        {
          id: `${event.timestamp}-watch-user`,
          type: 'user',
          text: event.transcript,
          createdAt: event.timestamp,
        },
        {
          id: `${event.timestamp}-watch-ai`,
          type: 'ai',
          text: event.response,
          audioUrl: event.audioUrl,
          createdAt: event.timestamp,
        },
      ],
      backendStatus: 'connected',
      backendMessage: 'Latest voice interaction received',
    });
  },
  setCheckIn: async (role, text) => {
    const optimisticMessage = {id: String(Date.now()), type: 'user' as const, text};
    set({
      lastCheckIn: text,
      backendStatus: 'loading',
      backendMessage: 'Sending check-in...',
      messages: [...get().messages, optimisticMessage],
    });

    try {
      const saved = await sendVoiceCheckIn(role, text);
      set({
        backendStatus: 'connected',
        backendMessage: 'Saved to backend',
        lastCheckIn: saved.transcript,
        messages: [
          ...get().messages,
          {id: `${saved.id}-ai`, type: 'ai' as const, text: saved.aiResponse},
        ],
      });
    } catch (error) {
      set({
        backendStatus: 'error',
        backendMessage: error instanceof Error ? error.message : 'Backend connection failed',
      });
    }
  },
}));
