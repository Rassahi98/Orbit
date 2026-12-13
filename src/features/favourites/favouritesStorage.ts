import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Article } from '../articles/types';

const KEY = 'orbit.favourites.v1';

export async function loadFavourites(): Promise<Article[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Article[]) : [];
  } catch {
    return [];
  }
}

export async function saveFavourites(items: Article[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(items));
}
