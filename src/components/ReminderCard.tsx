import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import type {Reminder} from '@/types/appTypes';
import {AppCard} from './AppCard';
import {palette} from '@/theme/palette';

export function ReminderCard({reminder}: {reminder: Reminder}) {
  const theme = useTheme();
  const taken = reminder.status === 'Taken';
  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.icon}>{reminder.icon}</Text>
        <View style={styles.body}>
          <Text variant="titleMedium" style={[styles.title, {color: theme.colors.onSurface}]}>
            {reminder.title}
          </Text>
          <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
            {reminder.time}
          </Text>
        </View>
        <View style={[styles.status, {backgroundColor: taken ? palette.mintSoft : palette.amberSoft}]}>
          <Text variant="labelMedium" style={{color: taken ? palette.teal : '#8A5C00'}}>
            {reminder.status}
          </Text>
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {padding: 16},
  row: {flexDirection: 'row', alignItems: 'center', gap: 12},
  icon: {fontSize: 26},
  body: {flex: 1},
  title: {fontWeight: '800'},
  status: {borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7},
});
