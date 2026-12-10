import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTheme } from '../src/theme';
import { RecentSearchesProvider } from '../src/storage/RecentSearchesContext';

const queryClient = new QueryClient();

export default function RootLayout() {
  const theme = useTheme();

  return (
    <QueryClientProvider client={queryClient}>
      <RecentSearchesProvider>
        <StatusBar style={theme.dark ? 'light' : 'dark'} />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: theme.colors.background },
            headerShadowVisible: false,
            headerTintColor: theme.colors.primary,
            headerTitleStyle: { color: theme.colors.text, fontFamily: theme.font },
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        >
          <Stack.Screen name="index" options={{ title: 'Weather' }} />
          <Stack.Screen name="weather/[city]" options={{ title: '' }} />
        </Stack>
      </RecentSearchesProvider>
    </QueryClientProvider>
  );
}
