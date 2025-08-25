// Palette de couleurs pour l'application de validation de tickets

export const colors = {
  // Couleurs principales
  primary: '#2563eb',      // Bleu principal moderne
  secondary: '#7c3aed',    // Violet secondaire
  
  // États de validation
  success: '#10b981',      // Vert pour tickets valides
  error: '#ef4444',        // Rouge pour erreurs/tickets invalides
  warning: '#f59e0b',      // Orange pour avertissements/tickets expirés
  info: '#3b82f6',         // Bleu pour informations
  
  // Textes
  text: '#1f2937',         // Texte principal (gris foncé)
  textSecondary: '#6b7280', // Texte secondaire (gris moyen)
  textLight: '#9ca3af',    // Texte clair
  
  // Arrière-plans
  background: '#f9fafb',   // Arrière-plan principal
  backgroundSecondary: '#f3f4f6', // Arrière-plan secondaire
  
  // Couleurs de base
  white: '#ffffff',
  black: '#000000',
  
  // Couleurs du scanner
  scanFrame: '#ffffff',
  scanLine: '#00ff88',
  scanMask: 'rgba(0, 0, 0, 0.6)',
  
  // Couleurs des modals
  modalOverlay: 'rgba(0, 0, 0, 0.7)',
  modalBackground: '#ffffff',
  
  // Couleurs des boutons
  buttonPrimary: '#2563eb',
  buttonSecondary: '#6b7280',
  buttonSuccess: '#10b981',
  buttonDanger: '#ef4444',
  
  // Couleurs des badges et états
  badgeValid: '#dcfce7',
  badgeValidText: '#166534',
  badgeInvalid: '#fecaca',
  badgeInvalidText: '#991b1b',
  badgeExpired: '#fef3c7',
  badgeExpiredText: '#92400e',
  
  // Couleurs des bordures
  border: '#e5e7eb',
  borderLight: '#f3f4f6',
  borderDark: '#d1d5db',
  
  // Couleurs de focus/sélection
  focus: '#3b82f6',
  selection: '#dbeafe',
  
  // Couleurs pour les graphiques et visualisations
  chart: {
    primary: '#2563eb',
    secondary: '#7c3aed',
    tertiary: '#10b981',
    quaternary: '#f59e0b',
    quinary: '#ef4444',
  },
  
  // Couleurs pour les animations
  animation: {
    glow: 'rgba(37, 99, 235, 0.4)',
    pulse: 'rgba(124, 58, 237, 0.3)',
    shimmer: 'rgba(255, 255, 255, 0.8)',
  },
  
  // Couleurs pour les différents types de péages
  peage: {
    entree: '#3b82f6',    // Bleu pour entrée
    sortie: '#f59e0b',    // Orange pour sortie
    transit: '#6b7280',   // Gris pour transit
  },
  
  // Gradients
  gradients: {
    primary: ['#2563eb', '#7c3aed'],
    success: ['#10b981', '#059669'],
    error: ['#ef4444', '#dc2626'],
    warning: ['#f59e0b', '#d97706'],
    background: ['#f9fafb', '#f3f4f6'],
  },
} as const;

// Thèmes alternatifs
export const darkTheme = {
  ...colors,
  // Couleurs principales inversées pour le mode sombre
  text: '#f9fafb',
  textSecondary: '#d1d5db',
  textLight: '#9ca3af',
  
  background: '#111827',
  backgroundSecondary: '#1f2937',
  
  modalBackground: '#1f2937',
  modalOverlay: 'rgba(0, 0, 0, 0.8)',
  
  border: '#374151',
  borderLight: '#4b5563',
  borderDark: '#6b7280',
  
  // Couleurs des cartes et surfaces
  white: '#1f2937',
  
  // Gradients pour mode sombre
  gradients: {
    primary: ['#3b82f6', '#8b5cf6'],
    success: ['#34d399', '#10b981'],
    error: ['#f87171', '#ef4444'],
    warning: ['#fbbf24', '#f59e0b'],
    background: ['#111827', '#1f2937'],
  },
} as const;

// Couleurs système pour différents états
export const systemColors = {
  // États iOS/Android
  systemBlue: '#007AFF',
  systemGreen: '#34C759',
  systemRed: '#FF3B30',
  systemOrange: '#FF9500',
  systemYellow: '#FFCC00',
  systemPurple: '#AF52DE',
  systemPink: '#FF2D92',
  systemTeal: '#5AC8FA',
  systemIndigo: '#5856D6',
  
  // États de validation spécifiques
  validationSuccess: '#00C851',
  validationError: '#FF4444',
  validationPending: '#FFA726',
  validationInfo: '#2196F3',
  
  // États de connexion
  online: '#4CAF50',
  offline: '#9E9E9E',
  connecting: '#FF9800',
} as const;

// Utilitaires pour manipuler les couleurs
export const colorUtils = {
  /**
   * Ajoute une transparence à une couleur hexadécimale
   */
  withOpacity: (color: string, opacity: number): string => {
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  },
  
  /**
   * Éclaircit une couleur
   */
  lighten: (color: string, amount: number): string => {
    // Implémentation simplifiée - à améliorer selon les besoins
    return color;
  },
  
  /**
   * Assombrit une couleur
   */
  darken: (color: string, amount: number): string => {
    // Implémentation simplifiée - à améliorer selon les besoins
    return color;
  },
} as const;

export type ColorTheme = typeof colors;
export type DarkTheme = typeof darkTheme;