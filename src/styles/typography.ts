import { TextStyle } from 'react-native';

export const typography: { [key: string]: TextStyle } = {
  h1: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 38,
    letterSpacing: -0.64,
  },
  h2: {
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 31,
    letterSpacing: -0.24,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
  },
  h4: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 25,
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 26,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 21,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 21,
  },
  button: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 18,
  },
};
