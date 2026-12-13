import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import type { FeatherIconName } from '@react-native-vector-icons/feather';
import { colors, spacing, typography } from '../theme';
import { Button } from './Button';
import { Icon } from './Icon';

interface Props {
  loading?: boolean;
  icon?: FeatherIconName;
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** One component for loading / error / empty states. */
export function StateView({
  loading,
  icon,
  title,
  message,
  actionLabel,
  onAction,
}: Props) {
  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} />
      ) : (
        <>
          {icon ? (
            <Icon name={icon} size={40} color={colors.textMuted} />
          ) : null}
          {title ? <Text style={styles.title}>{title}</Text> : null}
          {message ? <Text style={styles.message}>{message}</Text> : null}
          {actionLabel && onAction ? (
            <Button
              label={actionLabel}
              onPress={onAction}
              style={styles.action}
            />
          ) : null}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.sm,
  },
  title: { ...typography.heading, color: colors.text, textAlign: 'center' },
  message: { ...typography.body, color: colors.textMuted, textAlign: 'center' },
  action: { marginTop: spacing.md },
});
