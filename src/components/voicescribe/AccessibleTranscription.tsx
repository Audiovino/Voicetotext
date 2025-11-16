import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Square, Volume2, VolumeX, Copy, Download, Trash2, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Slider } from "@/components/ui/slider";

const AccessibleTranscription = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [isSupported, setIsSupported] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [fontSize, setFontSize] = useState(24);
  const [speechRate, setSpeechRate] = useState(1.0);
  const [speechVolume, setSpeechVolume] = useState(1.0);
  
  const recognitionRef = useRef<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (!SpeechRecognition) {
        setIsSupported(false);
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "es-ES";

      recognition.onstart = () => {
        console.log("Reconocimiento iniciado (Modo Accesible)");
      };

      recognition.onresult = (event: any) => {
        console.log("Evento onresult (Modo Accesible):", event);
        let interim = "";
        let final = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcriptText = event.results[i][0].transcript;
          console.log(`Resultado ${i}:`, transcriptText, "isFinal:", event.results[i].isFinal);
          
          if (event.results[i].isFinal) {
            final += transcriptText + " ";
          } else {
            interim += transcriptText;
          }
        }

        if (final) {
          console.log("Transcripción final (Modo Accesible):", final);
          setTranscript((prev) => {
            const newTranscript = prev + final;
            console.log("Transcripción total:", newTranscript);
            return newTranscript;
          });
          // Anunciar el texto transcrito
          announceText(final);
        }
        
        if (interim) {
          console.log("Transcripción provisional:", interim);
        }
        setInterimTranscript(interim);
      };

      recognition.onerror = (event: any) => {
        console.error("Error de reconocimiento (Modo Accesible):", event.error, event);
        setIsRecording(false);
        
        let errorMessage = "Error al reconocer la voz";
        if (event.error === "no-speech") {
          errorMessage = "No se detectó voz";
        } else if (event.error === "audio-capture") {
          errorMessage = "No se pudo capturar audio";
        } else if (event.error === "not-allowed") {
          errorMessage = "Permisos denegados";
        }
        
        announceText(errorMessage);
      };

      recognition.onend = () => {
        console.log("Reconocimiento terminado (Modo Accesible)");
        // No reiniciar automáticamente
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          // Ignorar errores
        }
      }
    };
  }, []);

  const announceText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "es-ES";
      utterance.rate = 1.2;
      utterance.volume = 0.5;
      window.speechSynthesis.speak(utterance);
    }
  };

  const startRecording = async () => {
    if (!recognitionRef.current) {
      announceText("Error: reconocimiento no disponible");
      return;
    }

    try {
      console.log("Solicitando permisos del micrófono...");
      announceText("Solicitando permisos del micrófono");
      
      toast({
        title: "Esperando permisos...",
        description: "Por favor permite el acceso al micrófono"
      });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      console.log("Permisos concedidos");
      
      stream.getTracks().forEach(track => track.stop());
      
      console.log("Iniciando reconocimiento...");
      setIsRecording(true);
      
      await new Promise(resolve => setTimeout(resolve, 100));
      
      recognitionRef.current.start();
      console.log("Grabación iniciada exitosamente");
      
      announceText("Grabación iniciada. Habla claramente");
      toast({
        title: "✅ Grabación iniciada",
        description: "Habla claramente en español hacia el micrófono"
      });
    } catch (error: any) {
      console.error("Error al iniciar grabación:", error);
      setIsRecording(false);
      
      let errorMessage = "No se pudo iniciar la grabación";
      if (error.name === "NotAllowedError") {
        errorMessage = "Debes permitir el acceso al micrófono";
      } else if (error.name === "NotFoundError") {
        errorMessage = "No se encontró ningún micrófono";
      }
      
      announceText(errorMessage);
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive"
      });
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      try {
        setIsRecording(false);
        recognitionRef.current.stop();
        setInterimTranscript("");
        console.log("Grabación detenida. Transcripción:", transcript);
        announceText("Grabación detenida");
        toast({
          title: "Grabación detenida",
          description: "Tu transcripción está lista"
        });
      } catch (error) {
        console.error("Error al detener:", error);
      }
    }
  };

  const speakTranscript = () => {
    if (!transcript) {
      announceText("No hay texto para leer");
      return;
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(transcript);
      utterance.lang = "es-ES";
      utterance.rate = speechRate;
      utterance.volume = speechVolume;
      utterance.pitch = 1.0; // Tono natural

      // Buscar las mejores voces en español (más naturales)
      const voices = window.speechSynthesis.getVoices();
      console.log("Voces disponibles:", voices.map(v => `${v.name} (${v.lang})`));
      
      // Prioridad de voces (de mejor a peor calidad)
      const preferredVoices = [
        'Google español',
        'Microsoft Helena - Spanish (Spain)',
        'Microsoft Sabina - Spanish (Mexico)',
        'Paulina',
        'Monica',
        'es-ES',
        'es-MX',
        'es'
      ];

      let selectedVoice = null;
      for (const preferred of preferredVoices) {
        selectedVoice = voices.find(voice => 
          voice.name.includes(preferred) || voice.lang.includes(preferred)
        );
        if (selectedVoice) break;
      }

      if (selectedVoice) {
        utterance.voice = selectedVoice;
        console.log("Voz seleccionada:", selectedVoice.name);
      } else {
        console.warn("No se encontró voz en español, usando predeterminada");
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };

      window.speechSynthesis.speak(utterance);
      announceText("Reproduciendo transcripción");
    }
  };

  const pauseResumeSpeech = () => {
    if ('speechSynthesis' in window) {
      if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
        announceText("Reproducción reanudada");
      } else {
        window.speechSynthesis.pause();
        setIsPaused(true);
        announceText("Reproducción pausada");
      }
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
      announceText("Reproducción detenida");
    }
  };

  return (
    <section id="accessible-demo" className="py-20 px-6 bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Modo Accesible
          </h2>
          <p className="text-xl text-gray-600">
            Diseñado especialmente para personas con discapacidad visual
          </p>
        </motion.div>

        <Card className="p-8 mb-6">
          <div className="flex justify-center mb-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={isRecording ? stopRecording : startRecording}
              className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${
                isRecording
                  ? "bg-red-500 hover:bg-red-600 shadow-2xl shadow-red-500/50"
                  : "bg-purple-500 hover:bg-purple-600 shadow-2xl shadow-purple-500/50"
              }`}
              aria-label={isRecording ? "Detener grabación" : "Iniciar grabación"}
            >
              {isRecording ? (
                <Square className="w-16 h-16 text-white fill-white" />
              ) : (
                <Mic className="w-16 h-16 text-white" />
              )}
            </motion.button>
          </div>

          <AnimatePresence>
            {isRecording && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-center mb-6"
              >
                <div className="flex gap-2">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 bg-red-500 rounded-full"
                      animate={{ height: [15, 40, 15] }}
                      transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        delay: i * 0.15,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div 
            className="min-h-[250px] bg-gray-50 rounded-lg p-8 mb-6 border-4 border-purple-200"
            style={{ fontSize: `${fontSize}px` }}
          >
            {transcript || interimTranscript ? (
              <p className="text-gray-900 leading-relaxed font-semibold">
                {transcript}
                <span className="text-gray-400">{interimTranscript}</span>
              </p>
            ) : (
              <p className="text-gray-400 text-center text-2xl">
                Tu transcripción aparecerá aquí en texto grande...
              </p>
            )}
          </div>

          {/* Controles de tamaño de fuente */}
          <div className="mb-6">
            <label className="block text-lg font-semibold text-gray-900 mb-3">
              Tamaño de texto: {fontSize}px
            </label>
            <Slider
              value={[fontSize]}
              onValueChange={(value) => setFontSize(value[0])}
              min={16}
              max={48}
              step={2}
              className="w-full"
              aria-label="Ajustar tamaño de texto"
            />
          </div>

          {/* Controles de voz */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-3">
                Velocidad de lectura: {speechRate.toFixed(1)}x
              </label>
              <Slider
                value={[speechRate]}
                onValueChange={(value) => setSpeechRate(value[0])}
                min={0.5}
                max={2.0}
                step={0.1}
                className="w-full"
                aria-label="Ajustar velocidad de lectura"
              />
            </div>
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-3">
                Volumen: {Math.round(speechVolume * 100)}%
              </label>
              <Slider
                value={[speechVolume]}
                onValueChange={(value) => setSpeechVolume(value[0])}
                min={0}
                max={1}
                step={0.1}
                className="w-full"
                aria-label="Ajustar volumen"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button
              onClick={speakTranscript}
              disabled={!transcript || isSpeaking}
              className="gap-2 bg-purple-500 hover:bg-purple-600 h-16 text-lg"
              aria-label="Escuchar transcripción"
            >
              <Volume2 className="w-6 h-6" />
              Escuchar
            </Button>
            
            {isSpeaking && (
              <Button
                onClick={pauseResumeSpeech}
                className="gap-2 bg-blue-500 hover:bg-blue-600 h-16 text-lg"
                aria-label={isPaused ? "Reanudar" : "Pausar"}
              >
                {isPaused ? (
                  <>
                    <Play className="w-6 h-6" />
                    Reanudar
                  </>
                ) : (
                  <>
                    <Pause className="w-6 h-6" />
                    Pausar
                  </>
                )}
              </Button>
            )}

            {isSpeaking && (
              <Button
                onClick={stopSpeaking}
                className="gap-2 bg-red-500 hover:bg-red-600 h-16 text-lg"
                aria-label="Detener reproducción"
              >
                <VolumeX className="w-6 h-6" />
                Detener
              </Button>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default AccessibleTranscription;
