import React, { useEffect } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import type { AuthStackParamList } from '../../app/navigationTypes';
import { Button } from '../../components/Button';
import { FormTextField } from '../../components/FormTextField';
import { colors, spacing, typography } from '../../theme';
import { clearAuthError, registerUser } from './authSlice';
import { registerSchema, type RegisterValues } from './schemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector(state => state.auth);
  const { control, handleSubmit } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const onSubmit = async ({
    confirmPassword: _ignored,
    ...payload
  }: RegisterValues) => {
    const result = await dispatch(registerUser(payload));
    if (registerUser.fulfilled.match(result)) {
      // DummyJSON simulates registration, so redirect to login.
      navigation.navigate('Login', {
        registered: true,
        username: payload.username,
      });
    }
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
        <FormTextField
          control={control}
          name="firstName"
          label="First name"
          testID="register-firstName"
        />
        <FormTextField
          control={control}
          name="lastName"
          label="Last name"
          testID="register-lastName"
        />
        <FormTextField
          control={control}
          name="username"
          label="Username"
          autoCapitalize="none"
          autoCorrect={false}
          testID="register-username"
        />
        <FormTextField
          control={control}
          name="email"
          label="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          testID="register-email"
        />
        <FormTextField
          control={control}
          name="password"
          label="Password"
          secureTextEntry
          autoCapitalize="none"
          testID="register-password"
        />
        <FormTextField
          control={control}
          name="confirmPassword"
          label="Confirm password"
          secureTextEntry
          autoCapitalize="none"
          testID="register-confirm"
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Button
          testID="register-submit"
          label="Create account"
          loading={loading}
          onPress={handleSubmit(onSubmit)}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  error: { ...typography.body, color: colors.danger, marginBottom: spacing.md },
});
