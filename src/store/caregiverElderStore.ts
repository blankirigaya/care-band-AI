import {create} from 'zustand';
import {getLinkedElders, linkElderByCredentials, type AuthUser} from '@/services/apiClient';

type CaregiverElderState = {
  linkedElders: AuthUser[];
  selectedElder: AuthUser | null;
  status: 'idle' | 'loading' | 'connected' | 'error';
  message: string;
  loadLinkedElders: () => Promise<void>;
  linkElder: (elderId: string, elderPassword: string) => Promise<void>;
  selectElder: (elder: AuthUser) => void;
};

export const useCaregiverElderStore = create<CaregiverElderState>((set, get) => ({
  linkedElders: [],
  selectedElder: null,
  status: 'idle',
  message: 'No elder selected',
  loadLinkedElders: async () => {
    set({status: 'loading', message: 'Loading linked elders...'});
    try {
      const linkedElders = await getLinkedElders();
      const current = get().selectedElder;
      const selectedElder =
        linkedElders.find((elder) => elder.id === current?.id) ?? linkedElders[0] ?? null;
      set({
        linkedElders,
        selectedElder,
        status: 'connected',
        message: selectedElder ? `Monitoring ${selectedElder.name}` : 'No linked elders yet',
      });
    } catch (error) {
      set({
        status: 'error',
        message: error instanceof Error ? error.message : 'Could not load linked elders',
      });
    }
  },
  linkElder: async (elderId, elderPassword) => {
    set({status: 'loading', message: 'Linking elder...'});
    try {
      const elder = await linkElderByCredentials(elderId.trim(), elderPassword);
      const linkedElders = await getLinkedElders();
      set({
        linkedElders,
        selectedElder: elder,
        status: 'connected',
        message: `${elder.name} linked`,
      });
    } catch (error) {
      set({
        status: 'error',
        message: error instanceof Error ? error.message : 'Could not link elder',
      });
    }
  },
  selectElder: (elder) =>
    set({
      selectedElder: elder,
      status: 'connected',
      message: `Monitoring ${elder.name}`,
    }),
}));
