import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import {LogoMark} from '@/components/LogoMark';
import {RoleSelectionCard} from '@/components/RoleSelectionCard';
import type {UserRole} from '@/types/appTypes';

type Props = {
  onSelectRole: (role: UserRole) => void;
};

export function RoleSelectionScreen({onSelectRole}: Props) {
  const theme = useTheme();
  return (
    <View style={[styles.root, {backgroundColor: theme.colors.background}]}>
      <View style={styles.hero}>
        <LogoMark size={76} />
        <Text variant="headlineLarge" style={[styles.title, {color: theme.colors.onSurface}]}>
          Who are you?
        </Text>
        <Text variant="bodyLarge" style={[styles.subtitle, {color: theme.colors.onSurfaceVariant}]}>
          Choose how you want to use Swasthya Setu today.
        </Text>
      </View>
      <View style={styles.cards}>
        <RoleSelectionCard
          role="elder"
          icon="👴"
          title="Elder"
          description="Simple wellness, reminders, companion, and help actions."
          onPress={onSelectRole}
        />
        <RoleSelectionCard
          role="caregiver"
          icon="👨‍👩‍👧"
          title="Caregiver"
          description="Monitor wellness, routines, alerts, and companion insights."
          onPress={onSelectRole}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, paddingHorizontal: 20, paddingTop: 64, paddingBottom: 28},
  hero: {alignItems: 'center', gap: 10},
  title: {fontWeight: '900', marginTop: 8},
  subtitle: {textAlign: 'center', paddingHorizontal: 18},
  cards: {gap: 16, marginTop: 34},
});
