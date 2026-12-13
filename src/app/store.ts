import {
  configureStore,
  createListenerMiddleware,
  isAnyOf,
} from '@reduxjs/toolkit';
import { articlesApi } from '../features/articles/articlesApi';
import authReducer from '../features/auth/authSlice';
import favouritesReducer, {
  removeFavourite,
  toggleFavourite,
} from '../features/favourites/favouritesSlice';
import type { FavouritesState } from '../features/favourites/favouritesSlice';
import { saveFavourites } from '../features/favourites/favouritesStorage';

// Persist favourites whenever they change (keeps the slice itself pure).
const persistence = createListenerMiddleware();
persistence.startListening({
  matcher: isAnyOf(toggleFavourite, removeFavourite),
  effect: async (_action, api) => {
    const state = api.getState() as { favourites: FavouritesState };
    await saveFavourites(state.favourites.items);
  },
});

export const store = configureStore({
  reducer: {
    [articlesApi.reducerPath]: articlesApi.reducer,
    auth: authReducer,
    favourites: favouritesReducer,
  },
  middleware: getDefault =>
    getDefault().prepend(persistence.middleware).concat(articlesApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
