import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {Button, Switch, Text, TextInput, useTheme} from 'react-native-paper';
import {AppCard} from '@/components/AppCard';
import {Screen} from '@/components/Screen';
import {useCaregiverElderStore} from '@/store/caregiverElderStore';
import {useRoleStore} from '@/store/roleStore';

export function CaregiverProfileScreen() {
  const theme = useTheme();
  const {themeMode, toggleTheme, clearRole} = useRoleStore();
  const {linkedElders, selectedElder, status, message, linkElder, selectElder} = useCaregiverElderStore();
  const [elderId, setElderId] = useState('');
  const [elderPassword, setElderPassword] = useState('');

  const handleLink = () => {
    void linkElder(elderId, elderPassword);
    setElderPassword('');
  };

  return (
    <Screen title="Profile" subtitle="Caregiver settings">
      <AppCard>
        <ProfileRow label="Notification Settings" value="Enabled" />
        <ProfileRow label="Connected Elders" value={`${linkedElders.length}`} />
        <ProfileRow label="Selected Elder" value={selectedElder?.name ?? 'None'} />
        <ProfileRow label="Emergency Contacts" value="3 contacts" />
        <ProfileRow label="Preferences" value="Daily summary" />
      </AppCard>

      <AppCard>
        <Text variant="titleLarge" style={[styles.title, {color: theme.colors.onSurface}]}>
          Link Elder Account
        </Text>
        <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant, lineHeight: 22}}>
          Enter the elder account ID and elder login password to monitor them.
        </Text>
        <TextInput
          mode="outlined"
          label="Elder ID"
          value={elderId}
          onChangeText={setElderId}
          autoCapitalize="none"
          style={styles.input}
        />
        <TextInput
          mode="outlined"
          label="Elder Password"
          value={elderPassword}
          onChangeText={setElderPassword}
          secureTextEntry
          style={styles.input}
        />
        <Button mode="contained" onPress={handleLink} disabled={!elderId || !elderPassword || status === 'loading'}>
          Link Elder
        </Button>
        <Text variant="labelLarge" style={{color: status === 'error' ? theme.colors.error : theme.colors.primary}}>
          {message}
        </Text>
      </AppCard>

      <AppCard>
        <Text variant="titleLarge" style={[styles.title, {color: theme.colors.onSurface}]}>
          Linked Elders
        </Text>
        {linkedElders.map((elder) => (
          <View key={elder.id} style={styles.elderRow}>
            <View style={styles.elderInfo}>
              <Text variant="titleMedium" style={{color: theme.colors.onSurface, fontWeight: '900'}}>
                {elder.name}
              </Text>
              <Text variant="bodySmall" style={{color: theme.colors.onSurfaceVariant}}>
                ID: {elder.id}
              </Text>
            </View>
            <Button mode={selectedElder?.id === elder.id ? 'contained' : 'outlined'} onPress={() => selectElder(elder)}>
              {selectedElder?.id === elder.id ? 'Selected' : 'Switch'}
            </Button>
          </View>
        ))}
      </AppCard>

      <AppCard>
        <View style={styles.setting}>
          <View>
            <Text variant="titleMedium" style={{color: theme.colors.onSurface, fontWeight: '800'}}>
              Dark Mode
            </Text>
            <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
              Premium low-light dashboard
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

function ProfileRow({label, value}: {label: string; value: string}) {
  const theme = useTheme();
  return (
    <View style={styles.row}>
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
  title: {fontWeight: '900', marginBottom: 10},
  input: {marginTop: 12},
  elderRow: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingVertical: 10},
  elderInfo: {flex: 1, gap: 3},
  row: {paddingVertical: 10, gap: 3},
  setting: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16},
});
