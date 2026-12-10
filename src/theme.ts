import { Platform, useColorScheme } from 'react-native';

const font = Platform.select({
  ios: 'Avenir Next',
  android: 'sans-serif',
  default: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
});

const sizes = {
  small: 13,
  body: 16,
  title: 22,
  big: 40,
  huge: 72,
};

const space = {
  s: 8,
  m: 16,
  l: 24,
};

const radius = {
  card: 24,
  pill: 999,
};

export type Theme = {
  dark: boolean;
  colors: {
    background: string;
    card: string;
    border: string;
    text: string;
    muted: string;
    primary: string;
    onPrimary: string;
    error: string;
  };
  sizes: typeof sizes;
  space: typeof space;
  radius: typeof radius;
  font: string;
};

export const lightTheme: Theme = {
  dark: false,
  colors: {
    background: '#F5F3FB',
    card: '#FFFFFF',
    border: '#E4DFF2',
    text: '#17132A',
    muted: '#655F7A',
    primary: '#5B3DF5',
    onPrimary: '#FFFFFF',
    error: '#C62845',
  },
  sizes,
  space,
  radius,
  font,
};

export const darkTheme: Theme = {
  dark: true,
  colors: {
    background: '#0E0B16',
    card: '#1A1527',
    border: '#2D2642',
    text: '#F3F0FB',
    muted: '#A59EBD',
    primary: '#8B6CFF',
    onPrimary: '#0E0B16',
    error: '#FF8A9B',
  },
  sizes,
  space,
  radius,
  font,
};

export function useTheme(): Theme {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
}
