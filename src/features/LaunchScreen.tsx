import React, {useEffect, useRef} from 'react';
import {Animated, Easing, StyleSheet, View} from 'react-native';
import {ActivityIndicator, Text, useTheme} from 'react-native-paper';
import {LogoMark} from '@/components/LogoMark';

type Props = {
  onDone: () => void;
};

export function LaunchScreen({onDone}: Props) {
  const theme = useTheme();
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.08,
          duration: 900,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 900,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    ).start();
    const timer = setTimeout(onDone, 1200);
    return () => clearTimeout(timer);
  }, [onDone, pulse]);

  return (
    <View style={[styles.root, {backgroundColor: theme.colors.background}]}>
      <Animated.View style={{transform: [{scale: pulse}]}}>
        <LogoMark size={104} />
      </Animated.View>
      <View style={styles.textBlock}>
        <Text variant="headlineLarge" style={[styles.title, {color: theme.colors.onSurface}]}>
          Swasthya Setu
        </Text>
        <Text variant="bodyLarge" style={{color: theme.colors.onSurfaceVariant}}>
          Connected care, calmly delivered
        </Text>
      </View>
      <ActivityIndicator style={styles.loader} color={theme.colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24},
  textBlock: {alignItems: 'center', gap: 6, marginTop: 22},
  title: {fontWeight: '900', letterSpacing: 0},
  loader: {marginTop: 28},
});
