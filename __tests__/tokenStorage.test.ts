import * as Keychain from 'react-native-keychain';
import {
  clearSession,
  loadSession,
  saveSession,
} from '../src/features/auth/tokenStorage';

const session = {
  token: 'abc.def.ghi',
  user: {
    id: 1,
    username: 'emilys',
    email: 'e@x.com',
    firstName: 'Emily',
    lastName: 'Johnson',
  },
};

describe('tokenStorage (Keychain)', () => {
  beforeEach(() => jest.clearAllMocks());

  it('stores the session in the Keychain', async () => {
    await saveSession(session);
    expect(Keychain.setGenericPassword).toHaveBeenCalledWith(
      'session',
      JSON.stringify(session),
      expect.objectContaining({ service: 'orbit.session' }),
    );
  });

  it('returns null when nothing is stored', async () => {
    expect(await loadSession()).toBeNull();
  });

  it('restores a stored session', async () => {
    (Keychain.getGenericPassword as jest.Mock).mockResolvedValueOnce({
      username: 'session',
      password: JSON.stringify(session),
    });
    expect(await loadSession()).toEqual(session);
  });

  it('clears the Keychain on logout', async () => {
    await clearSession();
    expect(Keychain.resetGenericPassword).toHaveBeenCalledWith({
      service: 'orbit.session',
    });
  });
});
