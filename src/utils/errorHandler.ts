/**
 * Sistema centralizado de manejo de errores para VoiceScribe
 */

export class VoiceScribeError extends Error {
  constructor(
    message: string,
    public code: string,
    public userMessage: string,
    public recoverable: boolean = true
  ) {
    super(message);
    this.name = 'VoiceScribeError';
  }
}

export const ErrorCodes = {
  MICROPHONE_PERMISSION_DENIED: 'MICROPHONE_PERMISSION_DENIED',
  MICROPHONE_NOT_FOUND: 'MICROPHONE_NOT_FOUND',
  SPEECH_RECOGNITION_NOT_SUPPORTED: 'SPEECH_RECOGNITION_NOT_SUPPORTED',
  SPEECH_RECOGNITION_ERROR: 'SPEECH_RECOGNITION_ERROR',
  VOICE_SYNTHESIS_ERROR: 'VOICE_SYNTHESIS_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
  API_ERROR: 'API_ERROR',
  AUDIO_PROCESSING_ERROR: 'AUDIO_PROCESSING_ERROR',
} as const;

export const getUserFriendlyMessage = (error: unknown): string => {
  if (error instanceof VoiceScribeError) {
    return error.userMessage;
  }

  if (error instanceof Error) {
    // Errores comunes del navegador
    if (error.name === 'NotAllowedError') {
      return 'Necesitamos permiso para acceder al micrófono. Por favor, permite el acceso en tu navegador.';
    }
    if (error.name === 'NotFoundError') {
      return 'No se encontró ningún micrófono. Por favor, conecta un micrófono y recarga la página.';
    }
    if (error.name === 'NotSupportedError') {
      return 'Tu navegador no soporta esta funcionalidad. Intenta usar Chrome, Edge o Safari.';
    }
    if (error.name === 'NetworkError') {
      return 'Error de conexión. Por favor, verifica tu conexión a internet.';
    }
  }

  return 'Ocurrió un error inesperado. Por favor, intenta de nuevo.';
};

export const logError = (error: unknown, context?: string) => {
  const timestamp = new Date().toISOString();
  const errorInfo = {
    timestamp,
    context,
    error: error instanceof Error ? {
      name: error.name,
      message: error.message,
      stack: error.stack,
    } : error,
  };

  console.error('[VoiceScribe Error]', errorInfo);
  
  // En producción, aquí podrías enviar a un servicio de logging
  // como Sentry, LogRocket, etc.
};

export const handleMicrophoneError = (error: unknown): VoiceScribeError => {
  logError(error, 'Microphone Access');

  if (error instanceof Error) {
    if (error.name === 'NotAllowedError') {
      return new VoiceScribeError(
        'Microphone permission denied',
        ErrorCodes.MICROPHONE_PERMISSION_DENIED,
        'Necesitamos permiso para acceder al micrófono. Por favor, haz clic en "Permitir" cuando tu navegador lo solicite.',
        true
      );
    }
    if (error.name === 'NotFoundError') {
      return new VoiceScribeError(
        'Microphone not found',
        ErrorCodes.MICROPHONE_NOT_FOUND,
        'No se detectó ningún micrófono. Por favor, conecta un micrófono y recarga la página.',
        false
      );
    }
  }

  return new VoiceScribeError(
    'Unknown microphone error',
    ErrorCodes.AUDIO_PROCESSING_ERROR,
    'Error al acceder al micrófono. Por favor, verifica tu configuración.',
    true
  );
};

export const handleSpeechRecognitionError = (error: any): VoiceScribeError => {
  logError(error, 'Speech Recognition');

  const errorMap: Record<string, { code: string; message: string }> = {
    'no-speech': {
      code: ErrorCodes.SPEECH_RECOGNITION_ERROR,
      message: 'No se detectó ningún audio. Por favor, habla más cerca del micrófono.',
    },
    'audio-capture': {
      code: ErrorCodes.MICROPHONE_NOT_FOUND,
      message: 'No se pudo capturar audio. Verifica que tu micrófono esté funcionando.',
    },
    'not-allowed': {
      code: ErrorCodes.MICROPHONE_PERMISSION_DENIED,
      message: 'Permiso denegado. Por favor, permite el acceso al micrófono.',
    },
    'network': {
      code: ErrorCodes.NETWORK_ERROR,
      message: 'Error de red. Verifica tu conexión a internet.',
    },
  };

  const errorInfo = errorMap[error.error] || {
    code: ErrorCodes.SPEECH_RECOGNITION_ERROR,
    message: 'Error en el reconocimiento de voz. Por favor, intenta de nuevo.',
  };

  return new VoiceScribeError(
    `Speech recognition error: ${error.error}`,
    errorInfo.code,
    errorInfo.message,
    true
  );
};
