import { loginSchema, registerSchema } from '../src/features/auth/schemas';

describe('loginSchema', () => {
  it('accepts valid credentials', () => {
    expect(
      loginSchema.safeParse({ username: 'emilys', password: 'emilyspass' })
        .success,
    ).toBe(true);
  });

  it('rejects short username and password with clear messages', () => {
    const result = loginSchema.safeParse({ username: 'ab', password: '123' });
    expect(result.success).toBe(false);
    if (!result.success) {
      const messages = result.error.issues.map(i => i.message);
      expect(messages).toContain('Username must be at least 3 characters');
      expect(messages).toContain('Password must be at least 6 characters');
    }
  });
});

describe('registerSchema', () => {
  const valid = {
    firstName: 'Ada',
    lastName: 'Lovelace',
    username: 'ada_l',
    email: 'ada@example.com',
    password: 'secret123',
    confirmPassword: 'secret123',
  };

  it('accepts a valid registration', () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });

  it('rejects an invalid email', () => {
    const result = registerSchema.safeParse({ ...valid, email: 'nope' });
    expect(result.success).toBe(false);
  });

  it('requires a letter and a number in the password', () => {
    expect(
      registerSchema.safeParse({
        ...valid,
        password: 'abcdefgh',
        confirmPassword: 'abcdefgh',
      }).success,
    ).toBe(false);
  });

  it('rejects mismatched confirmation on confirmPassword', () => {
    const result = registerSchema.safeParse({
      ...valid,
      confirmPassword: 'different1',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['confirmPassword']);
    }
  });
});
