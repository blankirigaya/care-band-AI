import {MD3DarkTheme, MD3LightTheme, type MD3Theme} from 'react-native-paper';
import {palette} from './palette';

export const lightTheme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: palette.teal,
    secondary: palette.mint,
    tertiary: palette.blue,
    background: palette.backgroundLight,
    surface: palette.white,
    surfaceVariant: palette.mintSoft,
    error: palette.rose,
    outline: palette.line,
    onSurface: palette.ink,
    onSurfaceVariant: palette.slate,
  },
};

export const darkTheme: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: palette.mint,
    secondary: palette.amber,
    tertiary: palette.blue,
    background: palette.backgroundDark,
    surface: palette.cardDark,
    surfaceVariant: palette.cardDarkHigh,
    error: palette.rose,
    outline: '#31524B',
    onSurface: '#F3FFF9',
    onSurfaceVariant: '#B8D4CC',
  },
};
