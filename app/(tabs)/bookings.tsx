import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { Calendar, Clock, Users } from 'lucide-react-native';
import { supabase } from '@/services/supabase';
import { useAuth } from '@/context/AuthContext';

export default function BookingsScreen() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;

    const fetchBookings = async () => {
      try {
        const { data, error } = await supabase
          .from('bookings')
          .select('*')
          .eq('userId', user.id)
          .order('createdAt', { ascending: false });

        if (!error && data) {
          setBookings(data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.restaurantImage }} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.restaurantName}>{item.restaurantName}</Text>
        <View style={styles.infoRow}><Calendar size={14} color={Colors.textSecondary} /><Text style={styles.infoText}>{item.date}</Text></View>
        <View style={styles.infoRow}><Clock size={14} color={Colors.textSecondary} /><Text style={styles.infoText}>{item.time}</Text></View>
        <View style={styles.infoRow}><Users size={14} color={Colors.textSecondary} /><Text style={styles.infoText}>{item.partySize} kishi</Text></View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mening Bronlarim</Text>
      {loading ? (
        <ActivityIndicator size="large" color={Colors.primary} />
      ) : bookings.length > 0 ? (
        <FlatList
          data={bookings}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Hozircha bronlar yo'q</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, paddingTop: 60 },
  title: { ...Typography.h1, paddingHorizontal: Spacing.lg, marginBottom: 20 },
  list: { paddingHorizontal: Spacing.lg },
  card: { flexDirection: 'row', backgroundColor: Colors.surface, borderRadius: 20, marginBottom: 16, overflow: 'hidden' },
  image: { width: 100, height: 100 },
  details: { flex: 1, padding: 12, justifyContent: 'center', gap: 4 },
  restaurantName: { ...Typography.h3, fontSize: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  infoText: { fontSize: 12, color: Colors.textSecondary },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: Colors.textSecondary },
});
