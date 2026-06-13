import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import {AppCard} from '@/components/AppCard';
import {Screen} from '@/components/Screen';
import {useCompanionStore} from '@/store/companionStore';
import {useWellnessStore} from '@/store/wellnessStore';
import {palette} from '@/theme/palette';

export function CaregiverInsightsScreen() {
  const theme = useTheme();
  const {lastCheckIn, backendStatus, backendMessage, messages, latestWellnessSummary} = useCompanionStore();
  const latestVoiceInteraction = useWellnessStore((state) => state.latestVoiceInteraction);
  const wellnessSummary = latestVoiceInteraction?.wellnessSummary ?? latestWellnessSummary;
  return (
    <Screen title="Companion Insights" subtitle="Latest check-in">
      <Text
        variant="labelLarge"
        style={[styles.backendStatus, {color: backendStatus === 'connected' ? palette.teal : theme.colors.onSurfaceVariant}]}>
        Backend: {backendMessage}
      </Text>
      <AppCard>
        <Text variant="titleLarge" style={[styles.title, {color: theme.colors.onSurface}]}>
          Latest Check-In
        </Text>
        <Text variant="bodyLarge" style={[styles.quote, {color: theme.colors.onSurface}]}>
          "{lastCheckIn}"
        </Text>
      </AppCard>
      <AppCard>
        <Text variant="titleLarge" style={[styles.title, {color: theme.colors.onSurface}]}>
          Wellness Summary
        </Text>
        <Text variant="bodyLarge" style={{color: theme.colors.onSurfaceVariant, lineHeight: 25}}>
          {wellnessSummary?.summary ?? 'No new wellness summary yet.'}
        </Text>
        <Trend label="Mood" value={wellnessSummary?.mood ?? 'Neutral'} />
        <Trend label="Energy" value={wellnessSummary?.energy ?? 'Normal'} />
        <Trend label="Activity Concern" value={wellnessSummary?.activityConcern ? 'Yes' : 'No'} />
      </AppCard>
      <AppCard>
        <Text variant="titleLarge" style={[styles.title, {color: theme.colors.onSurface}]}>
          Voice Trends
        </Text>
        <Trend label="Communication" value="Stable" />
        <Trend label="Recent Concerns" value={wellnessSummary?.energy === 'low' || wellnessSummary?.mood === 'negative' ? 'Review' : 'None'} />
        <Trend label="History Items" value={String(messages.length)} />
      </AppCard>
      <AppCard>
        <Text variant="titleLarge" style={[styles.title, {color: theme.colors.onSurface}]}>
          Conversation History
        </Text>
        {messages.slice(-6).map((message) => (
          <Text key={message.id} variant="bodyLarge" style={[styles.historyLine, {color: theme.colors.onSurfaceVariant}]}>
            {message.type === 'ai' ? 'Asha' : 'Elder'}: {message.text}
          </Text>
        ))}
      </AppCard>
    </Screen>
  );
}

function Trend({label, value}: {label: string; value: string}) {
  return (
    <View style={styles.trend}>
      <Text variant="bodyLarge" style={{color: palette.slate}}>
        {label}
      </Text>
      <Text variant="titleMedium" style={{color: palette.teal, fontWeight: '900'}}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  backendStatus: {fontWeight: '800'},
  title: {fontWeight: '800', marginBottom: 12},
  quote: {fontStyle: 'italic', lineHeight: 28},
  historyLine: {lineHeight: 24, marginBottom: 8},
  trend: {flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9},
});
