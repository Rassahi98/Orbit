import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { loginRequest, registerRequest } from './authApi';
import { clearSession, loadSession, saveSession } from './tokenStorage';
import type { AuthUser, RegisterPayload } from './types';

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  /** true once we have checked the Keychain for an existing session */
  bootstrapped: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  bootstrapped: false,
  loading: false,
  error: null,
};

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : 'Unexpected error';
}

export const restoreSession = createAsyncThunk('auth/restore', async () =>
  loadSession(),
);

export const login = createAsyncThunk<
  { token: string; user: AuthUser },
  { username: string; password: string },
  { rejectValue: string }
>('auth/login', async ({ username, password }, { rejectWithValue }) => {
  try {
    const session = await loginRequest(username, password);
    await saveSession(session);
    return session;
  } catch (error) {
    return rejectWithValue(messageOf(error));
  }
});

export const registerUser = createAsyncThunk<
  void,
  RegisterPayload,
  { rejectValue: string }
>('auth/register', async (payload, { rejectWithValue }) => {
  try {
    await registerRequest(payload);
  } catch (error) {
    return rejectWithValue(messageOf(error));
  }
});

export const logout = createAsyncThunk('auth/logout', async () => {
  await clearSession();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.bootstrapped = true;
        if (action.payload) {
          state.user = action.payload.user;
          state.token = action.payload.token;
        }
      })
      .addCase(restoreSession.rejected, state => {
        state.bootstrapped = true;
      })
      .addCase(login.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Login failed';
      })
      .addCase(registerUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, state => {
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Registration failed';
      })
      .addCase(logout.fulfilled, state => {
        state.user = null;
        state.token = null;
        state.error = null;
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
