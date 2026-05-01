import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  ActivityIndicator,
  RefreshControl,
  Image
} from 'react-native';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { getAllBookings, updateBookingStatus } from '@/services/data';
import { ChevronLeft, Check, X, Calendar, Clock, Users, PieChart, Inbox } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAlert } from '@/context/AlertContext';

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const { showAlert } = useAlert();

  const loadData = async () => {
    try {
      const data = await getAllBookings();
      setBookings(data || []);
    } catch (e: any) {
      console.error(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdate = async (id: string, status: 'confirmed' | 'declined') => {
    try {
      await updateBookingStatus(id, status);
      showAlert({ type: 'success', message: `Bron holati "${status === 'confirmed' ? 'Tasdiqlandi' : 'Rad etildi'}" ga o'zgartirildi` });
      loadData();
    } catch (e: any) {
      showAlert({ type: 'error', message: e.message });
    }
  };

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending' || b.status === 'upcoming').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ChevronLeft color="#fff" size={24} />
        </TouchableOpacity>
        <Text style={styles.title}>Restoran Paneli</Text>
      </View>

      <ScrollView 
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadData(); }} tintColor={Colors.primary} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats Cards */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { borderLeftColor: Colors.primary }]}>
            <Text style={styles.statVal}>{stats.total}</Text>
            <Text style={styles.statLabel}>Jami Bron</Text>
          </View>
          <View style={[styles.statCard, { borderLeftColor: '#f59e0b' }]}>
            <Text style={styles.statVal}>{stats.pending}</Text>
            <Text style={styles.statLabel}>Kutilmoqda</Text>
          </View>
          <View style={[styles.statCard, { borderLeftColor: '#10b981' }]}>
            <Text style={styles.statVal}>{stats.confirmed}</Text>
            <Text style={styles.statLabel}>Tasdiqlandi</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Oxirgi Buyurtmalar</Text>
          
          {loading ? (
            <ActivityIndicator size="large" color={Colors.primary} style={{ marginTop: 40 }} />
          ) : bookings.length === 0 ? (
            <View style={styles.empty}>
              <Inbox size={48} color={Colors.textSecondary} />
              <Text style={styles.emptyText}>Hozircha buyurtmalar yo'q</Text>
            </View>
          ) : (
            bookings.map((booking) => (
              <View key={booking.id} style={styles.bookingCard}>
                <View style={styles.cardHeader}>
                  <View style={styles.restaurantInfo}>
                    <Text style={styles.clientName}>{booking.restaurant_name}</Text>
                    <Text style={styles.timeAgo}>{new Date(booking.created_at).toLocaleDateString()}</Text>
                  </View>
                  <View style={[styles.statusBadge, { 
                    backgroundColor: booking.status === 'confirmed' ? 'rgba(16, 185, 129, 0.1)' : 
                                    booking.status === 'declined' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)'
                  }]}>
                    <Text style={[styles.statusText, { 
                      color: booking.status === 'confirmed' ? '#10b981' : 
                             booking.status === 'declined' ? '#ef4444' : '#f59e0b'
                    }]}>
                      {booking.status === 'confirmed' ? 'Tasdiqlandi' : 
                       booking.status === 'declined' ? 'Rad etildi' : 'Kutilmoqda'}
                    </Text>
                  </View>
                </View>

                <View style={styles.cardContent}>
                  <View style={styles.infoRow}>
                    <Calendar size={16} color={Colors.textSecondary} />
                    <Text style={styles.infoText}>{booking.date}</Text>
                    <Clock size={16} color={Colors.textSecondary} style={{ marginLeft: 16 }} />
                    <Text style={styles.infoText}>{booking.time}</Text>
                    <Users size={16} color={Colors.textSecondary} style={{ marginLeft: 16 }} />
                    <Text style={styles.infoText}>{booking.party_size} kishi</Text>
                  </View>
                </View>

                {booking.status !== 'confirmed' && booking.status !== 'declined' && (
                  <View style={styles.cardActions}>
                    <TouchableOpacity 
                      style={[styles.actionBtn, styles.declineBtn]}
                      onPress={() => handleUpdate(booking.id, 'declined')}
                    >
                      <X size={18} color="#ef4444" />
                      <Text style={styles.declineText}>Rad etish</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[styles.actionBtn, styles.acceptBtn]}
                      onPress={() => handleUpdate(booking.id, 'confirmed')}
                    >
                      <Check size={18} color="#fff" />
                      <Text style={styles.acceptText}>Tasdiqlash</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ))
          )}
        </View>
        
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { 
    paddingTop: 60, 
    paddingHorizontal: 20, 
    paddingBottom: 20, 
    flexDirection: 'row', 
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border
  },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surfaceLight, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  title: { ...Typography.h1, fontSize: 24 },
  statsRow: { flexDirection: 'row', padding: 20, gap: 12 },
  statCard: { flex: 1, backgroundColor: Colors.surface, padding: 16, borderRadius: 20, borderLeftWidth: 4 },
  statVal: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  statLabel: { color: Colors.textSecondary, fontSize: 12, marginTop: 4 },
  section: { paddingHorizontal: 20, marginTop: 10 },
  sectionTitle: { ...Typography.h3, marginBottom: 16 },
  bookingCard: { backgroundColor: Colors.surface, borderRadius: 24, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: Colors.border },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  restaurantInfo: { gap: 4 },
  clientName: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  timeAgo: { color: Colors.textSecondary, fontSize: 12 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  statusText: { fontSize: 11, fontWeight: 'bold' },
  cardContent: { marginBottom: 20 },
  infoRow: { flexDirection: 'row', alignItems: 'center' },
  infoText: { color: '#fff', fontSize: 14, marginLeft: 6 },
  cardActions: { flexDirection: 'row', gap: 12 },
  actionBtn: { flex: 1, height: 48, borderRadius: 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  declineBtn: { backgroundColor: 'rgba(239, 68, 68, 0.1)', borderWidth: 1, borderColor: 'rgba(239, 68, 68, 0.2)' },
  acceptBtn: { backgroundColor: Colors.primary },
  declineText: { color: '#ef4444', fontWeight: 'bold' },
  acceptText: { color: '#fff', fontWeight: 'bold' },
  empty: { alignItems: 'center', marginTop: 60, gap: 12 },
  emptyText: { color: Colors.textSecondary }
});
