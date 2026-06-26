import type { Metadata } from 'next';
import { I18nProvider } from '@/lib/i18n/provider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Audit Dashboard',
  description: 'Admin and superadmin dashboard for audit platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
