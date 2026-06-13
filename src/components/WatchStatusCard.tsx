import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import {AppCard} from './AppCard';
import {palette} from '@/theme/palette';

type Props = {
  battery: string;
  lastSync: string;
};

export function WatchStatusCard({battery, lastSync}: Props) {
  const theme = useTheme();
  return (
    <AppCard>
      <View style={styles.row}>
        <View>
          <Text variant="titleLarge" style={[styles.title, {color: theme.colors.onSurface}]}>
            Watch Status
          </Text>
          <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
            Connected
          </Text>
        </View>
        <View style={styles.connected}>
          <Text variant="labelLarge" style={{color: palette.teal}}>
            {battery}
          </Text>
        </View>
      </View>
      <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant, marginTop: 12}}>
        Last Sync: {lastSync}
      </Text>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  row: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  title: {fontWeight: '800'},
  connected: {backgroundColor: palette.mintSoft, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8},
});
