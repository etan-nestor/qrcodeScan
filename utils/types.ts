// utils/types.ts

// Types simplifiés pour la nouvelle architecture

export type ValidationState = 
  | 'validating'
  | 'valid' 
  | 'invalid';

export interface ValidationResponse {
  success: boolean;
  message: string;
}

export interface ValidationResult {
  success: boolean;
  state: ValidationState;
  message: string;
  error?: string;
}

export interface HistoryItems {
  id: string;
  data: string;
  displayName: string;
  rawData: string;
  date: string;
  isValid: boolean;
}

// Types pour les composants UI
export interface ScannerProps {
  isScanning: boolean;
  onScan: (data: string) => void;
  startScan: () => void;
  stopScan: () => void;
  onSaveToHistory: (data: string) => void;
  refreshHistory: () => Promise<void>;
}

export interface ValidationModalProps {
  visible: boolean;
  status: ValidationState;
  message: string;
  onClose: () => void;
}

// Types pour le stockage
export interface StorageHooks {
  history: HistoryItems[];
  saveToHistory: (item: Omit<HistoryItems, 'id'>) => Promise<void>;
  clearHistory: () => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
  refreshHistory: () => Promise<void>;
}

// Configuration des couleurs
export interface ColorTheme {
  primary: string;
  secondary: string;
  success: string;
  error: string;
  warning: string;
  text: string;
  textSecondary: string;
  background: string;
  white: string;
  black: string;
}