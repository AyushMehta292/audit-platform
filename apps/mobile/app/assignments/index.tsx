import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useTranslation } from 'react-i18next';

const PLACEHOLDER_ASSIGNMENTS = [
  { id: '1', title: 'Sample Audit Form', expiry: '2026-07-01' },
];

export default function AssignmentsScreen() {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('assignments.title')}</Text>
      <Text style={styles.subtitle}>{t('assignments.offlineNote')}</Text>
      <FlatList
        data={PLACEHOLDER_ASSIGNMENTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardMeta}>{t('assignments.expires')}: {item.expiry}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  title: { fontSize: 22, fontWeight: '700' },
  subtitle: { color: '#64748b', marginVertical: 8 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginTop: 8 },
  cardTitle: { fontWeight: '600' },
  cardMeta: { color: '#64748b', marginTop: 4, fontSize: 13 },
});
