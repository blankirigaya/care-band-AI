import type {UserRole} from '@/types/appTypes';

const API_BASE_URL = 'http://10.40.120.145:3000';

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  age?: number;
  role: UserRole;
};

type AuthResponse = {
  user: AuthUser;
  accessToken: string;
};

export type BackendHealthRecord = {
  id: string;
  userId: string;
  heartRate: number;
  steps: number;
  sleepHours: number;
  batteryLevel: number;
  timestamp: string;
};

export type BackendVoiceConversation = {
  id: string;
  userId: string;
  transcript: string;
  aiResponse: string;
  timestamp: string;
};

export type ConversationMessageDto = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  audioUrl?: string | null;
  createdAt: string;
};

export type WellnessInsightDto = {
  id?: string;
  mood: string;
  energy: string;
  activityConcern: boolean;
  summary: string;
  createdAt?: string;
};

export type BackendVoiceSession = {
  id: string;
  userId: string;
  conversationId: string;
  transcript: string;
  aiResponse: string;
  audioUrl: string | null;
  createdAt: string;
};

export type ConversationDto = {
  id: string;
  title?: string | null;
  createdAt: string;
  updatedAt: string;
  messages: ConversationMessageDto[];
};

export type VoiceChatResponse = {
  conversationId: string;
  transcript: string;
  response: string;
  aiResponse: string;
  audioUrl: string | null;
  mode?: 'live' | 'demo';
  voiceEngine?: 'coqui-xtts' | string;
  wellnessSummary?: WellnessInsightDto;
  messages: ConversationMessageDto[];
};

export type BackendDashboard = {
  latestHealth: BackendHealthRecord | null;
  latestVoiceInteraction: BackendVoiceConversation | null;
  latestVoiceSession?: BackendVoiceSession | null;
  latestWellnessInsight?: WellnessInsightDto | null;
  notifications?: Array<{id: string; title: string; message: string; read: boolean; createdAt: string}>;
  recentAlerts: Array<{id: string; message: string; timestamp: string}>;
  wellnessSummary: {
    score: number | null;
    status: string;
    insights: string[];
  };
};

type DemoSession = {
  elder: AuthResponse;
  currentUser: AuthResponse;
};

const demoUsers = {
  elder: {
    name: 'Mr. Sharma',
    email: 'elder@example.com',
    password: 'password123',
    age: 72,
    role: 'elder' as const,
  },
  elderTwo: {
    name: 'Mrs. Iyer',
    email: 'elder-two@example.com',
    password: 'password123',
    age: 69,
    role: 'elder' as const,
  },
  caregiver: {
    name: 'Rahul Sharma',
    email: 'caregiver@example.com',
    password: 'password123',
    age: 38,
    role: 'caregiver' as const,
  },
};

const sessions: Partial<Record<UserRole, DemoSession>> = {};
const seededElderIds = new Set<string>();

async function request<T>(path: string, options: RequestInit & {token?: string} = {}): Promise<T> {
  const {token, headers, ...rest} = options;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? {Authorization: `Bearer ${token}`} : {}),
      ...headers,
    },
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(data?.message ?? `Backend request failed: ${response.status}`);
  }

  return data as T;
}

type DemoUser = (typeof demoUsers)[keyof typeof demoUsers];

async function loginOrRegister(user: DemoUser): Promise<AuthResponse> {
  try {
    return await request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({email: user.email, password: user.password}),
    });
  } catch {
    return request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(user),
    });
  }
}

async function seedDemoData(elder: AuthResponse) {
  if (seededElderIds.has(elder.user.id)) return;
  seededElderIds.add(elder.user.id);

  const isSecondElder = elder.user.email === demoUsers.elderTwo.email;

  await request<BackendHealthRecord>('/health', {
    method: 'POST',
    token: elder.accessToken,
    body: JSON.stringify({
      userId: elder.user.id,
      heartRate: isSecondElder ? 84 : 78,
      steps: isSecondElder ? 3860 : 5420,
      sleepHours: isSecondElder ? 6.8 : 7.3,
      batteryLevel: isSecondElder ? 71 : 82,
      timestamp: new Date().toISOString(),
    }),
  });

  await request<BackendVoiceConversation>('/voice', {
    method: 'POST',
    token: elder.accessToken,
    body: JSON.stringify({
      userId: elder.user.id,
      transcript: isSecondElder ? 'I slept a little late last night.' : 'I feel tired today.',
      timestamp: new Date().toISOString(),
    }),
  });
}

async function ensureCaregiverLinks(caregiver: AuthResponse) {
  const elderOne = await loginOrRegister(demoUsers.elder);
  const elderTwo = await loginOrRegister(demoUsers.elderTwo);

  await Promise.all([seedDemoData(elderOne), seedDemoData(elderTwo)]);

  await Promise.all([
    linkElderAccount(caregiver, elderOne.user.id, demoUsers.elder.password),
    linkElderAccount(caregiver, elderTwo.user.id, demoUsers.elderTwo.password),
  ]);

  return elderOne;
}

export async function getDemoSession(role: UserRole): Promise<DemoSession> {
  if (sessions[role]) {
    return sessions[role]!;
  }

  const elder = await loginOrRegister(demoUsers.elder);
  const currentUser = role === 'elder' ? elder : await loginOrRegister(demoUsers.caregiver);
  const defaultElder = role === 'caregiver' ? await ensureCaregiverLinks(currentUser) : elder;
  await seedDemoData(defaultElder);

  sessions[role] = {elder: defaultElder, currentUser};
  return sessions[role]!;
}

export async function getDashboard(role: UserRole, elderId?: string): Promise<BackendDashboard> {
  const session = await getDemoSession(role);
  return request<BackendDashboard>(`/dashboard/${elderId ?? session.elder.user.id}`, {
    method: 'GET',
    token: session.currentUser.accessToken,
  });
}

export async function sendVoiceCheckIn(role: UserRole, transcript: string): Promise<BackendVoiceConversation> {
  const session = await getDemoSession(role);
  return request<BackendVoiceConversation>('/voice', {
    method: 'POST',
    token: session.elder.accessToken,
    body: JSON.stringify({
      userId: session.elder.user.id,
      transcript,
      timestamp: new Date().toISOString(),
    }),
  });
}

export async function getVoiceHistory(role: UserRole, elderId?: string): Promise<BackendVoiceConversation[]> {
  const session = await getDemoSession(role);
  return request<BackendVoiceConversation[]>(`/voice/history/${elderId ?? session.elder.user.id}`, {
    method: 'GET',
    token: session.currentUser.accessToken,
  });
}

export async function getConversations(role: UserRole): Promise<ConversationDto[]> {
  const session = await getDemoSession(role);
  return request<ConversationDto[]>('/conversations', {
    method: 'GET',
    token: session.elder.accessToken,
  });
}

export async function sendVoiceAudio(
  role: UserRole,
  audio: {uri: string; fileName: string; mimeType: string},
  conversationId?: string | null,
): Promise<VoiceChatResponse> {
  const session = await getDemoSession(role);
  const formData = new FormData();

  formData.append('audio', {
    uri: audio.uri,
    name: audio.fileName,
    type: audio.mimeType,
  } as any);

  if (conversationId) {
    formData.append('conversationId', conversationId);
  }

  const response = await fetch(`${API_BASE_URL}/voice/chat`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${session.elder.accessToken}`,
    },
    body: formData,
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(data?.message ?? `Voice chat failed: ${response.status}`);
  }

  return data as VoiceChatResponse;
}

export const sendVoiceMessage = sendVoiceAudio;

export {API_BASE_URL};

export async function getCurrentUser(role: UserRole): Promise<AuthUser> {
  const session = await getDemoSession(role);
  return session.currentUser.user;
}

export async function getLinkedElders(): Promise<AuthUser[]> {
  const session = await getDemoSession('caregiver');
  return request<AuthUser[]>(`/caregivers/${session.currentUser.user.id}/elders`, {
    method: 'GET',
    token: session.currentUser.accessToken,
  });
}

async function linkElderAccount(caregiver: AuthResponse, elderId: string, elderPassword: string): Promise<AuthUser> {
  return request<AuthUser>('/caregivers/link-elder', {
    method: 'POST',
    token: caregiver.accessToken,
    body: JSON.stringify({
      caregiverId: caregiver.user.id,
      elderId,
      elderPassword,
    }),
  });
}

export async function linkElderByCredentials(elderId: string, elderPassword: string): Promise<AuthUser> {
  const session = await getDemoSession('caregiver');
  return linkElderAccount(session.currentUser, elderId, elderPassword);
}
