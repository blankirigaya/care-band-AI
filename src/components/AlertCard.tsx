import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import type {AlertItem, Severity} from '@/types/appTypes';
import {AppCard} from './AppCard';
import {palette} from '@/theme/palette';

const severityColor: Record<Severity, string> = {
  low: palette.blue,
  medium: palette.amber,
  high: palette.rose,
  critical: '#D92D20',
};

export function AlertCard({alert}: {alert: AlertItem}) {
  const theme = useTheme();
  const color = severityColor[alert.severity];
  return (
    <AppCard>
      <View style={styles.row}>
        <View style={[styles.marker, {backgroundColor: color}]} />
        <View style={styles.body}>
          <Text variant="titleMedium" style={[styles.title, {color: theme.colors.onSurface}]}>
            {alert.title}
          </Text>
          <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
            {alert.detail}
          </Text>
          <Text variant="bodySmall" style={{color: theme.colors.onSurfaceVariant, marginTop: 8}}>
            {alert.timestamp} • {alert.status}
          </Text>
        </View>
        <Text variant="labelMedium" style={{color, textTransform: 'uppercase'}}>
          {alert.severity}
        </Text>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  row: {flexDirection: 'row', gap: 12},
  marker: {width: 5, borderRadius: 999},
  body: {flex: 1, gap: 3},
  title: {fontWeight: '800'},
});
