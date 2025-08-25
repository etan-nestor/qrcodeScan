// services/validationService.ts

export interface ValidationResponse {
  data: boolean;    // true = valide, false = invalide
  message: string;
  status: number;
  success: boolean; // statut de la requête HTTP
}

export interface ValidationResult {
  success: boolean;
  state: 'validating' | 'valid' | 'invalid';
  message: string;
  error?: string;
}

class ValidationService {
  
  /**
   * Validation simplifiée - envoie au backend et récupère la réponse
   */
  async validateTicket(qrCodeData: string): Promise<ValidationResult> {
    try {
      console.log('=== ENVOI AU BACKEND ===');
      
      const response = await fetch('http://192.168.11.196:8081/api/validation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: 1,
          scannedData: qrCodeData,
          timestamp: new Date().toISOString()
        })
      });

      if (!response.ok) {
        throw new Error(`Erreur serveur: ${response.status}`);
      }

      const result: ValidationResponse = await response.json();
      
      console.log('✅ Réponse reçue:', result);

      // Utiliser le champ 'data' pour déterminer la validité
      const isTicketValid = result.data === true;

      return {
        success: isTicketValid,
        state: isTicketValid ? 'valid' : 'invalid',
        message: result.message
      };

    } catch (error) {
      console.error('❌ Erreur validation:', error);
      return {
        success: false,
        state: 'invalid',
        message: 'Erreur de connexion au serveur',
        error: error instanceof Error ? error.message : 'Erreur inconnue'
      };
    }
  }
}

export const validationService = new ValidationService();