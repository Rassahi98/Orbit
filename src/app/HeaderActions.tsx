import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { logout } from '../features/auth/authSlice';
import { Icon } from '../components/Icon';
import { colors, spacing, TOUCH_TARGET, typography } from '../theme';
import { useAppDispatch, useAppSelector } from './hooks';

/** Shows the signed-in user's name and a logout button in the Home header. */
export function HeaderActions() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);
  return (
    <View style={styles.row}>
      <Text style={styles.name} numberOfLines={1} testID="header-user-name">
        Hi, {user?.firstName ?? 'there'}
      </Text>
      <Pressable
        testID="logout-button"
        accessibilityRole="button"
        accessibilityLabel="Log out"
        onPress={() => dispatch(logout())}
        style={styles.button}
      >
        <Icon name="log-out" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  name: { ...typography.body, color: colors.text, maxWidth: 140 },
  button: {
    width: TOUCH_TARGET,
    height: TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
