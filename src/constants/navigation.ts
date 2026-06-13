import type {CaregiverTab, ElderTab} from '@/types/appTypes';

export const elderTabs: Array<{key: ElderTab; label: string; icon: string}> = [
  {key: 'home', label: 'Home', icon: '⌂'},
  {key: 'companion', label: 'Companion', icon: '✦'},
  {key: 'reminders', label: 'Reminders', icon: '◷'},
  {key: 'profile', label: 'Profile', icon: '☻'},
];

export const caregiverTabs: Array<{key: CaregiverTab; label: string; icon: string}> = [
  {key: 'dashboard', label: 'Dashboard', icon: '⌂'},
  {key: 'routine', label: 'Routine', icon: '✓'},
  {key: 'alerts', label: 'Alerts', icon: '!'},
  {key: 'insights', label: 'Insights', icon: '✦'},
  {key: 'profile', label: 'Profile', icon: '☻'},
];
