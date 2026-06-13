import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {Button, Switch, Text, useTheme} from 'react-native-paper';
import {AppCard} from '@/components/AppCard';
import {Screen} from '@/components/Screen';
import {elderProfile} from '@/mock/mockData';
import {getCurrentUser, type AuthUser} from '@/services/apiClient';
import {useRoleStore} from '@/store/roleStore';

export function ElderProfileScreen() {
  const theme = useTheme();
  const {themeMode, toggleTheme, clearRole} = useRoleStore();
  const [account, setAccount] = useState<AuthUser | null>(null);

  useEffect(() => {
    void getCurrentUser('elder').then(setAccount).catch(() => setAccount(null));
  }, []);

  return (
    <Screen title="Profile" subtitle={elderProfile.name}>
      <AppCard>
        <Info label="Name" value={elderProfile.name} />
        <Info label="Age" value={`${elderProfile.age}`} />
        <Info label="Elder Account ID" value={account?.id ?? 'Loading...'} />
        <Info label="Caregiver Link Password" value="Use elder login password" />
        <Info label="Emergency Contact" value={elderProfile.emergencyContact} />
        <Info label="Connected Watch" value={elderProfile.watch} />
      </AppCard>
      <AppCard>
        <View style={styles.setting}>
          <View>
            <Text variant="titleMedium" style={{color: theme.colors.onSurface, fontWeight: '800'}}>
              Dark Mode
            </Text>
            <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
              Switch app appearance
            </Text>
          </View>
          <Switch value={themeMode === 'dark'} onValueChange={toggleTheme} />
        </View>
      </AppCard>
      <Button mode="outlined" onPress={clearRole}>
        Change Role
      </Button>
    </Screen>
  );
}

function Info({label, value}: {label: string; value: string}) {
  const theme = useTheme();
  return (
    <View style={styles.info}>
      <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
        {label}
      </Text>
      <Text variant="titleMedium" style={{color: theme.colors.onSurface, fontWeight: '800'}}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  info: {paddingVertical: 10, gap: 2},
  setting: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16},
});
