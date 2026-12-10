import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { useTheme } from '../theme';
import type { Theme } from '../theme';

export default function RecentList() {
  const theme = useTheme();
  const styles = makeStyles(theme);
  const { recent, remove } = useRecentSearches();

  if (recent.length === 0) {
    return null;
  }

  return (
    <View style={styles.box}>
      <Text style={styles.heading}>Recent searches</Text>
      <Text style={styles.hint}>Tap a city to search again, long-press to remove it.</Text>
      <View style={styles.list}>
        {recent.map((city) => (
          <Pressable
            key={city}
            onPress={() => router.push(`/weather/${encodeURIComponent(city)}`)}
            onLongPress={() => remove(city)}
            style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
          >
            <Text style={styles.chipText}>{city}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    box: {
      marginTop: theme.space.l,
      gap: theme.space.s,
    },
    heading: {
      fontFamily: theme.font,
      fontSize: theme.sizes.title,
      fontWeight: '600',
      color: theme.colors.text,
    },
    hint: {
      fontFamily: theme.font,
      fontSize: theme.sizes.small,
      color: theme.colors.muted,
    },
    list: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.space.s,
    },
    chip: {
      minHeight: 44,
      paddingHorizontal: theme.space.m,
      justifyContent: 'center',
      borderRadius: theme.radius.pill,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.card,
    },
    pressed: {
      opacity: 0.7,
    },
    chipText: {
      fontFamily: theme.font,
      fontSize: theme.sizes.body,
      color: theme.colors.text,
    },
  });
