import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import {HealthMetricCard} from '@/components/HealthMetricCard';
import {QuickActionCard} from '@/components/QuickActionCard';
import {Screen} from '@/components/Screen';
import {WatchStatusCard} from '@/components/WatchStatusCard';
import {WellnessScoreCard} from '@/components/WellnessScoreCard';
import {useWellnessStore} from '@/store/wellnessStore';

export function ElderHomeScreen() {
  const theme = useTheme();
  const {wellness, metrics, backendStatus, backendMessage} = useWellnessStore();
  return (
    <Screen title="Good Morning" subtitle="Mr. Sharma">
      <Text
        variant="labelLarge"
        style={[styles.backendStatus, {color: backendStatus === 'connected' ? theme.colors.primary : theme.colors.onSurfaceVariant}]}>
        Backend: {backendMessage}
      </Text>
      <WellnessScoreCard score={wellness.score} status={wellness.status} />
      <View>
        <Text variant="titleLarge" style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
          Activity
        </Text>
        <View style={styles.metricGrid}>
          {metrics.slice(0, 3).map((metric) => (
            <HealthMetricCard key={metric.label} metric={metric} />
          ))}
        </View>
      </View>
      <WatchStatusCard battery={wellness.watchBattery} lastSync={wellness.lastSync} />
      <View>
        <Text variant="titleLarge" style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
          Quick Actions
        </Text>
        <View style={styles.actions}>
          <QuickActionCard label="SOS" icon="!" urgent />
          <QuickActionCard label="Call Caregiver" icon="☎" />
          <QuickActionCard label="Voice Check-In" icon="🎤" />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  backendStatus: {fontWeight: '800'},
  sectionTitle: {fontWeight: '800', marginBottom: 10},
  metricGrid: {flexDirection: 'row', flexWrap: 'wrap', gap: 12},
  actions: {flexDirection: 'row', gap: 12},
});
