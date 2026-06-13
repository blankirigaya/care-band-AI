import React from 'react';
import Svg, {Circle, Path} from 'react-native-svg';
import {palette} from '@/theme/palette';

type Props = {
  size?: number;
};

export function LogoMark({size = 84}: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 84 84">
      <Circle cx="42" cy="42" r="40" fill={palette.teal} />
      <Circle cx="42" cy="42" r="28" fill={palette.mint} opacity="0.18" />
      <Path d="M39 20h8v17h17v8H47v19h-8V45H20v-8h19V20z" fill="#FFFFFF" />
    </Svg>
  );
}
