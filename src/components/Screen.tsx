import React, {PropsWithChildren} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';

type Props = PropsWithChildren<{
  title: string;
  subtitle?: string;
  compact?: boolean;
}>;

export function Screen({title, subtitle, compact = false, children}: Props) {
  const theme = useTheme();
  return (
    <View style={[styles.root, {backgroundColor: theme.colors.background}]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, compact && styles.compactContent]}>
        <View style={styles.header}>
          <Text variant="headlineMedium" style={[styles.title, {color: theme.colors.onSurface}]}>
            {title}
          </Text>
          {subtitle ? (
            <Text variant="bodyLarge" style={{color: theme.colors.onSurfaceVariant}}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        {children}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1},
  content: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 112,
    gap: 16,
  },
  compactContent: {
    paddingTop: 8,
  },
  header: {
    gap: 4,
    marginBottom: 2,
  },
  title: {
    fontWeight: '800',
    letterSpacing: 0,
  },
});
