import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import {AppCard} from './AppCard';
import {palette} from '@/theme/palette';

type Props = {
  score: number;
  status: string;
  trend?: string;
};

export function WellnessScoreCard({score, status, trend}: Props) {
  const theme = useTheme();
  return (
    <AppCard>
      <View style={styles.row}>
        <View>
          <Text variant="titleMedium" style={{color: theme.colors.onSurfaceVariant}}>
            Wellness Score
          </Text>
          <Text variant="displaySmall" style={[styles.score, {color: theme.colors.onSurface}]}>
            {score.toFixed(1)} <Text variant="headlineSmall">/ 10</Text>
          </Text>
        </View>
        <View style={[styles.badge, {backgroundColor: palette.mintSoft}]}>
          <Text variant="labelLarge" style={{color: palette.teal}}>
            {status}
          </Text>
        </View>
      </View>
      {trend ? (
        <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant, marginTop: 8}}>
          Trend: {trend}
        </Text>
      ) : null}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  row: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12},
  score: {fontWeight: '900', marginTop: 8},
  badge: {borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8},
});
