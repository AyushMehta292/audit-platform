import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';

export function I18nProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Locale from device or user preference — scaffold uses English default
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
