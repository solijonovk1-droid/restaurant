import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  ScrollView
} from 'react-native';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { Mail, Lock, User as UserIcon, ChevronRight, UserCircle2, Store } from 'lucide-react-native';
import { Link, useRouter } from 'expo-router';
import { supabase } from '@/services/supabase';
import { useAlert } from '@/context/AlertContext';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'customer' | 'restaurant'>('customer');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { showAlert } = useAlert();

  const handleRegister = async () => {
    if (!name || !email || !password) {
      showAlert({ type: 'info', message: 'Iltimos, barcha maydonlarni to\'ldiring' });
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { 
          data: { 
            full_name: name,
            role: role 
          } 
        }
      });
      if (error) throw error;
      
      showAlert({ 
        type: 'success', 
        title: 'Muvaffaqiyatli!', 
        message: 'Hisobingiz yaratildi. Endi kirishingiz mumkin.',
        onConfirm: () => router.replace('/(tabs)')
      });
    } catch (error: any) {
      showAlert({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <View style={styles.content}>
            <View style={styles.header}>
              <Text style={styles.title}>Hisob Yaratish</Text>
              <Text style={styles.subtitle}>TableBook AI'ga qo'shiling</Text>
            </View>

            <View style={styles.roleSelector}>
              <TouchableOpacity 
                style={[styles.roleBtn, role === 'customer' && styles.roleBtnActive]}
                onPress={() => setRole('customer')}
              >
                <UserCircle2 size={24} color={role === 'customer' ? '#fff' : Colors.textSecondary} />
                <Text style={[styles.roleBtnText, role === 'customer' && styles.roleBtnTextActive]}>Mijoz</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.roleBtn, role === 'restaurant' && styles.roleBtnActive]}
                onPress={() => setRole('restaurant')}
              >
                <Store size={24} color={role === 'restaurant' ? '#fff' : Colors.textSecondary} />
                <Text style={[styles.roleBtnText, role === 'restaurant' && styles.roleBtnTextActive]}>Restoran</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.form}>
              <View style={styles.inputContainer}>
                <UserIcon size={20} color={Colors.textSecondary} />
                <TextInput
                  style={styles.input}
                  placeholder="To'liq Ism-Sharif"
                  placeholderTextColor={Colors.textSecondary}
                  value={name}
                  onChangeText={setName}
                />
              </View>
              <View style={styles.inputContainer}>
                <Mail size={20} color={Colors.textSecondary} />
                <TextInput
                  style={styles.input}
                  placeholder="Email"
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

              <TouchableOpacity style={styles.registerButton} onPress={handleRegister} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <><Text style={styles.registerButtonText}>Ro'yxatdan o'tish</Text><ChevronRight size={20} color="#fff" /></>}
              </TouchableOpacity>
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Hisobingiz bormi? </Text>
              <Link href="/(auth)/login" asChild>
                <TouchableOpacity><Text style={styles.linkText}>Kirish</Text></TouchableOpacity>
              </Link>
            </View>
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  keyboardView: { flex: 1 },
  content: { flex: 1, padding: Spacing.lg, justifyContent: 'center', maxWidth: 500, alignSelf: 'center', width: '100%' },
  header: { marginBottom: Spacing.xl },
  title: { ...Typography.h1, fontSize: 36, marginBottom: 8 },
  subtitle: { ...Typography.body, color: Colors.textSecondary },
  roleSelector: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  roleBtn: { flex: 1, flexDirection: 'row', height: 56, backgroundColor: Colors.surface, borderRadius: 16, justifyContent: 'center', alignItems: 'center', gap: 8, borderWidth: 1, borderColor: Colors.border },
  roleBtnActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  roleBtnText: { color: Colors.textSecondary, fontWeight: '600' },
  roleBtnTextActive: { color: '#fff' },
  form: { gap: Spacing.md },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, paddingHorizontal: 16, height: 60, borderRadius: 16, gap: 12 },
  input: { flex: 1, color: Colors.text, fontSize: 16, outlineStyle: 'none' } as any,
  registerButton: { flexDirection: 'row', backgroundColor: Colors.primary, height: 60, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginTop: Spacing.md, gap: 8 },
  registerButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: Spacing.xl },
  footerText: { color: Colors.textSecondary },
  linkText: { color: Colors.primary, fontWeight: 'bold' },
});
