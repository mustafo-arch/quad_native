// app/(tabs)/order/[tableId].tsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function OrderScreen() {
  const { tableId } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{tableId}-stol buyurtmasi</Text>
      <Text style={styles.subtitle}>Bu ekran tez orada tayyor bo'ladi...</Text>
      
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>Orqaga</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 32 },
  backBtn: { backgroundColor: '#FF6B35', paddingVertical: 12, paddingHorizontal: 32, borderRadius: 12 },
  backText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});