import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Menu, Bell } from 'lucide-react-native';
import { globalStyles } from '@/constants/styles';
import { colors } from '@/constants/colors';

type HeaderProps = {
  onMenuPress?: () => void;
  onNotificationPress?: () => void;
};

export default function Header({ 
  onMenuPress, 
  onNotificationPress 
}: HeaderProps) {
  return (
    <SafeAreaView style={[styles.safeArea, globalStyles.shadowSm]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onMenuPress} style={styles.iconButton}>
          <Menu color={colors.white} size={24} />
        </TouchableOpacity>
        
        <TouchableOpacity onPress={onNotificationPress} style={styles.iconButton}>
          <Bell color={colors.white} size={24} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#A4133C',
    borderBottomWidth: 1,
    borderBottomColor: '#5D4037',
  },
  iconButton: {
    padding: 5,
  },
  safeArea: {
    backgroundColor: '#6A4029',
  },
});