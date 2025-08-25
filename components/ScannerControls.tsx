import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Flashlight, FlashlightOff, SwitchCamera, Image, OctagonX } from 'lucide-react-native';
import { colors } from '@/constants/colors';

type ScannerControlsProps = {
  isScanning: boolean;
  isTorchOn: boolean;
  hasScannedData: boolean;
  toggleTorch: () => void;
  toggleCameraFacing: () => void;
  handleImportFromGallery: () => void;
  startScan: () => void;
  stopScan: () => void;
};

export const ScannerControls = ({
  isScanning,
  isTorchOn,
  hasScannedData,
  toggleTorch,
  toggleCameraFacing,
  handleImportFromGallery,
  startScan,
  stopScan,
}: ScannerControlsProps) => {
  return (
    <View style={styles.buttonsContainer}>
      {isScanning ? (
        <>
          <View style={styles.controlButtons}>
            <TouchableOpacity style={styles.iconButton} onPress={toggleTorch}>
              {isTorchOn ? <FlashlightOff size={28} color={colors.white} /> : <Flashlight size={28} color={colors.white} />}
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={toggleCameraFacing}>
              <SwitchCamera size={28} color={colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={handleImportFromGallery}>
              <Image size={28} color={colors.white} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.stopButton} onPress={stopScan}>
            <OctagonX size={28} color={colors.white} />
            <Text style={styles.stopButtonText}>Arrêter</Text>
          </TouchableOpacity>
        </>
      ) : (
        <TouchableOpacity style={styles.startButton} onPress={startScan}>
          <Text style={styles.buttonText}>
            {hasScannedData ? 'Scanner à nouveau' : 'Commencer le scan'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  buttonsContainer: {
    marginTop: 30,
    width: '100%',
    alignItems: 'center',
  },
  controlButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    width: '80%',
  },
  iconButton: {
    backgroundColor: 'rgba(33, 150, 243, 0.9)',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  startButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    width: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  stopButton: {
    backgroundColor: colors.error,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '60%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  stopButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});