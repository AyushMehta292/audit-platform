import { Stack } from 'expo-router';
import { I18nProvider } from '@/lib/i18n/provider';

export default function RootLayout() {
  return (
    <I18nProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Audit' }} />
        <Stack.Screen name="assignments/index" options={{ title: 'Assignments' }} />
        <Stack.Screen name="selfie/index" options={{ title: 'Selfie' }} />
      </Stack>
    </I18nProvider>
  );
}
