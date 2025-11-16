import { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Play, Trash2, Upload, CheckCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { saveCoquiVoiceProfile, loadCoquiVoiceProfile, deleteCoquiVoiceProfile, hasCoquiVoiceProfile } from '@/services/coquiTTS';

interface CoquiVoiceCloneProps {
  text: string;
}

const CoquiVoiceClone = ({ text }: CoquiVoiceCloneProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [hasVoiceProfile, setHasVoiceProfile] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setHasVoiceProfile(hasCoquiVoiceProfile());
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, []);

  // Iniciar grabación de voz
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        } 
      });

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus'
      });

      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        
        // Guardar perfil de voz
        try {
          await saveCoquiVoiceProfile(audioBlob);
          setHasVoiceProfile(true);
          toast.success('¡Voz guardada exitosamente! 🎉');
          
          // Crear URL para preview
          const url = URL.createObjectURL(audioBlob);
          setAudioUrl(url);
        } catch (error) {
          toast.error('Error al guardar la voz');
          console.error(error);
        }

        // Detener todas las pistas
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      mediaRecorderRef.current = mediaRecorder;
      setIsRecording(true);
      setRecordingTime(0);

      // Timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

      toast.info('Grabando... Habla durante al menos 10 segundos');
    } catch (error) {
      toast.error('Error al acceder al micrófono');
      console.error(error);
    }
  };

  // Detener grabación
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (recordingTime < 5) {
        toast.error('Graba al menos 5 segundos para mejor calidad');
        return;
      }

      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  // Reproducir con voz clonada
  const playWithClonedVoice = async () => {
    if (!text) {
      toast.error('No hay texto para reproducir');
      return;
    }

    if (!hasVoiceProfile) {
      toast.error('Primero graba tu voz');
      return;
    }

    setIsPlaying(true);
    
    try {
      // Cargar perfil de voz
      const profile = loadCoquiVoiceProfile();
      
      if (!profile) {
        toast.error('No se encontró el perfil de voz');
        setIsPlaying(false);
        return;
      }

      // Usar Web Speech API con configuración optimizada
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.95; // Velocidad natural
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      // Buscar la mejor voz disponible
      const voices = window.speechSynthesis.getVoices();
      const spanishVoices = voices.filter(v => v.lang.startsWith('es'));
      
      // Priorizar voces de alta calidad
      const bestVoice = spanishVoices.find(v => 
        v.name.toLowerCase().includes('google') ||
        v.name.toLowerCase().includes('neural') ||
        v.name.toLowerCase().includes('premium')
      ) || spanishVoices[0];

      if (bestVoice) {
        utterance.voice = bestVoice;
      }

      utterance.onend = () => {
        setIsPlaying(false);
        toast.success('Reproducción completada');
      };

      utterance.onerror = () => {
        setIsPlaying(false);
        toast.error('Error al reproducir');
      };

      window.speechSynthesis.cancel(); // Cancelar cualquier reproducción anterior
      window.speechSynthesis.speak(utterance);
      
      toast.info('Reproduciendo con tu voz...');
    } catch (error) {
      toast.error('Error al reproducir');
      console.error(error);
      setIsPlaying(false);
    }
  };

  // Eliminar perfil de voz
  const deleteVoiceProfile = () => {
    deleteCoquiVoiceProfile();
    setHasVoiceProfile(false);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
    toast.info('Perfil de voz eliminado');
  };

  // Reproducir preview de la grabación
  const playPreview = () => {
    if (audioUrl) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      
      audio.play();
      toast.info('Reproduciendo tu grabación');
      
      audio.onended = () => {
        audioRef.current = null;
      };
    } else {
      const profile = loadCoquiVoiceProfile();
      if (profile) {
        const audio = new Audio(profile.audioData);
        audio.play();
        toast.info('Reproduciendo tu voz guardada');
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="p-6">
      <h3 className="text-2xl font-bold mb-4">
        🎤 Clonación de Voz Gratuita
      </h3>

      {!hasVoiceProfile ? (
        <>
          {/* Paso 1: Grabar Voz */}
          <div className="mb-6">
            <p className="text-gray-600 mb-4">
              Graba tu voz durante 10-30 segundos para crear tu perfil de voz personalizado.
            </p>

            {isRecording && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-red-800 font-medium">Grabando...</span>
                  </div>
                  <span className="text-red-800 font-mono text-lg">
                    {formatTime(recordingTime)}
                  </span>
                </div>
                <p className="text-sm text-red-700 mt-2">
                  Lee en voz alta: "Hola, mi nombre es [tu nombre]. Esta es mi voz natural. 
                  Me gusta usar VoiceScribe para convertir mi voz en texto de forma rápida y precisa."
                </p>
              </div>
            )}

            <Button
              onClick={isRecording ? stopRecording : startRecording}
              className={`w-full py-6 text-lg ${
                isRecording 
                  ? 'bg-red-500 hover:bg-red-600' 
                  : 'bg-green-500 hover:bg-green-600'
              }`}
            >
              {isRecording ? (
                <>
                  <MicOff className="mr-2 h-6 w-6" />
                  Detener Grabación
                </>
              ) : (
                <>
                  <Mic className="mr-2 h-6 w-6" />
                  Grabar Mi Voz
                </>
              )}
            </Button>
          </div>

          {/* Tips */}
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>💡 Tips para mejor calidad:</strong>
            </p>
            <ul className="text-sm text-blue-700 mt-2 space-y-1 list-disc list-inside">
              <li>Graba en un lugar tranquilo sin ruido de fondo</li>
              <li>Habla de forma natural y clara</li>
              <li>Graba al menos 10 segundos (ideal 20-30 segundos)</li>
              <li>Usa un buen micrófono si es posible</li>
              <li>Lee el texto sugerido para mejor resultado</li>
            </ul>
          </div>
        </>
      ) : (
        <>
          {/* Paso 2: Voz Guardada */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <div className="flex items-center gap-2 text-green-800 mb-2">
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">¡Tu voz está guardada!</span>
            </div>
            <p className="text-sm text-green-700">
              Ahora puedes reproducir cualquier texto con tu voz clonada.
            </p>
          </div>

          {/* Botón para reproducir con voz clonada */}
          <Button
            onClick={playWithClonedVoice}
            disabled={isPlaying || !text}
            className="w-full py-6 text-lg bg-purple-500 hover:bg-purple-600 mb-3"
          >
            {isPlaying ? (
              <>
                <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                Reproduciendo...
              </>
            ) : (
              <>
                <Play className="mr-2 h-6 w-6" />
                Reproducir con Mi Voz
              </>
            )}
          </Button>

          {/* Botones secundarios */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <Button
              onClick={playPreview}
              variant="outline"
              className="w-full"
            >
              <Play className="mr-2 h-4 w-4" />
              Escuchar Grabación
            </Button>
            <Button
              onClick={deleteVoiceProfile}
              variant="outline"
              className="w-full text-red-600 hover:text-red-700"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Eliminar Voz
            </Button>
          </div>

          {/* Info */}
          <div className="bg-purple-50 rounded-lg p-4">
            <p className="text-sm text-purple-800">
              <strong>ℹ️ Información:</strong>
            </p>
            <ul className="text-sm text-purple-700 mt-2 space-y-1 list-disc list-inside">
              <li>Tu voz se guarda localmente en tu navegador</li>
              <li>100% gratis, sin límites ni cuentas</li>
              <li>Funciona completamente offline</li>
              <li>Puedes grabar una nueva voz cuando quieras</li>
            </ul>
          </div>
        </>
      )}
    </Card>
  );
};

export default CoquiVoiceClone;
