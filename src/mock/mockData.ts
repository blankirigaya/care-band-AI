import {palette} from '@/theme/palette';
import type {AlertItem, CompanionMessage, HealthMetric, Reminder, RoutineItem} from '@/types/appTypes';

export const elderProfile = {
  name: 'Mr. Sharma',
  age: 72,
  emergencyContact: 'Rahul Sharma',
  watch: 'Pixel Watch connected',
};

export const wellness = {
  score: 8.2,
  status: 'Good',
  trend: 'Improving',
  lastSync: '2 min ago',
  watchBattery: '82%',
};

export const healthMetrics: HealthMetric[] = [
  {label: 'Heart Rate', value: '78 BPM', detail: 'Steady', accent: palette.rose},
  {label: 'Steps', value: '5,420', detail: 'Today', accent: palette.blue},
  {label: 'Sleep', value: '7h 20m', detail: 'Restful', accent: palette.violet},
  {label: 'Mood', value: 'Good', detail: 'Positive', accent: palette.amber},
];

export const reminders: Reminder[] = [
  {title: 'Morning Medication', status: 'Taken', time: '8:00 AM', icon: '💊'},
  {title: 'Afternoon Medication', status: 'Pending', time: '1:00 PM', icon: '💊'},
  {title: 'Evening Walk', status: 'Pending', time: '6:30 PM', icon: '🚶'},
  {title: 'Water Intake', status: 'Pending', time: 'Every 2h', icon: '💧'},
];

export const routine: RoutineItem[] = [
  {title: 'Morning Walk', status: 'Completed', completed: true, icon: '🚶'},
  {title: 'Breakfast', status: 'Completed', completed: true, icon: '🍽'},
  {title: 'Medication', status: 'Completed', completed: true, icon: '💊'},
  {title: 'Evening Walk', status: 'Pending', completed: false, icon: '⚠'},
];

export const alerts: AlertItem[] = [
  {title: 'Missed Walk', severity: 'medium', timestamp: 'Today, 6:20 PM', status: 'Open', detail: 'Evening walk not completed'},
  {title: 'Low Activity', severity: 'low', timestamp: 'Today, 4:10 PM', status: 'Monitoring', detail: 'Steps below daily average'},
  {title: 'Missed Medication', severity: 'high', timestamp: 'Yesterday, 1:15 PM', status: 'Resolved', detail: 'Afternoon dose confirmed late'},
  {title: 'SOS Alert', severity: 'critical', timestamp: 'Last week', status: 'Closed', detail: 'Emergency contact was notified'},
];

export const companionMessages: CompanionMessage[] = [
  {id: '1', type: 'ai', text: 'Did you enjoy your walk today?'},
  {id: '2', type: 'user', text: 'Yes.'},
  {id: '3', type: 'ai', text: "That's wonderful."},
];

export const weeklyActivity = [
  {value: 4200, label: 'Mon'},
  {value: 5100, label: 'Tue'},
  {value: 4700, label: 'Wed'},
  {value: 5900, label: 'Thu'},
  {value: 5420, label: 'Fri'},
  {value: 6200, label: 'Sat'},
  {value: 5600, label: 'Sun'},
];
