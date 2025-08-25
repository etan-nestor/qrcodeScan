import { Tabs } from 'expo-router';
import { Scan, History } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import Header from '@/components/Header';
import {
  Platform,
  StatusBar,
  View,
  Pressable,
  StyleSheet
} from 'react-native';
import * as SystemUI from 'expo-system-ui';
import * as NavigationBar from 'expo-navigation-bar';
import { useEffect, useState } from 'react';

SystemUI.setBackgroundColorAsync('#590D22');

export default function TabsLayout() {
  const [navBarVisible, setNavBarVisible] = useState(false);

  useEffect(() => {
    NavigationBar.setVisibilityAsync('hidden');
  }, []);

  const toggleNavBar = async () => {
    const nextState = !navBarVisible;
    setNavBarVisible(nextState);
    await NavigationBar.setVisibilityAsync(nextState ? 'visible' : 'hidden');
  };

  return (
    <>
      <StatusBar
        backgroundColor="#6A3029"
        barStyle="light-content"
        translucent={false}
      />

      <Header
        onMenuPress={() => console.log('Menu pressed')}
        onNotificationPress={() => console.log('Notification pressed')}
      />

      {/* Clic global pour toggle la navigation bar */}
      <Pressable style={styles.flex} onPress={toggleNavBar}>
        <View style={styles.flex}>
          <Tabs
            screenOptions={{
              headerShown: false,
              tabBarStyle: {
                backgroundColor: '#A4133C',
                borderTopWidth: 0,
                elevation: 10,
                height: 70, // Augmenté pour décoller visuellement
                paddingBottom: 10, // Plus d'espace bas
              },
              tabBarItemStyle: {
                paddingVertical: 6,
              },
              tabBarActiveTintColor: colors.accent,
              tabBarInactiveTintColor: colors.primaryLighter,
              tabBarLabelStyle: {
                fontSize: 12,
                marginBottom: 2,
              },
            }}
          >
            <Tabs.Screen
              name="scan/index"
              options={{
                title: 'Scanner',
                tabBarIcon: ({ color }) => <Scan color={color} size={24} />,
              }}
            />
            <Tabs.Screen
              name="history/index"
              options={{
                title: 'Historique',
                tabBarIcon: ({ color }) => <History color={color} size={24} />,
              }}
            />
          </Tabs>
        </View>
      </Pressable>
    </>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});
