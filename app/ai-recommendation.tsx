import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { Send, Sparkles, X } from 'lucide-react-native';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { getAIRecommendations } from '@/services/ai';
import { RestaurantCard } from '@/components/RestaurantCard';
import { Restaurant } from '@/services/data';
import { useRouter } from 'expo-router';

export default function AIRecommendation() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const recommendations = await getAIRecommendations(query);
    setResults(recommendations);
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTitleRow}>
          <Sparkles size={24} color={Colors.primary} />
          <Text style={styles.title}>AI Assistant</Text>
        </View>
        <TouchableOpacity onPress={() => router.back()}>
          <X size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {!results.length && !loading && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>What are you craving today?</Text>
            <Text style={styles.emptySubtitle}>Try "Romantic dinner with a view" or "Best budget family sushi"</Text>
          </View>
        )}

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.primary} />
            <Text style={styles.loadingText}>Finding the perfect tables for you...</Text>
          </View>
        ) : (
          results.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))
        )}
      </ScrollView>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
      >
        <View style={styles.inputWrapper}>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Tell me what you're looking for..."
              placeholderTextColor={Colors.textSecondary}
              value={query}
              onChangeText={setQuery}
              onSubmitEditing={handleSearch}
            />
            <TouchableOpacity style={styles.sendButton} onPress={handleSearch}>
              <Send size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    ...Typography.h2,
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingBottom: 100,
  },
  emptyState: {
    marginTop: 100,
    alignItems: 'center',
  },
  emptyTitle: {
    ...Typography.h2,
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  loadingContainer: {
    marginTop: 100,
    alignItems: 'center',
    gap: 16,
  },
  emptyText: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  loadingText: {
    color: Colors.textSecondary,
    fontSize: 16,
  },
  inputWrapper: {
    padding: Spacing.lg,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 25,
    paddingLeft: 20,
    paddingRight: 5,
    height: 50,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 75, 58, 0.2)',
  },
  input: {
    flex: 1,
    color: Colors.text,
    fontSize: 16,
  },
  errorText: {
    ...Typography.h2,
  },
  sendButton: {
    width: 40,
    height: 40,
    backgroundColor: Colors.primary,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
