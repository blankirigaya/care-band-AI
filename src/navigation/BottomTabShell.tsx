import React, {useMemo, useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import {caregiverTabs, elderTabs} from '@/constants/navigation';
import {CaregiverAlertsScreen} from '@/features/caregiver/CaregiverAlertsScreen';
import {CaregiverDashboardScreen} from '@/features/caregiver/CaregiverDashboardScreen';
import {CaregiverInsightsScreen} from '@/features/caregiver/CaregiverInsightsScreen';
import {CaregiverProfileScreen} from '@/features/caregiver/CaregiverProfileScreen';
import {CaregiverRoutineScreen} from '@/features/caregiver/CaregiverRoutineScreen';
import {ElderCompanionScreen} from '@/features/elder/ElderCompanionScreen';
import {ElderHomeScreen} from '@/features/elder/ElderHomeScreen';
import {ElderProfileScreen} from '@/features/elder/ElderProfileScreen';
import {ElderRemindersScreen} from '@/features/elder/ElderRemindersScreen';
import {palette} from '@/theme/palette';
import type {CaregiverTab, ElderTab, UserRole} from '@/types/appTypes';

type Props = {
  role: UserRole;
};

export function BottomTabShell({role}: Props) {
  const theme = useTheme();
  const [elderTab, setElderTab] = useState<ElderTab>('home');
  const [caregiverTab, setCaregiverTab] = useState<CaregiverTab>('dashboard');
  const tabs = role === 'elder' ? elderTabs : caregiverTabs;
  const activeTab = role === 'elder' ? elderTab : caregiverTab;

  const screen = useMemo(() => {
    if (role === 'elder') {
      switch (elderTab) {
        case 'companion':
          return <ElderCompanionScreen />;
        case 'reminders':
          return <ElderRemindersScreen />;
        case 'profile':
          return <ElderProfileScreen />;
        case 'home':
        default:
          return <ElderHomeScreen />;
      }
    }

    switch (caregiverTab) {
      case 'routine':
        return <CaregiverRoutineScreen />;
      case 'alerts':
        return <CaregiverAlertsScreen />;
      case 'insights':
        return <CaregiverInsightsScreen />;
      case 'profile':
        return <CaregiverProfileScreen />;
      case 'dashboard':
      default:
        return <CaregiverDashboardScreen />;
    }
  }, [caregiverTab, elderTab, role]);

  return (
    <View style={[styles.root, {backgroundColor: theme.colors.background}]}>
      <View style={styles.scene}>{screen}</View>
      <View style={[styles.tabBar, {backgroundColor: theme.colors.surface, borderColor: theme.colors.outline}]}>
        {tabs.map((tab) => {
          const selected = tab.key === activeTab;
          return (
            <Pressable
              key={tab.key}
              onPress={() => {
                if (role === 'elder') {
                  setElderTab(tab.key as ElderTab);
                } else {
                  setCaregiverTab(tab.key as CaregiverTab);
                }
              }}
              style={[styles.tab, selected && {backgroundColor: theme.colors.surfaceVariant}]}>
              <Text style={[styles.icon, {color: selected ? palette.teal : theme.colors.onSurfaceVariant}]}>
                {tab.icon}
              </Text>
              <Text
                variant="labelSmall"
                numberOfLines={1}
                style={[styles.label, {color: selected ? theme.colors.onSurface : theme.colors.onSurfaceVariant}]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1},
  scene: {flex: 1},
  tabBar: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 16,
    minHeight: 72,
    borderRadius: 28,
    borderWidth: 1,
    flexDirection: 'row',
    padding: 8,
    gap: 5,
    shadowColor: '#10201D',
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: {width: 0, height: 8},
    elevation: 8,
  },
  tab: {
    flex: 1,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    gap: 3,
  },
  icon: {fontSize: 20, fontWeight: '900'},
  label: {fontWeight: '800', textAlign: 'center'},
});
