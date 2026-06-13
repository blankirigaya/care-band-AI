import React from 'react';
import {Pressable, StyleSheet, ViewStyle} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import {palette} from '@/theme/palette';

type Props = {
  label: string;
  icon: string;
  urgent?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
};

export function QuickActionCard({label, icon, urgent = false, onPress, style}: Props) {
  const theme = useTheme();
  const backgroundColor = urgent ? palette.rose : theme.colors.surfaceVariant;
  const color = urgent ? '#FFFFFF' : theme.colors.onSurface;
  return (
    <Pressable onPress={onPress} style={[styles.action, {backgroundColor}, style]}>
      <Text style={styles.icon}>{icon}</Text>
      <Text variant="titleMedium" style={[styles.label, {color}]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  action: {
    flex: 1,
    minHeight: 104,
    borderRadius: 24,
    padding: 16,
    justifyContent: 'space-between',
  },
  icon: {fontSize: 28},
  label: {fontWeight: '800'},
});
