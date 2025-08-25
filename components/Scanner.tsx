import React, { useEffect, useRef, useState, useCallback } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated, Easing, Alert } from 'react-native';
import { CameraView, Camera } from "expo-camera";
import { QrCode } from 'lucide-react-native';
import { scannerStyles } from '@/constants/styles';
import { colors } from '@/constants/colors';
import { ScannerOverlay } from './ScannerOverlay';
import { ScannerControls } from './ScannerControls';
import { useHaptics } from '@/hooks/useHaptics';

const { width } = Dimensions.get('window');

type ScannerProps = {
  isScanning: boolean;
  onScan: (data: string) => void;
  startScan: () => void;
  stopScan: () => void;
  onSaveToHistory: (data: string) => void;
  refreshHistory: () => Promise<void>;
};

export default function Scanner({
  isScanning,
  onScan,
  startScan,
  stopScan,
  onSaveToHistory,
  refreshHistory,
}: ScannerProps) {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [facing, setFacing] = useState<'front' | 'back'>('back');
  const [isTorchOn, setIsTorchOn] = useState(false);
  const [hasScannedData, setHasScannedData] = useState(false);
  const scanAnim = useRef(new Animated.Value(0)).current;
  const cameraRef = useRef<CameraView>(null);
  const [frameSize, setFrameSize] = useState({ width: 0, height: 0 });
  const { trigger } = useHaptics();

  // Animation de scan avec couleurs dynamiques
  useEffect(() => {
    if (!isScanning) {
      scanAnim.setValue(0);
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
        Animated.timing(scanAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [isScanning]);

  // Gestion des permissions caméra
  useEffect(() => {
    const getCameraPermissions = async () => {
      try {
        const { status } = await Camera.requestCameraPermissionsAsync();
        setHasPermission(status === 'granted');
        
        if (status !== 'granted') {
          Alert.alert(
            'Permission requise',
            'L\'accès à la caméra est nécessaire pour scanner les QR codes.',
            [
              { text: 'Annuler', style: 'cancel' },
              { text: 'Paramètres', onPress: () => {
                // Vous pouvez ajouter une redirection vers les paramètres ici
                console.log('Redirection vers paramètres');
              }}
            ]
          );
        }
      } catch (error) {
        console.error('Erreur permissions caméra:', error);
        setHasPermission(false);
      }
    };
    
    getCameraPermissions();
  }, []);

  // Gestionnaire de scan QR code optimisé
  const handleBarCodeScanned = useCallback(async ({ data }: { data: string }) => {
    if (!isScanning || !data) return;
    
    try {
      // Effet haptique pour feedback utilisateur
      await trigger('light');
      
      console.log('QR Code scanné:', data.substring(0, 50) + '...');
      
      // Validation basique du format QR
      if (!data.includes('|')) {
        Alert.alert(
          'QR Code invalide',
          'Le QR code scanné ne semble pas être un ticket valide.',
          [{ text: 'OK' }]
        );
        return;
      }

      // Marquer qu'on a scanné quelque chose
      setHasScannedData(true);
      
      // Sauvegarder dans l'historique (optionnel - sera mis à jour après validation)
      onSaveToHistory(data);
      
      // Transmettre au parent pour traitement
      onScan(data);
      
      // Rafraîchir l'historique
      await refreshHistory();
      
    } catch (error) {
      console.error('Erreur lors du scan:', error);
      Alert.alert(
        'Erreur de scan',
        'Une erreur est survenue lors du traitement du QR code.',
        [{ text: 'OK' }]
      );
    }
  }, [isScanning, onScan, onSaveToHistory, refreshHistory, trigger]);

  // Gestionnaire de layout pour le frame de scan
  const onFrameLayout = useCallback((event: any) => {
    const { width, height } = event.nativeEvent.layout;
    setFrameSize({ width, height });
  }, []);

  // Basculer entre caméra avant/arrière
  const toggleCameraFacing = useCallback(() => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
    trigger('light');
  }, [trigger]);

  // Basculer le flash
  const toggleTorch = useCallback(() => {
    setIsTorchOn(current => !current);
    trigger('light');
  }, [trigger]);

  // Import depuis la galerie (à implémenter)
  const handleImportFromGallery = useCallback(() => {
    console.log('Import depuis galerie - À implémenter');
    Alert.alert(
      'Fonctionnalité à venir',
      'L\'import depuis la galerie sera disponible prochainement.',
      [{ text: 'OK' }]
    );
  }, []);

  // Interface de démarrage élégante
  const renderWelcomeInterface = () => (
    <View style={styles.welcomeContainer}>
      <View style={styles.qrIconContainer}>
        <QrCode size={120} color={colors.primary} strokeWidth={1.5} />
      </View>
      
      <Text style={styles.welcomeTitle}>Scanner de Tickets</Text>
      <Text style={styles.welcomeSubtitle}>
        Positionnez le QR code dans le cadre pour commencer la validation
      </Text>
    </View>
  );

  // Affichage conditionnel selon l'état des permissions
  if (hasPermission === null) {
    return (
      <View style={scannerStyles.container}>
        <Text style={scannerStyles.placeholderText}>
          Demande d'autorisation caméra...
        </Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={scannerStyles.container}>
        <Text style={[scannerStyles.placeholderText, { color: colors.error }]}>
          Accès caméra refusé. Veuillez autoriser l'accès dans les paramètres.
        </Text>
      </View>
    );
  }

  return (
    <View style={scannerStyles.container}>
      {isScanning ? (
        // Interface de scan active
        <View style={styles.scannerContainer} onLayout={onFrameLayout}>
          <CameraView
            ref={cameraRef}
            style={StyleSheet.absoluteFill}
            facing={facing}
            barcodeScannerSettings={{
              barcodeTypes: ['qr'], // Uniquement QR codes selon vos specs
            }}
            onBarcodeScanned={isScanning ? handleBarCodeScanned : undefined}
            enableTorch={isTorchOn}
          />

          <ScannerOverlay scanAnim={scanAnim} frameSize={frameSize} />
          
          {/* Instructions de scan */}
          <View style={styles.instructionsContainer}>
            <Text style={styles.instructionsText}>
              Centrez le QR code dans le cadre
            </Text>
          </View>
        </View>
      ) : (
        // Interface d'accueil
        renderWelcomeInterface()
      )}

      {/* Contrôles du scanner */}
      <ScannerControls
        isScanning={isScanning}
        isTorchOn={isTorchOn}
        hasScannedData={hasScannedData}
        toggleTorch={toggleTorch}
        toggleCameraFacing={toggleCameraFacing}
        handleImportFromGallery={handleImportFromGallery}
        startScan={startScan}
        stopScan={stopScan}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  scannerContainer: {
    width: width * 0.9,
    aspectRatio: 1,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#000',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  welcomeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  qrIconContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: `${colors.primary}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 2,
    borderColor: `${colors.primary}30`,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  features: {
    width: '100%',
    paddingHorizontal: 20,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featureIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  featureText: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
    flex: 1,
  },
  instructionsContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  instructionsText: {
    color: colors.white,
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
  },
});