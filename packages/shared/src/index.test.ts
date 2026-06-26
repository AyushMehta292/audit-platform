import { describe, expect, it } from 'vitest';
import { loginPasswordSchema, bilingualTextSchema } from './schemas';
import { PERMISSIONS, ALL_PERMISSIONS } from './permissions';

describe('shared schemas', () => {
  it('validates Indian mobile login', () => {
    const result = loginPasswordSchema.safeParse({
      mobile: '+919876543210',
      password: 'password123',
    });
    expect(result.success).toBe(true);
  });

  it('rejects invalid mobile', () => {
    const result = loginPasswordSchema.safeParse({
      mobile: '9876543210',
      password: 'password123',
    });
    expect(result.success).toBe(false);
  });

  it('validates bilingual text', () => {
    const result = bilingualTextSchema.safeParse({ en: 'Hello', hi: 'नमस्ते' });
    expect(result.success).toBe(true);
  });
});

describe('permissions', () => {
  it('exports stable permission keys', () => {
    expect(PERMISSIONS.FORM_CREATE).toBe('form:create');
    expect(ALL_PERMISSIONS.length).toBeGreaterThan(10);
  });
});
