import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type HistoryItem = {
  id: string;
  data: string;
  displayName: string;
  rawData: string;
  date: string;
  isValid: boolean;
};

export function useStorage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const loadHistory = useCallback(async () => {
    try {
      const savedHistory = await AsyncStorage.getItem('scanHistory');
      if (savedHistory) {
        const parsedHistory = JSON.parse(savedHistory);
        setHistory(parsedHistory);
      }
    } catch (error) {
      console.error('Failed to load history', error);
    }
  }, []);

  const refreshHistory = useCallback(async () => {
    await loadHistory();
  }, [loadHistory]);

  const saveToHistory = useCallback(async (item: Omit<HistoryItem, 'id'>) => {
    try {
      const newItem = {
        ...item,
        id: Math.random().toString(36).substring(2, 9),
        displayName: item.displayName || `Ticket ${Date.now().toString().slice(-4)}`,
        rawData: item.rawData || item.data,
        date: item.date || new Date().toISOString()
      };

      const currentHistory = await AsyncStorage.getItem('scanHistory');
      let updatedHistory = [];
      
      if (currentHistory) {
        updatedHistory = JSON.parse(currentHistory);
      }
      
      updatedHistory = [newItem, ...updatedHistory];
      await AsyncStorage.setItem('scanHistory', JSON.stringify(updatedHistory));
      setHistory(updatedHistory);
    } catch (error) {
      console.error('Failed to save to history', error);
    }
  }, []);

  const clearHistory = useCallback(async () => {
    try {
      await AsyncStorage.removeItem('scanHistory');
      setHistory([]);
    } catch (error) {
      console.error('Failed to clear history', error);
    }
  }, []);

  const deleteItem = useCallback(async (id: string) => {
    try {
      setHistory(prev => {
        const newHistory = prev.filter(item => item.id !== id);
        AsyncStorage.setItem('scanHistory', JSON.stringify(newHistory));
        return newHistory;
      });
    } catch (error) {
      console.error('Failed to delete item', error);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  return {
    history,
    saveToHistory,
    clearHistory,
    deleteItem,
    refreshHistory,
  };
}