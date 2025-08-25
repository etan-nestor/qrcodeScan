import { Stack } from 'expo-router';
import { Platform, StatusBar, View } from 'react-native';
import * as SystemUI from 'expo-system-ui';
import * as NavigationBar from 'expo-navigation-bar';
import { useEffect } from 'react';

export default function RootLayout() {
  useEffect(() => {
    // Appliquer une fois au démarrage
    SystemUI.setBackgroundColorAsync('#590D22');
    NavigationBar.setVisibilityAsync('hidden');
  }, []);

  return (
    <>
      <StatusBar
        backgroundColor="#6A3029"
        barStyle="light-content"
        translucent={false}
      />
      {Platform.OS === 'android' && (
        <View style={{ backgroundColor: '#6A3029' }} />
      )}
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}
