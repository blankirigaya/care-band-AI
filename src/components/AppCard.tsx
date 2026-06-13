import React, {PropsWithChildren} from 'react';
import {Animated, StyleSheet, StyleProp, ViewStyle} from 'react-native';
import {Surface, useTheme} from 'react-native-paper';

type Props = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
  delay?: number;
}>;

export function AppCard({children, style, delay = 0}: Props) {
  const theme = useTheme();
  return (
    <Animated.View>
      <Surface
        mode="flat"
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.outline,
          },
          style,
        ]}>
        {children}
      </Surface>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 26,
    borderWidth: 1,
    padding: 18,
    shadowColor: '#0A211C',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: {width: 0, height: 8},
    elevation: 2,
  },
});
