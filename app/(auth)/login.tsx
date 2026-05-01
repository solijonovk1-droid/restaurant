import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from 'react-native';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { Mail, Lock, ChevronRight } from 'lucide-react-native';
import { Link, useRouter } from 'expo-router';
import { supabase } from '@/services/supabase';
import { useAlert } from '@/context/AlertContext';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { showAlert } = useAlert();

  const handleLogin = async () => {
    if (!email || !password) {
      showAlert({ type: 'info', message: 'Iltimos, barcha maydonlarni to\'ldiring' });
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      router.replace('/(tabs)');
    } catch (error: any) {
      let message = error.message;
      if (message.includes('rate limit')) {
        message = 'Email limitiga yetildi. Iltimos, 15 daqiqadan so\'ng urinib ko\'ring yoki boshqa email ishlating.';
      }
      showAlert({ type: 'error', message: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Xush Kelibsiz</Text>
            <Text style={styles.subtitle}>TableBook AI hisobingizga kiring</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <Mail size={20} color={Colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="Email Manzili"
                placeholderTextColor={Colors.textSecondary}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputContainer}>
              <Lock size={20} color={Colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="Parol"
                placeholderTextColor={Colors.textSecondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={loading}>
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Text style={styles.loginButtonText}>Kirish</Text>
                  <ChevronRight size={20} color="#fff" />
                </>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Hisobingiz yo'qmi? </Text>
            <Link href="/(auth)/register" asChild>
              <TouchableOpacity>
                <Text style={styles.linkText}>Ro'yxatdan o'ting</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  keyboardView: { flex: 1 },
  content: { flex: 1, padding: Spacing.lg, justifyContent: 'center', maxWidth: 500, alignSelf: 'center', width: '100%' },
  header: { marginBottom: Spacing.xxl },
  title: { ...Typography.h1, fontSize: 36, marginBottom: 8 },
  subtitle: { ...Typography.body, color: Colors.textSecondary },
  form: { gap: Spacing.md },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, paddingHorizontal: 16, height: 60, borderRadius: 16, gap: 12 },
  input: { flex: 1, color: Colors.text, fontSize: 16, outlineStyle: 'none' } as any,
  loginButton: { flexDirection: 'row', backgroundColor: Colors.primary, height: 60, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginTop: Spacing.md, gap: 8 },
  loginButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: Spacing.xl },
  footerText: { color: Colors.textSecondary },
  linkText: { color: Colors.primary, fontWeight: 'bold' },
});
