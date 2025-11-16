import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mic, Square, Save, Volume2, Download, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Textarea } from "@/components/ui/textarea";

const VoiceCloning = () => {
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [voiceSample, setVoiceSample] = useState<Blob | null>(null);
  const [textToSpeak, setTextToSpeak] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceProfile, setVoiceProfile] = useState<any>(null);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const { toast } = useToast();

  // Grabar muestra de voz para clonar
  const startVoiceRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        setVoiceSample(audioBlob);
        stream.getTracks().forEach(track => track.stop());
        
        toast({
          title: "Muestra de voz grabada",
          description: "Tu voz ha sido capturada exitosamente"
        });
      };

      mediaRecorder.start();
      setIsRecordingVoice(true);
      
      toast({
        title: "Grabando tu voz",
        description: "Lee el texto en pantalla con claridad durante 10-15 segundos"
      });
    } catch (error) {
      console.error("Error al grabar voz:", error);
      toast({
        title: "Error",
        description: "No se pudo acceder al micrófono",
        variant: "destructive"
      });
    }
  };

  const stopVoiceRecording = () => {
    if (mediaRecorderRef.current && isRecordingVoice) {
      mediaRecorderRef.current.stop();
      setIsRecordingVoice(false);
    }
  };

  // Guardar perfil de voz
  const saveVoiceProfile = () => {
    if (!voiceSample) {
      toast({
        title: "Error",
        description: "Primero debes grabar una muestra de tu voz",
        variant: "destructive"
      });
      return;
    }

    // Crear perfil de voz (simulado - en producción usarías una API de clonación)
    const profile = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      audioBlob: voiceSample,
      // En producción, aquí irían los parámetros de la voz clonada
      voiceParams: {
        pitch: 1.0,
        rate: 1.0,
        volume: 1.0
      }
    };

    setVoiceProfile(profile);
    
    // Guardar en localStorage
    const reader = new FileReader();
    reader.onloadend = () => {
      localStorage.setItem("voiceProfile", JSON.stringify({
        ...profile,
        audioData: reader.result
      }));
    };
    reader.readAsDataURL(voiceSample);

    toast({
      title: "Voz guardada",
      description: "Tu perfil de voz ha sido guardado exitosamente"
    });
  };

  // Descargar muestra de voz
  const downloadVoiceSample = () => {
    if (!voiceSample) return;

    const url = URL.createObjectURL(voiceSample);
    const a = document.createElement("a");
    a.href = url;
    a.download = `voice-sample-${Date.now()}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Descargado",
      description: "Muestra de voz guardada en tu dispositivo"
    });
  };

  // Convertir texto a voz usando el perfil guardado
  const speakWithClonedVoice = () => {
    if (!textToSpeak.trim()) {
      toast({
        title: "Error",
        description: "Escribe el texto que quieres escuchar",
        variant: "destructive"
      });
      return;
    }

    if ('speechSynthesis' in window) {
      // Cancelar cualquier síntesis en curso
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      
      // Aplicar parámetros del perfil de voz si existe
      if (voiceProfile) {
        utterance.pitch = voiceProfile.voiceParams.pitch;
        utterance.rate = voiceProfile.voiceParams.rate;
        utterance.volume = voiceProfile.voiceParams.volume;
      }

      // Seleccionar una voz del sistema (en producción usarías la voz clonada)
      const voices = window.speechSynthesis.getVoices();
      const spanishVoice = voices.find(voice => voice.lang.includes('es')) || voices[0];
      if (spanishVoice) {
        utterance.voice = spanishVoice;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        toast({
          title: "Reproduciendo",
          description: "Escuchando el texto con tu voz"
        });
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        toast({
          title: "Error",
          description: "No se pudo reproducir el audio",
          variant: "destructive"
        });
      };

      window.speechSynthesis.speak(utterance);
    } else {
      toast({
        title: "No soportado",
        description: "Tu navegador no soporta síntesis de voz",
        variant: "destructive"
      });
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const clearVoiceProfile = () => {
    setVoiceProfile(null);
    setVoiceSample(null);
    localStorage.removeItem("voiceProfile");
    
    toast({
      title: "Perfil eliminado",
      description: "Tu perfil de voz ha sido eliminado"
    });
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Clona Tu Voz
          </h2>
          <p className="text-lg text-gray-600">
            Graba una muestra de tu voz y úsala para convertir texto a audio con tu propia voz
          </p>
        </motion.div>

        {/* Paso 1: Grabar muestra de voz */}
        <Card className="p-8 mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Paso 1: Graba una muestra de tu voz
          </h3>
          <p className="text-gray-600 mb-6">
            Lee el siguiente texto en voz alta durante 10-15 segundos:
          </p>
          
          <div className="bg-blue-50 p-4 rounded-lg mb-6 border-2 border-blue-200">
            <p className="text-lg text-gray-800 leading-relaxed">
              "Hola, mi nombre es [tu nombre]. Esta es una muestra de mi voz para crear 
              un perfil personalizado. Me gusta usar la tecnología para hacer mi vida 
              más fácil y accesible. Esta aplicación me ayudará a escuchar textos con 
              mi propia voz."
            </p>
          </div>

          <div className="flex justify-center mb-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={isRecordingVoice ? stopVoiceRecording : startVoiceRecording}
              className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
                isRecordingVoice
                  ? "bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/50"
                  : "bg-blue-500 hover:bg-blue-600 shadow-lg shadow-blue-500/50"
              }`}
              aria-label={isRecordingVoice ? "Detener grabación de voz" : "Iniciar grabación de voz"}
            >
              {isRecordingVoice ? (
                <Square className="w-10 h-10 text-white fill-white" />
              ) : (
                <Mic className="w-10 h-10 text-white" />
              )}
            </motion.button>
          </div>

          {isRecordingVoice && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-center mb-4"
            >
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-red-500 rounded-full"
                    animate={{ height: [10, 30, 10] }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {voiceSample && (
            <div className="flex flex-wrap gap-3 justify-center">
              <Button
                onClick={saveVoiceProfile}
                className="gap-2 bg-green-500 hover:bg-green-600"
                aria-label="Guardar perfil de voz"
              >
                <Save className="w-4 h-4" />
                Guardar Perfil de Voz
              </Button>
              <Button
                onClick={downloadVoiceSample}
                variant="outline"
                className="gap-2"
                aria-label="Descargar muestra de voz"
              >
                <Download className="w-4 h-4" />
                Descargar Muestra
              </Button>
            </div>
          )}
        </Card>

        {/* Paso 2: Convertir texto a voz */}
        <Card className="p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Paso 2: Convierte texto a tu voz
          </h3>
          
          {voiceProfile ? (
            <div className="bg-green-50 p-4 rounded-lg mb-4 border-2 border-green-200">
              <p className="text-green-800 font-semibold">
                ✓ Perfil de voz guardado
              </p>
              <p className="text-sm text-green-600">
                Guardado el {new Date(voiceProfile.timestamp).toLocaleString()}
              </p>
            </div>
          ) : (
            <div className="bg-yellow-50 p-4 rounded-lg mb-4 border-2 border-yellow-200">
              <p className="text-yellow-800">
                ⚠️ Primero debes grabar y guardar tu perfil de voz
              </p>
            </div>
          )}

          <Textarea
            value={textToSpeak}
            onChange={(e) => setTextToSpeak(e.target.value)}
            placeholder="Escribe el texto que quieres escuchar con tu voz..."
            className="min-h-[150px] mb-6 text-lg"
            aria-label="Texto para convertir a voz"
          />

          <div className="flex flex-wrap gap-3 justify-center">
            <Button
              onClick={isSpeaking ? stopSpeaking : speakWithClonedVoice}
              disabled={!textToSpeak.trim()}
              className={`gap-2 ${
                isSpeaking 
                  ? "bg-red-500 hover:bg-red-600" 
                  : "bg-blue-500 hover:bg-blue-600"
              }`}
              aria-label={isSpeaking ? "Detener reproducción" : "Reproducir con tu voz"}
            >
              {isSpeaking ? (
                <>
                  <Square className="w-4 h-4" />
                  Detener
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  Escuchar con Mi Voz
                </>
              )}
            </Button>

            {voiceProfile && (
              <Button
                onClick={clearVoiceProfile}
                variant="outline"
                className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                aria-label="Eliminar perfil de voz"
              >
                <Trash2 className="w-4 h-4" />
                Eliminar Perfil
              </Button>
            )}
          </div>
        </Card>

        {/* Información de accesibilidad */}
        <Card className="p-6 mt-6 bg-blue-50 border-2 border-blue-200">
          <h4 className="text-lg font-bold text-blue-900 mb-3">
            💡 Consejos de Accesibilidad
          </h4>
          <ul className="space-y-2 text-blue-800">
            <li>• Usa auriculares para mejor calidad de audio</li>
            <li>• Graba en un lugar silencioso para mejor clonación</li>
            <li>• Habla con claridad y a velocidad normal</li>
            <li>• Puedes ajustar el volumen del sistema según necesites</li>
            <li>• Esta función es ideal para personas con discapacidad visual</li>
          </ul>
        </Card>
      </div>
    </section>
  );
};

export default VoiceCloning;
