import React from 'react';
import AuthModal from './AuthModal';
import ValidationModal from './ValidationModal';
import { ValidationState } from '@/utils/types';

type ProcessState = {
  step:  'authentication' | 'validation';
  status: ValidationState;
};

type Props = {
  processState: ProcessState;
  onClose: () => void;
};

export function ScanModals({ processState, onClose }: Props) {
  const getAuthMessage = () => {
    switch (processState.status) {
      case 'authenticating': return 'Authentification en cours...';
      case 'auth_failed': return 'Échec d\'authentification';
      case 'authenticated': return 'Authentification réussie';
      default: return '';
    }
  };

  const getValidationMessage = () => {
    switch (processState.status) {
      case 'validating': return 'Validation du ticket...';
      case 'valid': return 'Ticket valide';
      case 'invalid': return 'Ticket invalide';
      case 'expired': return 'Ticket expiré';
      default: return '';
    }
  };

  return (
    <>
      <AuthModal
        visible={processState.step === 'authentication'}
        status={processState.status}
        message={getAuthMessage()}
        onClose={onClose}
      />

      <ValidationModal
        visible={processState.step === 'validation'}
        status={processState.status}
        message={getValidationMessage()}
        onClose={onClose}
      />
    </>
  );
}