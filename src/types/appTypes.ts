export type UserRole = 'elder' | 'caregiver';

export type ThemeMode = 'light' | 'dark';

export type ElderTab = 'home' | 'companion' | 'reminders' | 'profile';

export type CaregiverTab = 'dashboard' | 'routine' | 'alerts' | 'insights' | 'profile';

export type Severity = 'low' | 'medium' | 'high' | 'critical';

export type HealthMetric = {
  label: string;
  value: string;
  detail: string;
  accent: string;
};

export type Reminder = {
  title: string;
  status: 'Taken' | 'Pending';
  time: string;
  icon: string;
};

export type AlertItem = {
  title: string;
  severity: Severity;
  timestamp: string;
  status: string;
  detail: string;
};

export type RoutineItem = {
  title: string;
  status: string;
  completed: boolean;
  icon: string;
};

export type CompanionMessageType = 'ai' | 'user';

export type CompanionMessage = {
  id: string;
  type: CompanionMessageType;
  text: string;
  audioUrl?: string | null;
  createdAt?: string;
};
