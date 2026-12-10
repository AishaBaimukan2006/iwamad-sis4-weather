import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '../src/theme';
import type { Theme } from '../src/theme';
import RecentList from '../src/components/RecentList';

export default function SearchScreen() {
  const theme = useTheme();
  const styles = makeStyles(theme);
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');

  function handleSearch() {
    const name = city.trim();
    if (name === '') {
      setMessage('Type a city name first');
      return;
    }
    setMessage('');
    router.push(`/weather/${encodeURIComponent(name)}`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Find the weather</Text>
      <Text style={styles.subtitle}>Temperature, humidity and conditions for any city.</Text>

      <TextInput
        style={styles.input}
        value={city}
        onChangeText={(text) => {
          setCity(text);
          setMessage('');
        }}
        placeholder="City, e.g. Almaty"
        placeholderTextColor={theme.colors.muted}
        returnKeyType="search"
        onSubmitEditing={handleSearch}
        autoCorrect={false}
      />
      {message !== '' && <Text style={styles.message}>{message}</Text>}

      <Pressable
        onPress={handleSearch}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>Search</Text>
      </Pressable>

      <RecentList />

    </View>
  );
}

const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: theme.space.l,
      gap: theme.space.m,
      backgroundColor: theme.colors.background,
    },
    title: {
      marginTop: theme.space.l,
      fontFamily: theme.font,
      fontSize: theme.sizes.big,
      fontWeight: '600',
      color: theme.colors.text,
    },
    subtitle: {
      fontFamily: theme.font,
      fontSize: theme.sizes.body,
      color: theme.colors.muted,
    },
    input: {
      minHeight: 52,
      paddingHorizontal: theme.space.l,
      borderRadius: theme.radius.pill,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.card,
      color: theme.colors.text,
      fontFamily: theme.font,
      fontSize: theme.sizes.body,
    },
    message: {
      marginLeft: theme.space.s,
      fontFamily: theme.font,
      fontSize: theme.sizes.small,
      color: theme.colors.error,
    },
    button: {
      minHeight: 52,
      alignItems: 'center',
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
