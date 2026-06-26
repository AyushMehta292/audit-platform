'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';

export default function DashboardPage() {
  const { t, i18n } = useTranslation();

  return (
    <main style={{ padding: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>{t('dashboard.nav')}</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => i18n.changeLanguage('en')}>EN</button>
          <button onClick={() => i18n.changeLanguage('hi')}>HI</button>
        </div>
      </header>

      <section style={{ marginTop: '2rem', display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div style={{ padding: '1rem', background: '#fff', borderRadius: 8 }}>
          <h3>{t('dashboard.forms')}</h3>
          <p style={{ color: '#64748b', fontSize: 14 }}>Form builder scaffold</p>
        </div>
        <div style={{ padding: '1rem', background: '#fff', borderRadius: 8 }}>
          <h3>{t('dashboard.assignments')}</h3>
          <p style={{ color: '#64748b', fontSize: 14 }}>Assignment management scaffold</p>
        </div>
        <div style={{ padding: '1rem', background: '#fff', borderRadius: 8 }}>
          <h3>{t('dashboard.approvals')}</h3>
          <p style={{ color: '#64748b', fontSize: 14 }}>Approval queue scaffold</p>
        </div>
      </section>

      <p style={{ marginTop: '2rem' }}>
        <Link href="/">{t('common.back')}</Link>
      </p>
    </main>
  );
}
