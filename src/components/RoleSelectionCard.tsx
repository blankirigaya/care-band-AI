import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import type {UserRole} from '@/types/appTypes';
import {AppCard} from './AppCard';

type Props = {
  role: UserRole;
  icon: string;
  title: string;
  description: string;
  onPress: (role: UserRole) => void;
};

export function RoleSelectionCard({role, icon, title, description, onPress}: Props) {
  const theme = useTheme();
  return (
    <Pressable onPress={() => onPress(role)}>
      <AppCard>
        <View style={styles.row}>
          <Text style={styles.icon}>{icon}</Text>
          <View style={styles.text}>
            <Text variant="titleLarge" style={[styles.title, {color: theme.colors.onSurface}]}>
              {title}
            </Text>
            <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
              {description}
            </Text>
          </View>
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {flexDirection: 'row', alignItems: 'center', gap: 16},
  icon: {fontSize: 36},
  text: {flex: 1, gap: 4},
  title: {fontWeight: '800'},
});
