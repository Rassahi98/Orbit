import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: { registered?: boolean; username?: string } | undefined;
  Register: undefined;
};

// Details only ever receives an id, never the whole object.
export type HomeStackParamList = {
  Home: undefined;
  Details: { id: number };
};

export type FavouritesStackParamList = {
  FavouritesList: undefined;
  Details: { id: number };
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  FavouritesTab: NavigatorScreenParams<FavouritesStackParamList>;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};
