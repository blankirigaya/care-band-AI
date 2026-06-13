import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Chip, Text, useTheme} from 'react-native-paper';
import {HealthMetricCard} from '@/components/HealthMetricCard';
import {AppCard} from '@/components/AppCard';
import {QuickActionCard} from '@/components/QuickActionCard';
import {Screen} from '@/components/Screen';
import {WellnessScoreCard} from '@/components/WellnessScoreCard';
import {elderProfile} from '@/mock/mockData';
import {useCaregiverElderStore} from '@/store/caregiverElderStore';
import {useWellnessStore} from '@/store/wellnessStore';
import {palette} from '@/theme/palette';

export function CaregiverDashboardScreen() {
  const theme = useTheme();
  const {wellness, metrics, backendStatus, backendMessage, latestVoiceInteraction} = useWellnessStore();
  const {linkedElders, selectedElder, selectElder, message} = useCaregiverElderStore();
  const elderName = selectedElder?.name ?? elderProfile.name;
  const elderAge = selectedElder?.age ?? elderProfile.age;

  return (
    <Screen title="Dashboard" subtitle="Caregiver overview">
      <Text
        variant="labelLarge"
        style={[styles.backendStatus, {color: backendStatus === 'connected' ? palette.teal : theme.colors.onSurfaceVariant}]}>
        Backend: {backendMessage}
      </Text>

      <View>
        <Text variant="titleLarge" style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
          Monitoring
        </Text>
        <Text variant="bodyLarge" style={[styles.helper, {color: theme.colors.onSurfaceVariant}]}>
          {message}
        </Text>
        <View style={styles.elderChips}>
          {linkedElders.map((elder) => (
            <Chip
              key={elder.id}
              selected={elder.id === selectedElder?.id}
              onPress={() => selectElder(elder)}
              style={styles.elderChip}
              textStyle={styles.elderChipText}>
              {elder.name}
            </Chip>
          ))}
        </View>
      </View>

      <View style={[styles.summary, {backgroundColor: theme.colors.surface}]}>
        <Text variant="headlineSmall" style={[styles.name, {color: theme.colors.onSurface}]}>
          {elderName}
        </Text>
        <Text variant="bodyLarge" style={{color: theme.colors.onSurfaceVariant}}>
          Age {elderAge} - Last Sync {wellness.lastSync}
        </Text>
        <View style={styles.safeBadge}>
          <Text variant="labelLarge" style={{color: palette.teal}}>
            Status: Safe
          </Text>
        </View>
      </View>

      <WellnessScoreCard score={wellness.score} status={wellness.status} trend={wellness.trend} />

      {latestVoiceInteraction ? (
        <AppCard>
          <Text variant="titleLarge" style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
            Latest Voice Interaction
          </Text>
          <Text variant="labelLarge" style={{color: theme.colors.onSurfaceVariant}}>
            Transcript
          </Text>
          <Text variant="bodyLarge" style={[styles.voiceText, {color: theme.colors.onSurface}]}>
            "{latestVoiceInteraction.transcript}"
          </Text>
          <Text variant="labelLarge" style={{color: theme.colors.onSurfaceVariant}}>
            AI Response
          </Text>
          <Text variant="bodyLarge" style={[styles.voiceText, {color: theme.colors.onSurface}]}>
            "{latestVoiceInteraction.response}"
          </Text>
          <Text variant="labelLarge" style={{color: palette.teal}}>
            {new Date(latestVoiceInteraction.timestamp).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}
          </Text>
        </AppCard>
      ) : null}

      <View>
        <Text variant="titleLarge" style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
          Health Metrics
        </Text>
        <View style={styles.metricGrid}>
          {metrics.map((metric) => (
            <HealthMetricCard key={metric.label} metric={metric} />
          ))}
        </View>
      </View>

      <View>
        <Text variant="titleLarge" style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
          Quick Actions
        </Text>
        <View style={styles.actions}>
          <QuickActionCard label="Call Elder" icon="Phone" />
          <QuickActionCard label="Message Elder" icon="Msg" />
        </View>
        <View style={styles.actions}>
          <QuickActionCard label="Emergency Contact" icon="!" urgent />
          <QuickActionCard label="View Routine" icon="Check" />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  backendStatus: {fontWeight: '800'},
  helper: {marginTop: -4, marginBottom: 10},
  elderChips: {flexDirection: 'row', flexWrap: 'wrap', gap: 10},
  elderChip: {borderRadius: 999},
  elderChipText: {fontSize: 15, fontWeight: '800'},
  summary: {borderRadius: 28, padding: 20, gap: 8},
  name: {fontWeight: '900'},
  safeBadge: {alignSelf: 'flex-start', backgroundColor: palette.mintSoft, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999},
  sectionTitle: {fontWeight: '800', marginBottom: 10},
  voiceText: {lineHeight: 25, marginBottom: 10},
  metricGrid: {flexDirection: 'row', flexWrap: 'wrap', gap: 12},
  actions: {flexDirection: 'row', gap: 12, marginBottom: 12},
});
