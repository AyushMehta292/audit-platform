'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { PERMISSIONS } from '@audit/shared';

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <main style={{ padding: '2rem', maxWidth: 800, margin: '0 auto' }}>
      <h1>{t('dashboard.title')}</h1>
      <p style={{ marginTop: '1rem', color: '#475569' }}>{t('dashboard.subtitle')}</p>

      <nav style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        <Link href="/login">{t('auth.login')}</Link>
        <Link href="/dashboard">{t('dashboard.nav')}</Link>
      </nav>

      <section style={{ marginTop: '2rem', padding: '1rem', background: '#fff', borderRadius: 8 }}>
        <h2>Shared permissions wired</h2>
        <p style={{ marginTop: '0.5rem', fontSize: 14, color: '#64748b' }}>
          Example: {PERMISSIONS.FORM_CREATE}
        </p>
      </section>
    </main>
  );
}
