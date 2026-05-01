import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions,
  Platform,
  ActivityIndicator
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Star, MapPin, Clock, Users, Calendar, ChevronLeft } from 'lucide-react-native';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { MOCK_RESTAURANTS, createBooking } from '@/services/data';
import { useAuth } from '@/context/AuthContext';
import { LinearGradient } from 'expo-linear-gradient';
import { useAlert } from '@/context/AlertContext';

const { width } = Dimensions.get('window');

export default function RestaurantDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const { showAlert } = useAlert();
  const restaurant = MOCK_RESTAURANTS.find(r => r.id === id);

  const [selectedDate, setSelectedDate] = useState('20 May');
  const [selectedTime, setSelectedTime] = useState('19:30');
  const [partySize, setPartySize] = useState(2);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!restaurant) return <View style={styles.errorContainer}><Text style={styles.errorText}>Restoran topilmadi</Text></View>;

  const handleBook = async () => {
    if (!user) {
      showAlert({ type: 'info', message: 'Iltimos, bron qilish uchun tizimga kiring', onConfirm: () => router.push('/(auth)/login') });
      return;
    }
    setIsSubmitting(true);
    try {
      await createBooking({
        userId: user.id,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        restaurantImage: restaurant.image,
        date: selectedDate,
        time: selectedTime,
        partySize: partySize,
        status: 'upcoming',
      });
      showAlert({ 
        type: 'success', 
        title: 'Muvaffaqiyatli!', 
        message: 'Broningiz qabul qilindi. "Bronlar" sahifasidan ko\'rishingiz mumkin.',
        onConfirm: () => router.replace('/(tabs)/bookings')
      });
    } catch (e: any) {
      showAlert({ type: 'error', message: e.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: restaurant.image }} style={styles.heroImage} />
          <LinearGradient colors={['transparent', 'rgba(15, 23, 42, 0.9)']} style={styles.gradient} />
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}><ChevronLeft size={24} color="#fff" /></TouchableOpacity>
        </View>
        <View style={styles.content}>
          <View style={styles.headerInfo}>
            <View style={styles.titleRow}>
              <Text style={styles.title}>{restaurant.name}</Text>
              <View style={styles.ratingBox}><Star size={16} color={Colors.accent} fill={Colors.accent} /><Text style={styles.ratingText}>{restaurant.rating}</Text></View>
            </View>
            <Text style={styles.cuisine}>{restaurant.cuisine} • {restaurant.priceRange} • {restaurant.distance} km</Text>
            <View style={styles.locationRow}><MapPin size={16} color={Colors.textSecondary} /><Text style={styles.address}>{restaurant.address}</Text></View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Maxsus Taomlar</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.menuScroll}>
              {restaurant.menu?.map(item => (
                <View key={item.id} style={styles.menuCard}>
                  <Image source={{ uri: item.image }} style={styles.menuItemImage} />
                  <Text style={styles.menuItemName}>{item.name}</Text>
                  <Text style={styles.menuItemPrice}>{item.price}</Text>
                </View>
              ))}
            </ScrollView>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Bron Qilish Sozlamalari</Text>
            <View style={styles.bookingOptions}>
              <View style={styles.optionBox}><Calendar size={18} color={Colors.primary} /><Text style={styles.optionText}>{selectedDate}</Text></View>
              <View style={styles.optionBox}><Clock size={18} color={Colors.primary} /><Text style={styles.optionText}>{selectedTime}</Text></View>
              <View style={styles.optionBox}><Users size={18} color={Colors.primary} /><Text style={styles.optionText}>{partySize} Kishi</Text></View>
            </View>
          </View>
          <View style={{ height: 120 }} />
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <TouchableOpacity style={styles.bookButton} onPress={handleBook} disabled={isSubmitting}>
          {isSubmitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.bookButtonText}>Bron qilish</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  imageContainer: { height: 350, position: 'relative' },
  heroImage: { width: '100%', height: '100%' },
  gradient: { ...StyleSheet.absoluteFillObject },
  backButton: { position: 'absolute', top: Platform.OS === 'ios' ? 60 : 40, left: 20, width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  content: { marginTop: -30, padding: Spacing.lg },
  headerInfo: { marginBottom: Spacing.xl },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { ...Typography.h1, fontSize: 28 },
  ratingBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(245, 158, 11, 0.2)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10, gap: 4 },
  ratingText: { color: Colors.accent, fontWeight: 'bold' },
  cuisine: { ...Typography.body, color: Colors.textSecondary, marginBottom: 12 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  address: { color: Colors.textSecondary, fontSize: 14 },
  section: { marginBottom: Spacing.xl },
  sectionTitle: { ...Typography.h3, marginBottom: Spacing.md, color: Colors.text },
  menuScroll: { marginHorizontal: -Spacing.lg, paddingHorizontal: Spacing.lg },
  menuCard: { width: 140, marginRight: 16, backgroundColor: Colors.surface, borderRadius: 16, padding: 8, borderWidth: 1, borderColor: Colors.border },
  menuItemImage: { width: '100%', height: 100, borderRadius: 12, marginBottom: 8 },
  menuItemName: { color: Colors.text, fontSize: 14, fontWeight: '600' },
  menuItemPrice: { color: Colors.primary, fontSize: 12, fontWeight: 'bold', marginTop: 2 },
  bookingOptions: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  optionBox: { flex: 1, backgroundColor: Colors.surface, padding: 12, borderRadius: 12, alignItems: 'center', gap: 6, borderWidth: 1, borderColor: Colors.border },
  optionText: { color: Colors.text, fontSize: 12, fontWeight: '600' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: Spacing.lg, backgroundColor: 'rgba(15, 23, 42, 0.95)', borderTopWidth: 1, borderTopColor: Colors.border },
  bookButton: { backgroundColor: Colors.primary, height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  bookButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { color: '#fff' },
});
