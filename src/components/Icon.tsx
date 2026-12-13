import React from 'react';
import {
  Feather,
  type FeatherIconName,
} from '@react-native-vector-icons/feather';
import { colors } from '../theme';

interface Props {
  name: FeatherIconName;
  size?: number;
  color?: string;
}

export function Icon({ name, size = 22, color = colors.text }: Props) {
  return <Feather name={name} size={size} color={color} />;
}
