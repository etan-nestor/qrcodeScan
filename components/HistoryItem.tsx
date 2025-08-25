import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Check, X, Trash2 } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { globalStyles } from '@/constants/style';
import { HistoryItems } from '@/utils/types';

type HistoryItemProps = {
  item: HistoryItems;
  onDelete: (id: string) => void;
};

export const HistoryItem = React.memo(({ item, onDelete }: HistoryItemProps) => (
  <View style={styles.container}>
    <View style={styles.content}>
      <View style={[
        styles.iconContainer,
        item.isValid ? styles.validIcon : styles.invalidIcon
      ]}>
        {item.isValid ? (
          <Check size={20} color={colors.white} />
        ) : (
          <X size={20} color={colors.white} />
        )}
      </View>
      
      <View style={styles.textContainer}>
        <Text style={styles.dateText}>
          {new Date(item.date).toLocaleString('fr-FR', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </Text>
        <Text style={styles.dataText} numberOfLines={1} ellipsizeMode="tail">
          {item.data}
        </Text>
      </View>
    </View>

    <TouchableOpacity 
      onPress={() => onDelete(item.id)}
      style={styles.deleteButton}
      activeOpacity={0.7}
    >
      <Trash2 size={20} color={colors.textSecondary} />
    </TouchableOpacity>
  </View>
));

const styles = StyleSheet.create({
  container: {
    ...globalStyles.card,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  validIcon: {
    backgroundColor: colors.success,
  },
  invalidIcon: {
    backgroundColor: colors.error,
  },
  textContainer: {
    flex: 1,
    marginRight: 8,
  },
  dateText: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  dataText: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
  },
  deleteButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f8f8f8',
  },
});