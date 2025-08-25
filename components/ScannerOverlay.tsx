import React from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';

type ScannerOverlayProps = {
  scanAnim: Animated.Value;
  frameSize: { width: number; height: number };
};

export const ScannerOverlay = ({ scanAnim, frameSize }: ScannerOverlayProps) => {
  const scanLinePosition = scanAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, frameSize.height - 4]
  });

  const scanLineColor = scanAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['#EF2D2D', '#FCD116', '#009E49']
  });

  return (
    <View style={styles.overlay}>
      <View style={styles.scanFrame}>
        <View style={[styles.corner, styles.topLeft]} />
        <View style={[styles.corner, styles.topRight]} />
        
        {frameSize.height > 0 && (
          <Animated.View
            style={[
              styles.scanLine,
              {
                transform: [{ translateY: scanLinePosition }],
                backgroundColor: scanLineColor,
              }
            ]}
          />
        )}

        <View style={[styles.corner, styles.bottomLeft]} />
        <View style={[styles.corner, styles.bottomRight]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanFrame: {
    width: '100%',
    height: '100%',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.6)',
    borderRadius: 12,
  },
  scanLine: {
    position: 'absolute',
    left: '10%',
    right: '10%',
    height: 4,
    width: '80%',
    zIndex: 100,
    borderRadius: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 5,
  },
  corner: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderColor: colors.white,
    opacity: 0.8,
  },
  topLeft: {
    top: -2,
    left: -2,
    borderLeftWidth: 4,
    borderTopWidth: 4,
    borderTopLeftRadius: 12,
  },
  topRight: {
    top: -2,
    right: -2,
    borderRightWidth: 4,
    borderTopWidth: 4,
    borderTopRightRadius: 12,
  },
  bottomLeft: {
    bottom: -2,
    left: -2,
    borderLeftWidth: 4,
    borderBottomWidth: 4,
    borderBottomLeftRadius: 12,
  },
  bottomRight: {
    bottom: -2,
    right: -2,
    borderRightWidth: 4,
    borderBottomWidth: 4,
    borderBottomRightRadius: 12,
  },
});