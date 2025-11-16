// Servicio de ElevenLabs para clonación de voz de alta calidad

const ELEVENLABS_API_URL = 'https://api.elevenlabs.io/v1';

export interface ElevenLabsVoice {
  voice_id: string;
  name: string;
}

// Obtener voces disponibles
export async function getElevenLabsVoices(apiKey: string): Promise<ElevenLabsVoice[]> {
  try {
    const response = await fetch(`${ELEVENLABS_API_URL}/voices`, {
      headers: {
        'xi-api-key': apiKey
      }
    });
    
    if (!response.ok) {
      throw new Error('Error al obtener voces');
    }
    
    const data = await response.json();
    return data.voices;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

// Clonar voz con ElevenLabs
export async function cloneVoiceElevenLabs(
  apiKey: string,
  name: string,
  audioBlob: Blob
): Promise<string> {
  try {
    const formData = new FormData();
    formData.append('name', name);
    formData.append('files', audioBlob, 'voice-sample.webm');
    formData.append('description', 'Voz clonada desde VoiceScribe');
    
    const response = await fetch(`${ELEVENLABS_API_URL}/voices/add`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey
      },
      body: formData
    });
    
    if (!response.ok) {
      let errorMessage = 'Error al clonar voz';
      
      if (response.status === 401) {
        errorMessage = 'API Key inválida o expirada';
      } else if (response.status === 500) {
        errorMessage = 'Error del servidor de ElevenLabs. Verifica que tu API key sea válida y que el audio tenga al menos 30 segundos de duración clara.';
      } else if (response.status === 429) {
        errorMessage = 'Has excedido el límite de solicitudes. Espera unos minutos.';
      } else {
        try {
          const error = await response.json();
          errorMessage = error.detail?.message || errorMessage;
        } catch {
          // Si no se puede parsear el error, usar el mensaje por defecto
        }
      }
      
      throw new Error(errorMessage);
    }
    
    const data = await response.json();
    return data.voice_id;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

// Convertir texto a voz con ElevenLabs
export async function textToSpeechElevenLabs(
  apiKey: string,
  text: string,
  voiceId: string
): Promise<Blob> {
  try {
    const response = await fetch(
      `${ELEVENLABS_API_URL}/text-to-speech/${voiceId}`,
      {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': apiKey
        },
        body: JSON.stringify({
          text: text,
          model_id: 'eleven_multilingual_v2',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
            style: 0.0,
            use_speaker_boost: true
          }
        })
      }
    );
    
    if (!response.ok) {
      let errorMessage = 'Error al generar audio';
      
      if (response.status === 401) {
        errorMessage = 'API Key inválida';
      } else if (response.status === 500) {
        errorMessage = 'Error del servidor. Intenta de nuevo en unos momentos.';
      } else if (response.status === 429) {
        errorMessage = 'Límite de solicitudes excedido. Espera unos minutos.';
      }
      
      throw new Error(errorMessage);
    }
    
    return await response.blob();
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

// Verificar si la API key es válida
export async function verifyElevenLabsKey(apiKey: string): Promise<boolean> {
  try {
    const response = await fetch(`${ELEVENLABS_API_URL}/user`, {
      headers: {
        'xi-api-key': apiKey
      }
    });
    
    return response.ok;
  } catch (error) {
    return false;
  }
}
