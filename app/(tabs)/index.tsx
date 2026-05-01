import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  ActivityIndicator,
  Platform,
  RefreshControl
} from 'react-native';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { Search, MapPin, Sparkles, WifiOff } from 'lucide-react-native';
import RestaurantCard from '@/components/RestaurantCard';
import { getRestaurants, Restaurant } from '@/services/data';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getRestaurants();
      if (!data || data.length === 0) {
        setError('Ma\'lumotlar topilmadi. Iltimos, bazani tekshiring.');
      } else {
        setRestaurants(data);
      }
    } catch (e: any) {
      setError('Ulanishda xato: ' + e.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const filteredRestaurants = restaurants.filter(r => 
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.cuisine.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Xush kelibsiz! 👋</Text>
            <Text style={styles.location}>
              <MapPin size={14} color={Colors.primary} /> Toshkent, O'zbekiston
            </Text>
          </View>
          <TouchableOpacity 
            style={styles.aiButton}
            onPress={() => router.push('/ai-recommendation')}
          >
            <Sparkles size={20} color="#fff" />
            <Text style={styles.aiButtonText}>AI Tavsiya</Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Search size={20} color={Colors.textSecondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Restoran yoki oshxonani qidiring..."
              placeholderTextColor={Colors.textSecondary}
              value={search}
              onChangeText={setSearch}
            />
          </View>
        </View>

        {/* Error or Content */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ommabop Restoranlar</Text>
          
          {loading ? (
            <ActivityIndicator size="large" color={Colors.primary} style={{ marginTop: 40 }} />
          ) : error ? (
            <View style={styles.errorBox}>
              <WifiOff size={40} color={Colors.textSecondary} />
              <Text style={styles.errorText}>{error}</Text>
              <TouchableOpacity style={styles.retryButton} onPress={loadData}>
                <Text style={styles.retryText}>Qayta urinish</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.restaurantGrid}>
              {filteredRestaurants.map((item) => (
                <RestaurantCard key={item.id} restaurant={item} />
              ))}
            </View>
          )}
        </View>
        
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    ...Typography.h2,
    fontSize: 24,
  },
  location: {
    ...Typography.caption,
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  aiButton: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
  },
  aiButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  searchSection: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: 10,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: 16,
    height: 60,
    borderRadius: 20,
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    color: Colors.text,
    fontSize: 16,
  },
  section: {
    marginTop: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h3,
    fontSize: 20,
    paddingHorizontal: Spacing.lg,
    marginBottom: 10,
  },
  restaurantGrid: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  errorBox: {
    alignItems: 'center',
    marginTop: 40,
    padding: 20,
    gap: 12,
  },
  errorText: {
    color: Colors.textSecondary,
    textAlign: 'center',
    fontSize: 14,
  },
  retryButton: {
    backgroundColor: Colors.surfaceLight,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  retryText: {
    color: Colors.text,
    fontWeight: 'bold',
  }
});
