import {create} from 'zustand';
import {alerts} from '@/mock/mockData';

export const useAlertStore = create(() => ({
  alerts,
}));
