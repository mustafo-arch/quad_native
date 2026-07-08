// app/_layout.tsx
import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useAuthStore } from '../src/store/authStore';
import { ActivityIndicator, View, StyleSheet } from 'react-native';

export default function RootLayout() {
  const { isAuthenticated, isLoading, initialize } = useAuthStore();
  const segments = useSegments();
  const router = useRouter();

  // Ilova yuklanganda auth holatini tekshirish
  useEffect(() => {
    initialize();
  }, []);

  // Auth holati o'zgarganda navigatsiya qilish
  useEffect(() => {
    if (!isLoading) {
      const inAuthGroup = segments[0] === '(app)'; // Login ekrani (app) guruhida

      if (!isAuthenticated && !inAuthGroup) {
        // Agar login qilmagan bo'lsa va login ekranida bo'lmasa -> Login ga yuborish
        router.replace('/(app)/login');
      } else if (isAuthenticated && inAuthGroup) {
        // Agar login qilgan bo'lsa va login ekranida bo'lsa -> Tabs ga yuborish
        router.replace('/(tabs)');
      }
    }
  }, [isAuthenticated, isLoading, segments]);

  // Yuklanayotganda loading ko'rsatish
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B35" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Login ekrani uchun alohida stack */}
      <Stack.Screen name="(app)" options={{ headerShown: false }} />
      
      {/* Asosiy tablar uchun stack */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
});