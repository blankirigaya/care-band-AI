import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import type {RoutineItem} from '@/types/appTypes';
import {AppCard} from './AppCard';
import {palette} from '@/theme/palette';

export function RoutineTimelineCard({items}: {items: RoutineItem[]}) {
  const theme = useTheme();
  return (
    <AppCard>
      <Text variant="titleLarge" style={[styles.heading, {color: theme.colors.onSurface}]}>
        Daily Timeline
      </Text>
      <View style={styles.list}>
        {items.map((item, index) => {
          const color = item.completed ? palette.teal : palette.amber;
          return (
            <View key={item.title} style={styles.item}>
              <View style={styles.timeline}>
                <View style={[styles.node, {backgroundColor: color}]} />
                {index < items.length - 1 ? <View style={[styles.line, {backgroundColor: theme.colors.outline}]} /> : null}
              </View>
              <View style={styles.body}>
                <Text variant="titleMedium" style={[styles.title, {color: theme.colors.onSurface}]}>
                  {item.completed ? '✓ ' : '⚠ '}
                  {item.title}
                </Text>
                <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
                  {item.status}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  heading: {fontWeight: '800', marginBottom: 12},
  list: {gap: 2},
  item: {flexDirection: 'row', gap: 12, minHeight: 58},
  timeline: {alignItems: 'center'},
  node: {width: 16, height: 16, borderRadius: 8},
  line: {width: 2, flex: 1, marginTop: 4},
  body: {flex: 1, paddingBottom: 12},
  title: {fontWeight: '800'},
});
