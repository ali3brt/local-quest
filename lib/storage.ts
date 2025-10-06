import AsyncStorage from '@react-native-async-storage/async-storage';
import { Progress } from './types';

const KEY = 'localquest.progress.v1';

export async function loadProgress(): Promise<Progress> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return { completedQuestIds: [], badges: [] };
  try { return JSON.parse(raw) as Progress; } catch { return { completedQuestIds: [], badges: [] }; }
}

export async function saveProgress(p: Progress) {
  await AsyncStorage.setItem(KEY, JSON.stringify(p));
}
