import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { LogOut, ChevronRight, User as UserIcon, Database, LayoutDashboard, ShieldCheck } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { supabase } from '@/services/supabase';
import { MOCK_RESTAURANTS } from '@/services/data';
import { useAlert } from '@/context/AlertContext';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { showAlert } = useAlert();

  // Role check: Only show if user has 'restaurant' or 'admin' role in metadata
  const isRestaurantOwner = user?.user_metadata?.role === 'restaurant';
  const isAdmin = user?.user_metadata?.role === 'admin' || user?.email === 'solijonovk1@gmail.com'; // Adding your email as admin for testing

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
        <View style={styles.userInfo}>
          <Text style={styles.name}>{user?.user_metadata?.full_name || 'Foydalanuvchi'}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>{isRestaurantOwner ? 'Restoran Egasi' : isAdmin ? 'Admin' : 'Mijoz'}</Text>
          </View>
        </View>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Boshqaruv</Text>
        
        {/* ONLY VISIBLE TO RESTAURANT OWNERS OR ADMINS */}
        {(isRestaurantOwner || isAdmin) && (
          <TouchableOpacity style={styles.adminCard} onPress={() => router.push('/admin')}>
            <View style={styles.adminIcon}>
              <LayoutDashboard size={24} color="#fff" />
            </View>
            <View style={styles.adminTextContainer}>
              <Text style={styles.adminTitle}>Restoran Paneli</Text>
              <Text style={styles.adminSubtitle}>Buyurtmalarni boshqarish</Text>
            </View>
            <ChevronRight size={20} color={Colors.textSecondary} />
          </TouchableOpacity>
        )}

        {isAdmin && (
          <TouchableOpacity style={styles.menuItem} onPress={seedDatabase} disabled={loading}>
            <View style={styles.menuLeft}>
              <Database size={22} color={Colors.primary} />
              <Text style={styles.menuText}>Bazani Seeding qilish (Admin)</Text>
            </View>
            {loading ? <ActivityIndicator size="small" color={Colors.primary} /> : <ChevronRight size={20} color={Colors.textSecondary} />}
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuLeft}>
            <ShieldCheck size={22} color={Colors.textSecondary} />
            <Text style={styles.menuText}>Xavfsizlik Sozlamalari</Text>
          </View>
          <ChevronRight size={20} color={Colors.textSecondary} />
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
  userInfo: { alignItems: 'center', gap: 6, marginBottom: 4 },
  roleBadge: { backgroundColor: 'rgba(255, 75, 58, 0.1)', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 8, borderWidth: 1, borderColor: 'rgba(255, 75, 58, 0.2)' },
  roleText: { color: Colors.primary, fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase' },
  name: { ...Typography.h2, fontSize: 20 },
  email: { color: Colors.textSecondary, fontSize: 13 },
  section: { marginTop: 24, paddingHorizontal: Spacing.lg },
  sectionTitle: { fontSize: 13, color: Colors.textSecondary, marginBottom: 12, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 },
  adminCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 75, 58, 0.05)',
    padding: 20,
    borderRadius: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 75, 58, 0.3)',
  },
  adminIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  adminTextContainer: { flex: 1 },
  adminTitle: { color: '#fff', fontSize: 17, fontWeight: 'bold' },
  adminSubtitle: { color: Colors.textSecondary, fontSize: 12, marginTop: 2 },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: Colors.surface, padding: 18, borderRadius: 16, marginBottom: 8 },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  menuText: { color: Colors.text, fontWeight: '600' },
  footer: { paddingVertical: 40, alignItems: 'center' },
  version: { color: Colors.textSecondary, fontSize: 12 },
});
