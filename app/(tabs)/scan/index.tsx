// screens/ScanScreen.tsx

import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import Scanner from '@/components/Scanner';
import ValidationModal from '@/components/ValidationModal';
import { useStorage } from '@/hooks/useStorage';
import { validationService } from '@/services/cryptoService';

type ValidationState = 'validating' | 'valid' | 'invalid';

export default function ScanScreen() {
  const [isScanning, setIsScanning] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [validationState, setValidationState] = useState<ValidationState>('validating');
  const [validationMessage, setValidationMessage] = useState('');
  const { saveToHistory, refreshHistory } = useStorage();

  const handleScan = async (qrData: string) => {
    console.log('=== SCAN DÉTECTÉ ===');
    setIsScanning(false);
    setShowModal(true);
    setValidationState('validating');
    setValidationMessage('Vérification en cours...');

    try {
      // Appel au service simplifié
      const result = await validationService.validateTicket(qrData);
      
      console.log('🔍 Résultat:', result);
      
      // Mise à jour de l'état du modal
      setValidationState(result.state);
      setValidationMessage(result.message);

      // Sauvegarde dans l'historique
      await saveToHistory({
        data: `Scan ${Date.now()}`,
        displayName: `Ticket ${new Date().toLocaleString()}`,
        rawData: qrData,
        date: new Date().toISOString(),
        isValid: result.success
      });
      
      await refreshHistory();

      // Auto-fermeture après succès
      if (result.success) {
        setTimeout(() => {
          handleModalClose();
        }, 2000);
      }

    } catch (error) {
      console.error('❌ Erreur:', error);
      setValidationState('invalid');
      setValidationMessage('Erreur lors de la validation');
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setIsScanning(true); // Redémarre le scan
  };

  const startScanning = () => {
    setIsScanning(true);
  };

  const stopScanning = () => {
    setIsScanning(false);
  };

  const handleSaveToHistory = async (data: string) => {
    try {
      await saveToHistory({
        data: `Scan ${Date.now()}`,
        displayName: `Scan ${Date.now()}`,
        rawData: data,
        date: new Date().toISOString(),
        isValid: false
      });
    } catch (error) {
      console.error('Erreur sauvegarde:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Scanner
        isScanning={isScanning}
        onScan={handleScan}
        startScan={startScanning}
        stopScan={stopScanning}
        onSaveToHistory={handleSaveToHistory}
        refreshHistory={refreshHistory}
      />

      <ValidationModal
        visible={showModal}
        status={validationState}
        message={validationMessage}
        onClose={handleModalClose}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});