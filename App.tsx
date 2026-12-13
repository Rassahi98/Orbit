import React, { useEffect } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from './src/app/store';
import { RootNavigator } from './src/app/RootNavigator';
import { restoreSession } from './src/features/auth/authSlice';
import { hydrateFavourites } from './src/features/favourites/favouritesSlice';
import { colors } from './src/theme';

function App() {
  useEffect(() => {
    // Restore the Keychain session and persisted favourites on launch.
    store.dispatch(restoreSession());
    store.dispatch(hydrateFavourites());
  }, []);

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <View style={styles.root}>
          <StatusBar barStyle="light-content" />
          <RootNavigator />
        </View>
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
});

export default App;
