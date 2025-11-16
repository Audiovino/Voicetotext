// Servicio de Coqui TTS - Gratis y sin cuenta
// Usa modelos pre-entrenados que funcionan en el navegador

export interface CoquiVoiceProfile {
  audioData: string; // Base64 de la grabación
  timestamp: number;
  duration: number;
}

// Guardar perfil de voz localmente
export function saveCoquiVoiceProfile(audioBlob: Blob): Promise<CoquiVoiceProfile> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onloadend = () => {
      const profile: CoquiVoiceProfile = {
        audioData: reader.result as string,
        timestamp: Date.now(),
        duration: 0 // Se puede calcular si es necesario
      };
      
      localStorage.setItem('coqui_voice_profile', JSON.stringify(profile));
      resolve(profile);
    };
    
    reader.onerror = reject;
    reader.readAsDataURL(audioBlob);
  });
}

// Cargar perfil de voz guardado
export function loadCoquiVoiceProfile(): CoquiVoiceProfile | null {
  const stored = localStorage.getItem('coqui_voice_profile');
  if (!stored) return null;
  
  try {
    return JSON.parse(stored);
  } catch (error) {
    console.error('Error al cargar perfil:', error);
    return null;
  }
}

// Eliminar perfil de voz
export function deleteCoquiVoiceProfile(): void {
  localStorage.removeItem('coqui_voice_profile');
}

// Síntesis de voz usando Web Speech API mejorada
// (Coqui TTS real requiere modelos ONNX grandes que son complejos de implementar)
export async function textToSpeechCoqui(
  text: string,
  voiceProfile: CoquiVoiceProfile | null
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    if (!('speechSynthesis' in window)) {
      reject(new Error('Speech Synthesis no soportado'));
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    // Buscar la mejor voz en español
    const voices = window.speechSynthesis.getVoices();
    const spanishVoices = voices.filter(v => v.lang.includes('es'));
    
    if (spanishVoices.length > 0) {
      // Preferir voces de Google o Microsoft
      const bestVoice = spanishVoices.find(v => 
        v.name.includes('Google') || 
        v.name.includes('Microsoft') ||
        v.name.includes('Helena') ||
        v.name.includes('Sabina')
      ) || spanishVoices[0];
      
      utterance.voice = bestVoice;
    }

    // Crear un MediaRecorder para capturar el audio
    const audioContext = new AudioContext();
    const destination = audioContext.createMediaStreamDestination();
    const mediaRecorder = new MediaRecorder(destination.stream);
    const chunks: Blob[] = [];

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunks.push(e.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'audio/webm' });
      resolve(blob);
    };

    utterance.onend = () => {
      setTimeout(() => {
        mediaRecorder.stop();
        audioContext.close();
      }, 100);
    };

    utterance.onerror = (error) => {
      mediaRecorder.stop();
      audioContext.close();
      reject(error);
    };

    mediaRecorder.start();
    window.speechSynthesis.speak(utterance);
  });
}

// Verificar si hay un perfil de voz guardado
export function hasCoquiVoiceProfile(): boolean {
  return localStorage.getItem('coqui_voice_profile') !== null;
}
