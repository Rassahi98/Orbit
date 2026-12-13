import React, { useEffect } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import type { AuthStackParamList } from '../../app/navigationTypes';
import { Button } from '../../components/Button';
import { FormTextField } from '../../components/FormTextField';
import { colors, spacing, typography } from '../../theme';
import { clearAuthError, login } from './authSlice';
import { loginSchema, type LoginValues } from './schemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation, route }: Props) {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector(state => state.auth);
  const { control, handleSubmit, setValue } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  useEffect(() => {
    if (route.params?.username) {
      setValue('username', route.params.username);
    }
  }, [route.params?.username, setValue]);

  // On success the auth state changes and the root navigator swaps to Main.
  const onSubmit = (values: LoginValues) => {
    dispatch(login(values));
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Orbit</Text>
        <Text style={styles.subtitle}>Sign in to explore space news.</Text>

        {route.params?.registered ? (
          <Text style={styles.success}>
            Account created (simulated). Sign in below.
          </Text>
        ) : null}

        <FormTextField
          control={control}
          name="username"
          label="Username"
          autoCapitalize="none"
          autoCorrect={false}
          testID="login-username"
        />
        <FormTextField
          control={control}
          name="password"
          label="Password"
          secureTextEntry
          autoCapitalize="none"
          testID="login-password"
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button
          testID="login-submit"
          label="Sign in"
          loading={loading}
          onPress={handleSubmit(onSubmit)}
        />
        <View style={styles.spacer} />
        <Button
          label="Create an account"
          variant="ghost"
          onPress={() => navigation.navigate('Register')}
        />
        <Text style={styles.hint}>
          Demo account: emilys / emilyspass (DummyJSON)
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingTop: spacing.xl * 2 },
  title: { ...typography.title, color: colors.text },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    marginBottom: spacing.lg,
  },
  success: {
    ...typography.body,
    color: colors.success,
    marginBottom: spacing.md,
  },
  error: { ...typography.body, color: colors.danger, marginBottom: spacing.md },
  spacer: { height: spacing.sm },
  hint: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
