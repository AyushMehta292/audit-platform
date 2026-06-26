import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SelfieCaptureStub } from '@/features/selfie/selfie-capture.stub';

export default function SelfieScreen() {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('selfie.title')}</Text>
      <Text style={styles.note}>{t('selfie.frontCameraOnly')}</Text>
      <SelfieCaptureStub />
      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>{t('selfie.capture')}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#000' },
  title: { color: '#fff', fontSize: 20, fontWeight: '700' },
  note: { color: '#94a3b8', marginTop: 8, marginBottom: 16 },
  button: { marginTop: 16, backgroundColor: '#2563eb', padding: 14, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' },
});
