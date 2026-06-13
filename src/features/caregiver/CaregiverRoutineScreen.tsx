import React from 'react';
import {StyleSheet, View} from 'react-native';
import {LineChart} from 'react-native-gifted-charts';
import {Text, useTheme} from 'react-native-paper';
import {AppCard} from '@/components/AppCard';
import {RoutineTimelineCard} from '@/components/RoutineTimelineCard';
import {Screen} from '@/components/Screen';
import {useWellnessStore} from '@/store/wellnessStore';
import {palette} from '@/theme/palette';

export function CaregiverRoutineScreen() {
  const theme = useTheme();
  const {routine, weeklyActivity} = useWellnessStore();
  return (
    <Screen title="Routine" subtitle="Daily timeline">
      <RoutineTimelineCard items={routine} />
      <AppCard>
        <Text variant="titleLarge" style={[styles.title, {color: theme.colors.onSurface}]}>
          Weekly Activity
        </Text>
        <LineChart
          data={weeklyActivity}
          height={180}
          curved
          thickness={4}
          color={palette.teal}
          startFillColor={palette.mint}
          endFillColor={palette.mintSoft}
          areaChart
          hideDataPoints={false}
          yAxisColor="transparent"
          xAxisColor={theme.colors.outline}
          rulesColor={theme.colors.outline}
          yAxisTextStyle={{color: theme.colors.onSurfaceVariant}}
          xAxisLabelTextStyle={{color: theme.colors.onSurfaceVariant}}
        />
      </AppCard>
      <AppCard>
        <Text variant="titleLarge" style={[styles.title, {color: theme.colors.onSurface}]}>
          Routine Insights
        </Text>
        <Insight label="Activity" value="Normal" />
        <Insight label="Medication" value="Taken" />
        <Insight label="Sleep" value="Stable" />
      </AppCard>
    </Screen>
  );
}

function Insight({label, value}: {label: string; value: string}) {
  const theme = useTheme();
  return (
    <View style={styles.insight}>
      <Text variant="bodyLarge" style={{color: theme.colors.onSurfaceVariant}}>
        {label}
      </Text>
      <Text variant="titleMedium" style={{color: theme.colors.onSurface, fontWeight: '800'}}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {fontWeight: '800', marginBottom: 12},
  insight: {flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9},
});
