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
  RefreshControl,
  Modal,
  Dimensions,
  Image
} from 'react-native';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { Search, MapPin, Sparkles, WifiOff, ChevronDown, Navigation, X, Crosshair } from 'lucide-react-native';
import RestaurantCard from '@/components/RestaurantCard';
import { getRestaurants, Restaurant } from '@/services/data';
import { useRouter } from 'expo-router';

const { height, width } = Dimensions.get('window');

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState('Chilonzor, Toshkent');
  const [mapVisible, setMapVisible] = useState(false);
  const router = useRouter();

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getRestaurants();
      if (!data || data.length === 0) {
        setError('Ma\'lumotlar topilmadi.');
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

  const popularAreas = [
    { name: 'Chilonzor', lat: 1, long: 1 },
    { name: 'Yunusobod', lat: 2, long: 2 },
    { name: 'Markaz', lat: 3, long: 3 },
    { name: 'Mirzo Ulug\'bek', lat: 4, long: 4 },
  ];

  const selectArea = (name: string) => {
    setLocation(name + ', Toshkent');
    setMapVisible(false);
  };

  const filteredRestaurants = restaurants.filter(r => 
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.cuisine.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <ScrollView 
        stickyHeaderIndices={[1]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadData(); }} tintColor={Colors.primary} />}
      >
        {/* Top Location Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.locationSelector} onPress={() => setMapVisible(true)}>
            <View style={styles.locationIconBg}>
              <Navigation size={16} color={Colors.primary} fill={Colors.primary} />
            </View>
            <View>
              <Text style={styles.locationLabel}>Sizning manzilingiz</Text>
              <View style={styles.locationRow}>
                <Text style={styles.locationText}>{location}</Text>
                <ChevronDown size={16} color={Colors.textSecondary} />
              </View>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.aiButton} onPress={() => router.push('/ai-recommendation')}>
            <Sparkles size={18} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Search size={20} color={Colors.textSecondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Restoran yoki taomni qidiring..."
              placeholderTextColor={Colors.textSecondary}
              value={search}
              onChangeText={setSearch}
            />
          </View>
        </View>

        {/* Content */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Sizga yaqin restoranlar</Text>
            <Text style={styles.nearbyCount}>{filteredRestaurants.length} ta</Text>
          </View>
          
          {loading ? (
            <ActivityIndicator size="large" color={Colors.primary} style={{ marginTop: 40 }} />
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

      {/* MAP MODAL (Full Screen from Top) */}
      <Modal visible={mapVisible} animationType="slide" transparent={false}>
        <View style={styles.mapContainer}>
          {/* Mock Map Background */}
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1200' }} 
            style={styles.mapImage}
            blurRadius={2}
          />
          
          <View style={styles.mapOverlay}>
            <View style={styles.mapHeader}>
              <TouchableOpacity style={styles.closeBtn} onPress={() => setMapVisible(false)}>
                <X size={24} color="#fff" />
              </TouchableOpacity>
              <Text style={styles.mapHeaderTitle}>Manzilni belgilang</Text>
              <View style={{ width: 44 }} />
            </View>

            {/* Visual Center Marker */}
            <View style={styles.markerContainer}>
              <View style={styles.markerPointer}>
                <View style={styles.markerCircle}>
                  <MapPin size={32} color={Colors.primary} fill={Colors.primary} />
                </View>
                <View style={styles.markerShadow} />
              </View>
            </View>

            {/* Bottom Panel */}
            <View style={styles.mapBottomPanel}>
              <Text style={styles.selectedLocationTitle}>Tanlangan hudud:</Text>
              <Text style={styles.selectedLocationName}>{location}</Text>
              
              <Text style={styles.quickPickTitle}>Tezkor tanlash:</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.areaScroll}>
                {popularAreas.map((area) => (
                  <TouchableOpacity 
                    key={area.name} 
                    style={styles.areaBtn}
                    onPress={() => selectArea(area.name)}
                  >
                    <Text style={styles.areaBtnText}>{area.name}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <TouchableOpacity style={styles.applyBtn} onPress={() => setMapVisible(false)}>
                <Text style={styles.applyBtnText}>Shu yerni belgilash</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  topBar: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  locationSelector: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  locationIconBg: { width: 36, height: 36, borderRadius: 12, backgroundColor: 'rgba(255, 75, 58, 0.1)', justifyContent: 'center', alignItems: 'center' },
  locationLabel: { color: Colors.textSecondary, fontSize: 11, fontWeight: '500' },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  locationText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  aiButton: { width: 44, height: 44, borderRadius: 14, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  searchSection: { paddingHorizontal: Spacing.lg, paddingVertical: 10, backgroundColor: Colors.background },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, paddingHorizontal: 16, height: 56, borderRadius: 18, gap: 12, borderWidth: 1, borderColor: Colors.border },
  searchInput: { flex: 1, color: Colors.text, fontSize: 15, outlineStyle: 'none' } as any,
  section: { marginTop: Spacing.lg },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, marginBottom: 16 },
  sectionTitle: { ...Typography.h3, fontSize: 18 },
  nearbyCount: { color: Colors.primary, fontSize: 12, fontWeight: 'bold', backgroundColor: 'rgba(255, 75, 58, 0.1)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  restaurantGrid: { paddingHorizontal: Spacing.lg, gap: Spacing.md },
  // MAP MODAL STYLES
  mapContainer: { flex: 1, backgroundColor: '#000' },
  mapImage: { ...StyleSheet.absoluteFillObject, opacity: 0.6 },
  mapOverlay: { flex: 1, justifyContent: 'space-between' },
  mapHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 60, paddingHorizontal: 20 },
  closeBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  mapHeaderTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  markerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  markerPointer: { alignItems: 'center' },
  markerCircle: { backgroundColor: 'rgba(255, 75, 58, 0.2)', padding: 12, borderRadius: 100, borderWidth: 2, borderColor: Colors.primary },
  markerShadow: { width: 10, height: 4, backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 5, marginTop: 4 },
  mapBottomPanel: { backgroundColor: '#1E293B', borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 24, paddingBottom: 40 },
  selectedLocationTitle: { color: Colors.textSecondary, fontSize: 12, marginBottom: 4 },
  selectedLocationName: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  quickPickTitle: { color: Colors.textSecondary, fontSize: 12, marginBottom: 12 },
  areaScroll: { marginHorizontal: -24, paddingHorizontal: 24, marginBottom: 24 },
  areaBtn: { backgroundColor: 'rgba(255,255,255,0.05)', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12, marginRight: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  areaBtnText: { color: '#fff', fontWeight: '600' },
  applyBtn: { backgroundColor: Colors.primary, height: 60, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  applyBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
