import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import type {HealthMetric} from '@/types/appTypes';
import {AppCard} from './AppCard';

type Props = {
  metric: HealthMetric;
};

export function HealthMetricCard({metric}: Props) {
  const theme = useTheme();
  return (
    <AppCard style={styles.card}>
      <View style={[styles.dot, {backgroundColor: metric.accent}]} />
      <Text variant="labelLarge" style={{color: theme.colors.onSurfaceVariant}}>
        {metric.label}
      </Text>
      <Text variant="headlineSmall" style={[styles.value, {color: theme.colors.onSurface}]}>
        {metric.value}
      </Text>
      <Text variant="bodySmall" style={{color: theme.colors.onSurfaceVariant}}>
        {metric.detail}
      </Text>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {flex: 1, minWidth: '47%', gap: 4},
  dot: {width: 12, height: 12, borderRadius: 6, marginBottom: 6},
  value: {fontWeight: '800'},
});
