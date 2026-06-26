import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StatusBar } from 'expo-status-bar';
import { PERMISSIONS } from '@audit/shared';

export default function HomeScreen() {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.title}>{t('app.title')}</Text>
      <Text style={styles.subtitle}>{t('app.subtitle')}</Text>

      <Link href="/assignments" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>{t('assignments.title')}</Text>
        </Pressable>
      </Link>

      <Text style={styles.hint}>Sync permission: {PERMISSIONS.SYNC_PUSH}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#f8fafc' },
  title: { fontSize: 28, fontWeight: '700', color: '#0f172a' },
  subtitle: { fontSize: 16, color: '#475569', marginTop: 8, marginBottom: 24 },
  button: { backgroundColor: '#2563eb', padding: 16, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' },
  hint: { marginTop: 24, fontSize: 12, color: '#94a3b8' },
});
