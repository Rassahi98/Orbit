import * as Keychain from 'react-native-keychain';
import type { Session } from './types';

const SERVICE = 'orbit.session';

/**
 * The token (and profile) live in the iOS Keychain / Android Keystore-backed
 * storage - never in AsyncStorage or MMKV.
 */
export async function saveSession(session: Session): Promise<void> {
  await Keychain.setGenericPassword('session', JSON.stringify(session), {
    service: SERVICE,
    accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
  });
}

export async function loadSession(): Promise<Session | null> {
  const credentials = await Keychain.getGenericPassword({ service: SERVICE });
  if (!credentials) {
    return null;
  }
  try {
    return JSON.parse(credentials.password) as Session;
  } catch {
    return null;
  }
}

export async function clearSession(): Promise<void> {
  await Keychain.resetGenericPassword({ service: SERVICE });
}
