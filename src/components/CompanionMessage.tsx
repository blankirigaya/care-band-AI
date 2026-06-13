import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import type {CompanionMessage as Message} from '@/types/appTypes';
import {palette} from '@/theme/palette';

export function CompanionMessage({message}: {message: Message}) {
  const theme = useTheme();
  const fromUser = message.type === 'user';
  return (
    <View style={[styles.wrapper, {alignItems: fromUser ? 'flex-end' : 'flex-start'}]}>
      <View
        style={[
          styles.bubble,
          {
            backgroundColor: fromUser ? palette.teal : theme.colors.surfaceVariant,
            borderBottomRightRadius: fromUser ? 6 : 20,
            borderBottomLeftRadius: fromUser ? 20 : 6,
          },
        ]}>
        <Text variant="labelMedium" style={{color: fromUser ? palette.mintSoft : palette.teal}}>
          {fromUser ? 'You' : 'Asha'}
        </Text>
        <Text variant="bodyLarge" style={{color: fromUser ? '#FFFFFF' : theme.colors.onSurface}}>
          {message.text}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {width: '100%'},
  bubble: {
    maxWidth: '86%',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 3,
  },
});
