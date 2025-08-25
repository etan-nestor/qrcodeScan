import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { colors } from '@/constants/colors';
import { globalStyles } from '@/constants/styles';

type HistoryItemModalProps = {
  visible: boolean;
  item: {
    id?: string;
    data?: string;
    displayName?: string;
    rawData?: string;
    date?: string;
    isValid?: boolean;
  } | null;
  onClose: () => void;
};

const HistoryItemModal = ({ visible, item, onClose }: HistoryItemModalProps) => {
  if (!item || !item.rawData) return null;

  // Parse les données du ticket selon le format attendu par votre service
  const parseTicketInfo = (rawData: string) => {
    const parts = rawData.split('|');
    
    // Gestion de différents formats de données
    if (parts.length >= 7) {
      // Format complet : numero|dateEmission|dateScan|dateFinValidite|peage|montant|trajets
      return {
        numero: parts[0] || 'N/A',
        emission: parts[1] ? new Date(parts[1]).toLocaleString('fr-FR') : 'N/A',
        validite: parts[3] ? `Jusqu'au ${new Date(parts[3]).toLocaleDateString('fr-FR')}` : 'N/A',
        peage: parts[4] || 'N/A',
        montant: parts[5] ? `${Number(parts[5]).toLocaleString('fr-FR')} FCFA` : 'N/A',
        trajets: parts[6] ? parts[6].replace(/,/g, ' → ') : 'N/A'
      };
    } else if (parts.length >= 6) {
      // Format simplifié : numero|dateEmission|dateFinValidite|peage|montant|trajets
      return {
        numero: parts[0] || 'N/A',
        emission: parts[1] ? new Date(parts[1]).toLocaleString('fr-FR') : 'N/A',
        validite: parts[2] ? `Jusqu'au ${new Date(parts[2]).toLocaleDateString('fr-FR')}` : 'N/A',
        peage: parts[3] || 'N/A',
        montant: parts[4] ? `${Number(parts[4]).toLocaleString('fr-FR')} FCFA` : 'N/A',
        trajets: parts[5] ? parts[5].replace(/,/g, ' → ') : 'N/A'
      };
    } else {
      // Format minimal ou données brutes
      return {
        numero: parts[0] || 'Données brutes',
        emission: 'Format non reconnu',
        validite: 'N/A',
        peage: 'N/A',
        montant: 'N/A',
        trajets: rawData.length > 50 ? rawData.substring(0, 50) + '...' : rawData
      };
    }
  };

  const ticketInfo = parseTicketInfo(item.rawData);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>
            {item.displayName || 'Détails du ticket'}
          </Text>
          
          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Numéro:</Text>
              <Text style={styles.infoValue}>{ticketInfo.numero}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Émis le:</Text>
              <Text style={styles.infoValue}>{ticketInfo.emission}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Validité:</Text>
              <Text style={styles.infoValue}>{ticketInfo.validite}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Péage:</Text>
              <Text style={styles.infoValue}>{ticketInfo.peage}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Montant:</Text>
              <Text style={styles.infoValue}>{ticketInfo.montant}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Trajet:</Text>
              <Text style={styles.infoValue}>{ticketInfo.trajets}</Text>
            </View>
          </View>
          
          {item.date && (
            <View style={styles.scanInfo}>
              <Text style={styles.scanLabel}>Scanné le:</Text>
              <Text style={styles.scanValue}>
                {new Date(item.date).toLocaleString('fr-FR')}
              </Text>
            </View>
          )}
          
          <View style={styles.statusContainer}>
            <Text style={styles.statusLabel}>Statut:</Text>
            <Text style={[
              styles.statusValue,
              { color: item.isValid ? colors.success : colors.error }
            ]}>
              {item.isValid ? 'Valide' : 'Invalide'}
            </Text>
          </View>
          
          <TouchableOpacity
            style={styles.modalCloseButton}
            onPress={onClose}
          >
            <Text style={styles.modalCloseButtonText}>Fermer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 24,
    ...globalStyles.shadowLg,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  infoSection: {
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
    paddingVertical: 4,
  },
  infoLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.textSecondary,
    flex: 1,
    marginRight: 12,
  },
  infoValue: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '600',
    flex: 2,
    textAlign: 'right',
  },
  scanInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#f0f0f0',
    marginBottom: 16,
  },
  scanLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  scanValue: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '600',
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    marginBottom: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
  },
  statusLabel: {
    fontSize: 16,
    color: colors.textSecondary,
    fontWeight: '500',
    marginRight: 8,
  },
  statusValue: {
    fontSize: 16,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  modalCloseButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    ...globalStyles.shadowSm,
  },
  modalCloseButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HistoryItemModal;