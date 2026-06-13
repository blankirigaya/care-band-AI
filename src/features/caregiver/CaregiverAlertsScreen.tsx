import React from 'react';
import {AlertCard} from '@/components/AlertCard';
import {Screen} from '@/components/Screen';
import {useAlertStore} from '@/store/alertStore';

export function CaregiverAlertsScreen() {
  const {alerts} = useAlertStore();
  return (
    <Screen title="Alerts" subtitle="Priority events">
      {alerts.map((alert) => (
        <AlertCard key={`${alert.title}-${alert.timestamp}`} alert={alert} />
      ))}
    </Screen>
  );
}
