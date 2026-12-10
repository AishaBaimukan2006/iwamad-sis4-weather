import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'recent-searches';

export async function loadRecent(): Promise<string[]> {
  try {
    const text = await AsyncStorage.getItem(KEY);
    if (text === null) return [];
    const value = JSON.parse(text);
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export async function saveRecent(list: string[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}
