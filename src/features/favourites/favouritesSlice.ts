import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';
import type { Article } from '../articles/types';
import { loadFavourites } from './favouritesStorage';

export interface FavouritesState {
  items: Article[];
  hydrated: boolean;
}

export const initialState: FavouritesState = { items: [], hydrated: false };

export const hydrateFavourites = createAsyncThunk(
  'favourites/hydrate',
  async () => loadFavourites(),
);

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite(state, action: PayloadAction<Article>) {
      const index = state.items.findIndex(i => i.id === action.payload.id);
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.unshift(action.payload);
      }
    },
    removeFavourite(state, action: PayloadAction<number>) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
  },
  extraReducers: builder => {
    builder.addCase(hydrateFavourites.fulfilled, (state, action) => {
      state.items = action.payload;
      state.hydrated = true;
    });
  },
});

export const { toggleFavourite, removeFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;
