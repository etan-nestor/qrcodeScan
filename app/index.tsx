import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../constants/colors';
import { globalStyles } from '../constants/styles';
import { ChevronRight } from 'lucide-react-native';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={[globalStyles.container, styles.container]}>
      <View style={styles.content}>
        <Image 
          source={require('../assets/images/welcome.png')} 
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.title}>Peage Ticket Validation</Text>
        <Text style={styles.subtitle}>Scannez et validez vos tickets en un clin d'œil</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.push('/')}
      >
        <Text style={styles.buttonText}>Commencer</Text>
        <ChevronRight color={colors.white} size={24} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: colors.primary,
  },
  content: {
    alignItems: 'center',
  },
  image: {
    width: 300,
    height: 300,
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.white,
    opacity: 0.8,
    textAlign: 'center',
    maxWidth: 300,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.secondary,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
    ...globalStyles.shadowSm,
  },
  buttonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
    marginRight: 10,
  },
});
