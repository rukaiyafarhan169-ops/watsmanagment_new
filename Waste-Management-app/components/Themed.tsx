// components/Themed.tsx
import React from 'react';
import { Text as DefaultText, View as DefaultView, TextProps, ViewProps } from 'react-native';
import Colors from '../constants/Colors';      // ← changed from '@/constants/Colors'
import { useColorScheme } from './useColorScheme';

type ThemeProps = TextProps & ViewProps & { lightColor?: string; darkColor?: string };

export function View(props: ThemeProps) {
  const { style, lightColor, darkColor, ...otherProps } = props;
  const colorScheme = useColorScheme();
  const backgroundColor = colorScheme === 'dark' ? darkColor ?? Colors.dark.background : lightColor ?? Colors.light.background;

  return <DefaultView style={[{ backgroundColor }, style]} {...otherProps} />;
}

export function Text(props: ThemeProps) {
  const { style, lightColor, darkColor, ...otherProps } = props;
  const colorScheme = useColorScheme();
  const color = colorScheme === 'dark' ? darkColor ?? Colors.dark.text : lightColor ?? Colors.light.text;

  return <DefaultText style={[{ color }, style]} {...otherProps} />;
}
