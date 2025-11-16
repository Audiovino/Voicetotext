import { useState, useEffect, useCallback, useRef } from 'react';
import { handleSpeechRecognitionError, handleMicrophoneError, logError } from '@/utils/errorHandler';

interface UseSpeechRecognitionOptions {
  continuous?: boolean;
  interimResults?: boolean;
  lang?: string;
  onResult?: (transcript: string, isFinal: boolean) => void;
  onError?: (error: Error) => void;
}

export const useSpeechRecognition = (options: UseSpeechRecognitionOptions = {}) => {
  const {
    continuous = true,
    interimResults = true,
    lang = 'es-ES',
    onResult,
    onError,
  } = options;

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const restartTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = continuous;
      recognition.interimResults = interimResults;
      recognition.lang = lang;

      recognition.onresult = (event) => {
        let interim = '';
        let final = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          const transcriptText = result[0].transcript;

          if (result.isFinal) {
            final += transcriptText + ' ';
          } else {
            interim += transcriptText;
          }
        }

        if (final) {
          setTranscript(prev => prev + final);
          onResult?.(final.trim(), true);
        }

        if (interim) {
          setInterimTranscript(interim);
          onResult?.(interim, false);
        }
      };

      recognition.onerror = (event) => {
        const voiceError = handleSpeechRecognitionError(event);
        setError(voiceError.userMessage);
        onError?.(voiceError);
        logError(event, 'Speech Recognition');

        // Auto-restart en algunos errores
        if (event.error === 'no-speech' || event.error === 'audio-capture') {
          restartTimeoutRef.current = setTimeout(() => {
            if (isListening) {
              try {
                recognition.start();
              } catch (e) {
                logError(e, 'Speech Recognition Restart');
              }
            }
          }, 1000);
        }
      };

      recognition.onend = () => {
        if (isListening && continuous) {
          try {
            recognition.start();
          } catch (e) {
            logError(e, 'Speech Recognition Auto-restart');
          }
        } else {
          setIsListening(false);
        }
      };

      recognitionRef.current = recognition;
    } else {
      setIsSupported(false);
      setError('Tu navegador no soporta reconocimiento de voz. Intenta usar Chrome, Edge o Safari.');
    }

    return () => {
      if (restartTimeoutRef.current) {
        clearTimeout(restartTimeoutRef.current);
      }
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [continuous, interimResults, lang]);

  const startListening = useCallback(async () => {
    if (!isSupported || !recognitionRef.current) {
      setError('Reconocimiento de voz no disponible');
      return;
    }

    try {
      // Solicitar permiso del micrófono primero
      await navigator.mediaDevices.getUserMedia({ audio: true });
      
      setError(null);
      setTranscript('');
      setInterimTranscript('');
      recognitionRef.current.start();
      setIsListening(true);
    } catch (err) {
      const micError = handleMicrophoneError(err);
      setError(micError.userMessage);
      onError?.(micError);
    }
  }, [isSupported, onError]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      setInterimTranscript('');
    }
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setInterimTranscript('');
  }, []);

  return {
    isListening,
    isSupported,
    transcript,
    interimTranscript,
    error,
    startListening,
    stopListening,
    resetTranscript,
  };
};
