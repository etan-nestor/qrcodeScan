import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useStorage } from '@/hooks/useStorage';
import { Trash2, Check, X, ChevronRight, RefreshCcwDot } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { globalStyles } from '@/constants/styles';
import HistoryItemModal from '@/components/HistoryItemModal';

type HistoryItem = {
  id: string;
  data: string;
  displayName: string;
  rawData: string;
  date: string;
  isValid: boolean;
};

export default function HistoryScreen() {
  const { history, clearHistory, deleteItem, refreshHistory } = useStorage();
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshHistory();
    setRefreshing(false);
  };

  const renderItem = ({ item }: { item: HistoryItem }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => setSelectedItem(item)}
      activeOpacity={0.8}
    >
      <View style={styles.itemContent}>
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
          <Text style={styles.itemDate}>
            {new Date(item.date).toLocaleDateString('fr-FR', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </Text>
          <Text style={styles.itemData} numberOfLines={1} ellipsizeMode="tail">
            {item.displayName || item.data}
          </Text>
        </View>
        <ChevronRight size={20} color={colors.textSecondary} />
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteItem(item.id)}
        activeOpacity={0.7}
      >
        <Trash2 size={20} color={colors.textSecondary} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {history.length > 0 ? (
        <>
          <View style={styles.header}>
            <Text style={styles.title}>Historique des scans</Text>
            <TouchableOpacity onPress={onRefresh}>
              <Text style={styles.subtitle}>
                {history.length} élément{history.length > 1 ? 's' : ''}
                {' • '}Tap to refresh
              </Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={history}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            refreshing={refreshing}
            onRefresh={onRefresh}
          />

          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.clearButton}
              onPress={clearHistory}
              activeOpacity={0.7}
            >
              <Text style={styles.clearButtonText}>Effacer l'historique</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIllustration}>
            <Text style={styles.emptyIcon}>📋</Text>
          </View>
          <Text style={styles.emptyTitle}>Aucun Ticket Validé</Text>
          <Text style={styles.emptySubtitle}>Votre historique de Tickets</Text>
          <TouchableOpacity onPress={onRefresh} style={styles.refresh}>
            <RefreshCcwDot size={34} color='gray' />
          </TouchableOpacity>
        </View>
      )}

      <HistoryItemModal
        visible={!!selectedItem}
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  refresh: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: '800',
    color: 'blue',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    ...globalStyles.shadowSm,
  },
  itemContent: {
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
  itemDate: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  itemData: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
  },
  deleteButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f8f8f8',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  clearButton: {
    backgroundColor: colors.error,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    ...globalStyles.shadowSm,
  },
  clearButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIllustration: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyIcon: {
    fontSize: 48,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});