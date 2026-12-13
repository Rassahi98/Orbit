import React from 'react';
import {
  DarkTheme,
  NavigationContainer,
  type Theme,
} from '@react-navigation/native';
import {
  createNativeStackNavigator,
  type NativeStackNavigationOptions,
} from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DetailsScreen } from '../features/articles/DetailsScreen';
import { HomeScreen } from '../features/articles/HomeScreen';
import { LoginScreen } from '../features/auth/LoginScreen';
import { RegisterScreen } from '../features/auth/RegisterScreen';
import { FavouritesScreen } from '../features/favourites/FavouritesScreen';
import { Icon } from '../components/Icon';
import { StateView } from '../components/StateView';
import { colors, TOUCH_TARGET, typography } from '../theme';
import { HeaderActions } from './HeaderActions';
import { useAppSelector } from './hooks';
import { linking } from './linking';
import type {
  AuthStackParamList,
  FavouritesStackParamList,
  HomeStackParamList,
  MainTabParamList,
  RootStackParamList,
} from './navigationTypes';

const navTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    primary: colors.primary,
    border: colors.border,
  },
};

const stackOptions: NativeStackNavigationOptions = {
  headerStyle: { backgroundColor: colors.surface },
  headerTintColor: colors.text,
  headerTitleStyle: { fontWeight: '600' },
  contentStyle: { backgroundColor: colors.background },
};

const Root = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const FavouritesStack = createNativeStackNavigator<FavouritesStackParamList>();
const Tabs = createBottomTabNavigator<MainTabParamList>();

function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={stackOptions}>
      <AuthStack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <AuthStack.Screen
        name="Register"
        component={RegisterScreen}
        options={{ title: 'Create account' }}
      />
    </AuthStack.Navigator>
  );
}

function HomeNavigator() {
  return (
    <HomeStack.Navigator screenOptions={stackOptions}>
      <HomeStack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Orbit', headerRight: HeaderActions }}
      />
      <HomeStack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Article' }}
      />
    </HomeStack.Navigator>
  );
}

function FavouritesNavigator() {
  return (
    <FavouritesStack.Navigator screenOptions={stackOptions}>
      <FavouritesStack.Screen
        name="FavouritesList"
        component={FavouritesScreen}
        options={{ title: 'Favourites' }}
      />
      <FavouritesStack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Article' }}
      />
    </FavouritesStack.Navigator>
  );
}

type TabIconProps = { color: string; size: number };
const HomeIcon = ({ color, size }: TabIconProps) => (
  <Icon name="home" color={color} size={size} />
);
const FavouritesIcon = ({ color, size }: TabIconProps) => (
  <Icon name="heart" color={color} size={size} />
);

function MainTabs() {
  return (
    <Tabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          minHeight: TOUCH_TARGET + 8,
        },
        tabBarLabelStyle: typography.caption,
      }}
    >
      <Tabs.Screen
        name="HomeTab"
        component={HomeNavigator}
        options={{
          title: 'Home',
          tabBarButtonTestID: 'tab-home',
          tabBarIcon: HomeIcon,
        }}
      />
      <Tabs.Screen
        name="FavouritesTab"
        component={FavouritesNavigator}
        options={{
          title: 'Favourites',
          tabBarButtonTestID: 'tab-favourites',
          tabBarIcon: FavouritesIcon,
        }}
      />
    </Tabs.Navigator>
  );
}

export function RootNavigator() {
  const bootstrapped = useAppSelector(state => state.auth.bootstrapped);
  const isSignedIn = useAppSelector(state => state.auth.user !== null);

  // Wait for the Keychain check so deep links resolve against the right state.
  if (!bootstrapped) {
    return <StateView loading />;
  }

  return (
    <NavigationContainer theme={navTheme} linking={linking}>
      <Root.Navigator screenOptions={{ headerShown: false }}>
        {isSignedIn ? (
          <Root.Screen name="Main" component={MainTabs} />
        ) : (
          <Root.Screen name="Auth" component={AuthNavigator} />
        )}
      </Root.Navigator>
    </NavigationContainer>
  );
}
