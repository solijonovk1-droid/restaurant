import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, ActivityIndicator, RefreshControl } from 'react-native';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/services/supabase';
import { Calendar, Clock, Users } from 'lucide-react-native';

export default function BookingsScreen() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchBookings = async () => {
    if (!user) return;
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBookings(data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchBookings();
  };

  if (!user) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Bronlaringizni ko'rish uchun tizimga kiring</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mening Bronlarim</Text>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />}
      >
        {loading ? (
          <ActivityIndicator color={Colors.primary} size="large" style={{ marginTop: 50 }} />
        ) : bookings.length === 0 ? (
          <Text style={styles.emptyText}>Sizda hali bronlar mavjud emas</Text>
        ) : (
          bookings.map((booking) => (
            <View key={booking.id} style={styles.card}>
              <Image source={{ uri: booking.restaurant_image }} style={styles.image} />
              <View style={styles.info}>
                <Text style={styles.restaurantName}>{booking.restaurant_name}</Text>
                <View style={styles.row}>
                  <Calendar size={14} color={Colors.textSecondary} />
                  <Text style={styles.details}>{booking.date}</Text>
                  <Clock size={14} color={Colors.textSecondary} style={{ marginLeft: 10 }} />
                  <Text style={styles.details}>{booking.time}</Text>
                </View>
                <View style={styles.row}>
                  <Users size={14} color={Colors.textSecondary} />
                  <Text style={styles.details}>{booking.party_size} kishi</Text>
                  <View style={[styles.statusBadge, { backgroundColor: booking.status === 'upcoming' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(16, 185, 129, 0.2)' }]}>
                    <Text style={[styles.statusText, { color: booking.status === 'upcoming' ? '#3b82f6' : '#10b981' }]}>
                      {booking.status === 'upcoming' ? 'Kutilmoqda' : 'Yakunlandi'}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, paddingTop: 60, paddingHorizontal: Spacing.lg },
  title: { ...Typography.h1, marginBottom: 20 },
  scrollContent: { paddingBottom: 100 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
  message: { color: Colors.textSecondary, textAlign: 'center' },
  emptyText: { color: Colors.textSecondary, textAlign: 'center', marginTop: 50 },
  card: { flexDirection: 'row', backgroundColor: Colors.surface, borderRadius: 20, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: Colors.border },
  image: { width: 80, height: 80, borderRadius: 12 },
  info: { flex: 1, marginLeft: 15, justifyContent: 'center' },
  restaurantName: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  details: { color: Colors.textSecondary, fontSize: 13, marginLeft: 4 },
  statusBadge: { marginLeft: 'auto', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 10, fontWeight: 'bold' }
});
