'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';

export default function LoginPage() {
  const { t } = useTranslation();
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Scaffold: wire to POST /api/v1/auth/login
    console.log('Login scaffold', { mobile, password });
  };

  return (
    <main style={{ padding: '2rem', maxWidth: 400, margin: '0 auto' }}>
      <h1>{t('auth.login')}</h1>
      <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem', display: 'grid', gap: '1rem' }}>
        <label>
          {t('auth.mobile')}
          <input
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="+919876543210"
            style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }}
          />
        </label>
        <label>
          {t('auth.password')}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }}
          />
        </label>
        <button type="submit" style={{ padding: '0.75rem', cursor: 'pointer' }}>
          {t('auth.login')}
        </button>
      </form>
      <p style={{ marginTop: '1rem' }}>
        <Link href="/">{t('common.back')}</Link>
      </p>
    </main>
  );
}
