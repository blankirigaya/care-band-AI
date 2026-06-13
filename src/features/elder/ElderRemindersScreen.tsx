import React from 'react';
import {ReminderCard} from '@/components/ReminderCard';
import {Screen} from '@/components/Screen';
import {useWellnessStore} from '@/store/wellnessStore';

export function ElderRemindersScreen() {
  const {reminders} = useWellnessStore();
  return (
    <Screen title="Reminders" subtitle="Today">
      {reminders.map((reminder) => (
        <ReminderCard key={reminder.title} reminder={reminder} />
      ))}
    </Screen>
  );
}
