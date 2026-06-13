import {create} from 'zustand';
import {healthMetrics, reminders, routine, weeklyActivity, wellness} from '@/mock/mockData';
import {getDashboard} from '@/services/apiClient';
import {palette} from '@/theme/palette';
import type {HealthMetric, UserRole} from '@/types/appTypes';
import type {VoiceInteractionCreatedEvent} from '@/services/realtimeService';

type WellnessState = {
  wellness: typeof wellness;
  metrics: HealthMetric[];
  reminders: typeof reminders;
  routine: typeof routine;
  weeklyActivity: typeof weeklyActivity;
  backendStatus: 'idle' | 'loading' | 'connected' | 'error';
  backendMessage: string;
  latestVoiceInteraction: {
    transcript: string;
    response: string;
    timestamp: string;
    wellnessSummary?: VoiceInteractionCreatedEvent['wellnessSummary'];
  } | null;
  refreshFromBackend: (role: UserRole, elderId?: string) => Promise<void>;
  applyVoiceInteraction: (event: VoiceInteractionCreatedEvent) => void;
};

export const useWellnessStore = create<WellnessState>((set) => ({
  wellness,
  metrics: healthMetrics,
  reminders,
  routine,
  weeklyActivity,
  backendStatus: 'idle',
  backendMessage: 'Using mock data',
  latestVoiceInteraction: null,
  refreshFromBackend: async (role, elderId) => {
    set({backendStatus: 'loading', backendMessage: 'Connecting to backend...'});
    try {
      const dashboard = await getDashboard(role, elderId);
      const latestHealth = dashboard.latestHealth;
      const score = dashboard.wellnessSummary.score ?? wellness.score;

      if (!latestHealth) {
        set({
          backendStatus: 'connected',
          backendMessage: 'Backend connected. No health records yet.',
        });
        return;
      }

      set({
        backendStatus: 'connected',
        backendMessage: 'Live backend data',
        latestVoiceInteraction:
          dashboard.latestVoiceSession
            ? {
                transcript: dashboard.latestVoiceSession.transcript,
                response: dashboard.latestVoiceSession.aiResponse,
                timestamp: dashboard.latestVoiceSession.createdAt,
                wellnessSummary: dashboard.latestWellnessInsight ?? undefined,
              }
            : null,
        wellness: {
          ...wellness,
          score,
          status: dashboard.wellnessSummary.status,
          lastSync: 'Just now',
          watchBattery: `${latestHealth.batteryLevel}%`,
        },
        metrics: [
          {label: 'Heart Rate', value: `${latestHealth.heartRate} BPM`, detail: 'From backend', accent: palette.rose},
          {label: 'Steps', value: latestHealth.steps.toLocaleString(), detail: 'From backend', accent: palette.blue},
          {label: 'Sleep', value: `${latestHealth.sleepHours.toFixed(1)}h`, detail: 'From backend', accent: palette.violet},
          {label: 'Mood', value: 'Good', detail: 'Companion', accent: palette.amber},
        ],
      });
    } catch (error) {
      set({
        backendStatus: 'error',
        backendMessage: error instanceof Error ? error.message : 'Backend connection failed',
      });
    }
  },
  applyVoiceInteraction: (event) => {
    set({
      latestVoiceInteraction: {
        transcript: event.transcript,
        response: event.response,
        timestamp: event.timestamp,
        wellnessSummary: event.wellnessSummary,
      },
      backendStatus: 'connected',
      backendMessage: 'Live voice check-in received',
    });
  },
}));
