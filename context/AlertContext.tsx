import React, { createContext, useContext, useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { Colors } from '@/constants/theme';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react-native';

interface AlertOptions {
  title?: string;
  message: string;
  type?: 'error' | 'success' | 'info';
  onConfirm?: () => void;
}

interface AlertContextType {
  showAlert: (options: AlertOptions) => void;
  hideAlert: () => void;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export function AlertProvider({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [options, setOptions] = useState<AlertOptions | null>(null);

  const showAlert = (opt: AlertOptions) => {
    setOptions(opt);
    setVisible(true);
  };

  const hideAlert = () => {
    setVisible(false);
    if (options?.onConfirm) options.onConfirm();
  };

  return (
    <AlertContext.Provider value={{ showAlert, hideAlert }}>
      {children}
      <Modal
        transparent
        visible={visible}
        animationType="fade"
        onRequestClose={hideAlert}
      >
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <View style={[styles.iconContainer, { backgroundColor: options?.type === 'error' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)' }]}>
              {options?.type === 'error' ? (
                <AlertCircle size={32} color="#ef4444" />
              ) : options?.type === 'success' ? (
                <CheckCircle2 size={32} color="#10b981" />
              ) : (
                <Info size={32} color={Colors.primary} />
              )}
            </View>
            
            <Text style={styles.title}>{options?.title || (options?.type === 'error' ? 'Xatolik' : 'Ma\'lumot')}</Text>
            <Text style={styles.message}>{options?.message}</Text>
            
            <TouchableOpacity style={styles.button} onPress={hideAlert}>
              <Text style={styles.buttonText}>Tushunarli</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </AlertContext.Provider>
  );
}

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) throw new Error('useAlert must be used within AlertProvider');
  return context;
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: '#1E293B',
    borderRadius: 24,
    padding: 24,
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  message: {
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 14,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
