// components/ValidationModal.tsx

import React from 'react';
import { 
  View, 
  Text, 
  Modal, 
  ActivityIndicator, 
  StyleSheet, 
  TouchableOpacity
} from 'react-native';
import { colors } from '@/constants/colors';
import { Check, X } from 'lucide-react-native';

type Props = {
  visible: boolean;
  status: 'validating' | 'valid' | 'invalid';
  message: string;
  onClose: () => void;
};

export default function ValidationModal({ visible, status, message, onClose }: Props) {
  
  const getStatusConfig = () => {
    switch (status) {
      case 'validating':
        return {
          icon: <ActivityIndicator size={32} color={colors.primary} />,
          title: 'Validation...',
          color: colors.primary,
          backgroundColor: colors.primary,
          showButton: false,
        };
      case 'valid':
        return {
          icon: <Check size={32} color="#fff" strokeWidth={3} />,
          title: 'Ticket Valide',
          color: colors.success,
          backgroundColor: colors.success,
          showButton: true,
        };
      case 'invalid':
        return {
          icon: <X size={32} color="#fff" strokeWidth={3} />,
          title: 'Ticket Invalide', 
          color: colors.error,
          backgroundColor: colors.error,
          showButton: true,
        };
      default:
        return {
          icon: <ActivityIndicator size={32} color={colors.primary} />,
          title: 'Validation...',
          color: colors.primary,
          showButton: false,
        };
    }
  };

  const config = getStatusConfig();

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={config.showButton ? onClose : undefined}
    >
      <View style={styles.overlay}>
        <View style={[
          styles.container, 
          { 
            backgroundColor: status !== 'validating' ? config.backgroundColor : colors.white,
            borderColor: config.color 
          }
        ]}>
          
          <View style={[
            styles.iconContainer, 
            { backgroundColor: status === 'validating' ? `${config.color}15` : 'rgba(255,255,255,0.2)' }
          ]}>
            {config.icon}
          </View>

          <Text style={[
            styles.title, 
            { color: status !== 'validating' ? colors.white : colors.text }
          ]}>
            {config.title}
          </Text>
          
          <Text style={[
            styles.message, 
            { color: status !== 'validating' ? 'rgba(255,255,255,0.9)' : colors.textSecondary }
          ]}>
            {message}
          </Text>

          {config.showButton && (
            <TouchableOpacity
              style={[styles.button, { backgroundColor: 'rgba(255,255,255,0.2)', borderColor: 'rgba(255,255,255,0.3)' }]}
              onPress={onClose}
            >
              <Text style={[styles.buttonText, { color: colors.white }]}>OK</Text>
            </TouchableOpacity>
          )}

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    width: '100%',
    maxWidth: 300,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 2,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 18,
  },
  button: {
    width: '100%',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '500',
  },
});