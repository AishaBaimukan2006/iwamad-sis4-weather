import { StyleSheet, Text, View } from 'react-native';
import { Link, Stack } from 'expo-router';
import { useTheme } from '../src/theme';
import type { Theme } from '../src/theme';

export default function NotFoundScreen() {
  const theme = useTheme();
  const styles = makeStyles(theme);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Not found' }} />
      <Text style={styles.code}>404</Text>
      <Text style={styles.title}>Page not found</Text>
      <Link href="/" style={styles.link}>
        Back to search
      </Link>
    </View>
  );
}

const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.space.s,
      backgroundColor: theme.colors.background,
    },
    code: {
      fontFamily: theme.font,
      fontSize: theme.sizes.huge,
      fontWeight: '300',
      color: theme.colors.primary,
    },
    title: {
      fontFamily: theme.font,
      fontSize: theme.sizes.title,
      color: theme.colors.text,
    },
    link: {
      marginTop: theme.space.m,
      fontFamily: theme.font,
      fontSize: theme.sizes.body,
      color: theme.colors.primary,
    },
  });
