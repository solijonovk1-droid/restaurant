import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { LogOut, ChevronRight, User as UserIcon, Database } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { supabase } from '@/services/supabase';
import { MOCK_RESTAURANTS } from '@/services/data';
import { useAlert } from '@/context/AlertContext';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { showAlert } = useAlert();

  const handleSignOut = async () => {
    await signOut();
    router.replace('/(auth)/login');
  };

  const seedDatabase = async () => {
    setLoading(true);
    try {
      const { error: checkError } = await supabase.from('restaurants').select('id').limit(1);
      if (checkError) throw new Error('Jadval topilmadi! Supabase sozlamalarini tekshiring.');

      const dataToInsert = MOCK_RESTAURANTS.map(r => ({
        name: r.name,
        image: r.image,
        logo: r.logo,
        rating: r.rating,
        price_range: r.priceRange,
        cuisine: r.cuisine,
        address: r.address,
        distance: r.distance,
        description: r.description,
        menu: r.menu
      }));

      const { error } = await supabase.from('restaurants').insert(dataToInsert);
      if (error) throw error;
      
      showAlert({ type: 'success', message: 'Ma\'lumotlar muvaffaqiyatli yuklandi!' });
    } catch (e: any) {
      showAlert({ type: 'error', message: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <UserIcon size={40} color={Colors.text} />
        </View>
        <Text style={styles.name}>{user?.user_metadata?.full_name || 'Foydalanuvchi'}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ma'lumotlar Bazasi</Text>
        <TouchableOpacity style={styles.menuItem} onPress={seedDatabase} disabled={loading}>
          <View style={styles.menuLeft}>
            <Database size={22} color={Colors.primary} />
            <Text style={styles.menuText}>Bazani restoranlar bilan to'ldirish</Text>
          </View>
          {loading ? <ActivityIndicator size="small" color={Colors.primary} /> : <ChevronRight size={20} color={Colors.textSecondary} />}
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Hisob</Text>
        <TouchableOpacity style={styles.menuItem} onPress={handleSignOut}>
          <View style={styles.menuLeft}>
            <LogOut size={22} color={Colors.error} />
            <Text style={[styles.menuText, { color: Colors.error }]}>Chiqish</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.version}>TableBook AI v1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { alignItems: 'center', paddingVertical: 40, backgroundColor: Colors.surface, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  avatarContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.surfaceLight, justifyContent: 'center', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: Colors.primary },
  name: { ...Typography.h2, fontSize: 20 },
  email: { color: Colors.textSecondary, fontSize: 13 },
  section: { marginTop: 24, paddingHorizontal: Spacing.lg },
  sectionTitle: { fontSize: 14, color: Colors.textSecondary, marginBottom: 12, fontWeight: 'bold' },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: Colors.surface, padding: 16, borderRadius: 16, marginBottom: 8 },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  menuText: { color: Colors.text, fontWeight: '600' },
  footer: { paddingVertical: 40, alignItems: 'center' },
  version: { color: Colors.textSecondary, fontSize: 12 },
});
