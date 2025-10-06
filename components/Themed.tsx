import React from 'react';
import { Text as RNText, View as RNView } from 'react-native';

export const colors = {
  bg: '#121216', card: '#1b1c22', text: '#e8edf1', muted: '#93a0ab', accent: '#42b489', danger: '#ff4d4f'
};

export function Screen({ children, style }: React.PropsWithChildren<{ style?: any }>) {
  return <RNView style={[{ flex: 1, backgroundColor: colors.bg, padding: 16 }, style]}>{children}</RNView>;
}
export function Card({ children, style }: React.PropsWithChildren<{ style?: any }>) {
  return <RNView style={[{ backgroundColor: colors.card, borderRadius: 16, padding: 16 }, style]}>{children}</RNView>
}
export function Text(props: React.ComponentProps<typeof RNText>) {
  return <RNText {...props} style={[{ color: colors.text }, props.style]} />;
}
export function H1({ children }:React.PropsWithChildren){ return <Text style={{ fontSize: 28, fontWeight: '800' }}>{children}</Text> }
export function H2({ children }:React.PropsWithChildren){ return <Text style={{ fontSize: 20, fontWeight: '700' }}>{children}</Text> }
export function Muted({ children, style }:React.PropsWithChildren<{style?:any}>){ return <Text style={[{ color: colors.muted }, style]}>{children}</Text> }
