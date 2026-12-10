import { useEffect } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { useCityWeather } from '../../src/api/useWeather';
import { describeWeather } from '../../src/lib/describeWeather';
import { useTheme } from '../../src/theme';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';
import type { Theme } from '../../src/theme';

export default function WeatherScreen() {
  const theme = useTheme();
  const styles = makeStyles(theme);
  const { city } = useLocalSearchParams<{ city: string }>();
  const name = city ?? '';
  const { data, isPending, isError, error, refetch, isRefetching } = useCityWeather(name);
  const { add } = useRecentSearches();

  useEffect(() => {
    if (data) add(data.city.name);
  }, [data]);

  if (isPending) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: name }} />
        <ActivityIndicator color={theme.colors.primary} />
        <Text style={styles.muted}>Loading weather</Text>
      </View>
    );
  }

  if (isError) {
    const notFound = error.message === 'City not found';
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: name }} />
        <Text style={styles.stateTitle}>
          {notFound ? 'City not found' : 'Could not load the weather'}
        </Text>
        {notFound ? (
          <Link href="/" style={styles.link}>
            Back to search
          </Link>
        ) : (
          <Pressable
            onPress={() => refetch()}
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          >
            <Text style={styles.buttonText}>Retry</Text>
          </Pressable>
        )}
      </View>
    );
  }

  const { weather } = data;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={() => refetch()}
          tintColor={theme.colors.primary}
        />
      }
    >
      <Stack.Screen options={{ title: data.city.name }} />
      <View style={styles.card}>
        <Text style={styles.place}>
          {data.city.name}
          {data.city.country ? `, ${data.city.country}` : ''}
        </Text>
        <Text style={styles.temperature}>{Math.round(weather.temperature)}°C</Text>
        <Text style={styles.condition}>{describeWeather(weather.weatherCode)}</Text>

        <View style={styles.row}>
          <Text style={styles.muted}>Humidity</Text>
          <Text style={styles.value}>{weather.humidity}%</Text>
        </View>
      </View>
      <Text style={styles.hint}>Pull down to refresh</Text>
    </ScrollView>
  );
}

const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      padding: theme.space.l,
      gap: theme.space.m,
    },
    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.space.m,
      padding: theme.space.l,
      backgroundColor: theme.colors.background,
    },
    card: {
      padding: theme.space.l,
      gap: theme.space.s,
      borderRadius: theme.radius.card,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.card,
    },
    place: {
      fontFamily: theme.font,
      fontSize: theme.sizes.body,
      color: theme.colors.muted,
    },
    temperature: {
      fontFamily: theme.font,
      fontSize: theme.sizes.huge,
      fontWeight: '300',
      color: theme.colors.text,
    },
    condition: {
      fontFamily: theme.font,
      fontSize: theme.sizes.title,
      color: theme.colors.primary,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: theme.space.m,
      paddingTop: theme.space.m,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
    },
    value: {
      fontFamily: theme.font,
      fontSize: theme.sizes.body,
      fontWeight: '600',
      color: theme.colors.text,
    },
    muted: {
      fontFamily: theme.font,
      fontSize: theme.sizes.body,
      color: theme.colors.muted,
    },
    hint: {
      textAlign: 'center',
      fontFamily: theme.font,
      fontSize: theme.sizes.small,
      color: theme.colors.muted,
    },
    stateTitle: {
      fontFamily: theme.font,
      fontSize: theme.sizes.title,
      fontWeight: '600',
      textAlign: 'center',
      color: theme.colors.text,
    },
    link: {
      fontFamily: theme.font,
      fontSize: theme.sizes.body,
      color: theme.colors.primary,
    },
    button: {
      minHeight: 48,
      paddingHorizontal: theme.space.l,
      justifyContent: 'center',
      borderRadius: theme.radius.pill,
      backgroundColor: theme.colors.primary,
    },
    pressed: {
      opacity: 0.8,
    },
    buttonText: {
      fontFamily: theme.font,
      fontSize: theme.sizes.body,
      fontWeight: '600',
      color: theme.colors.onPrimary,
    },
  });
