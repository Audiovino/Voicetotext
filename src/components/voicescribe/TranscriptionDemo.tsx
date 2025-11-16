import { useState, useRef, useEffect } from 'react';
import { motion } from "framer-motion";
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from "@/components/ui/card";
import { Mic, Square, Copy, Download, Trash2, AlertCircle } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const TranscriptionDemo = () => {
  const [transcript, setTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [supported, setSupported] = useState(true);
  const [debugInfo, setDebugInfo] = useState<string[]>([]);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const recognitionRef = useRef<any>(null);
  const finalTranscriptRef = useRef('');
  const { toast } = useToast();

  // Agregar mensaje de debug
  const addDebug = (msg: string) => {
    console.log(msg);
    setDebugInfo(prev => [...prev.slice(-9), `${new Date().toLocaleTimeString()}: ${msg}`]);
  };

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setSupported(false);
      addDebug('❌ SpeechRecognition no soportado en este navegador');
      return;
    }

    addDebug('✅ SpeechRecognition soportado');

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'es-ES';
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      addDebug('✅ onstart - Reconocimiento iniciado');
      setIsRecording(true);
    };

    recognition.onaudiostart = () => {
      addDebug('🎤 onaudiostart - Capturando audio del micrófono');
    };

    recognition.onsoundstart = () => {
      addDebug('🔊 onsoundstart - Sonido detectado');
    };

    recognition.onspeechstart = () => {
      addDebug('🗣️ onspeechstart - Voz detectada');
    };

    recognition.onresult = (event: any) => {
      addDebug(`📝 onresult - Recibidos ${event.results.length} resultados`);
      
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptText = event.results[i][0].transcript;
        
        if (event.results[i].isFinal) {
          finalTranscript += transcriptText + ' ';
          addDebug(`✅ Transcripción final: "${transcriptText}"`);
        } else {
          interimTranscript += transcriptText;
          addDebug(`⏳ Transcripción temporal: "${transcriptText}"`);
        }
      }

      if (finalTranscript) {
        finalTranscriptRef.current += finalTranscript;
        setTranscript(finalTranscriptRef.current);
      }
    };

    recognition.onspeechend = () => {
      addDebug('🔇 onspeechend - Voz terminó');
    };

    recognition.onsoundend = () => {
      addDebug('🔈 onsoundend - Sonido terminó');
    };

    recognition.onaudioend = () => {
      addDebug('🎙️ onaudioend - Audio terminó');
    };

    recognition.onend = () => {
      addDebug('🛑 onend - Reconocimiento terminado');
      setIsRecording(false);
    };

    recognition.onerror = (event: any) => {
      addDebug(`❌ onerror - ${event.error}: ${event.message || 'Sin mensaje'}`);
      setIsRecording(false);
      
      if (event.error === 'not-allowed') {
        addDebug('⚠️ PERMISOS DENEGADOS - Verifica en la barra de direcciones');
        toast({
          title: "Permisos denegados",
          description: "Debes permitir el acceso al micrófono",
          variant: "destructive"
        });
      } else if (event.error === 'no-speech') {
        addDebug('⚠️ No se detectó voz - Habla más cerca del micrófono');
      } else if (event.error === 'audio-capture') {
        addDebug('⚠️ No se puede capturar audio - Verifica que el micrófono esté conectado');
        toast({
          title: "Error de audio",
          description: "No se puede capturar audio del micrófono",
          variant: "destructive"
        });
      } else if (event.error === 'network') {
        addDebug('⚠️ Error de red - Verifica tu conexión a internet');
      }
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          // Ignorar errores al limpiar
        }
      }
    };
  }, [toast]);

  const requestPermissions = async () => {
    try {
      addDebug('🔑 Solicitando permisos del micrófono...');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      addDebug('✅ Permisos concedidos');
      setPermissionGranted(true);
      
      // Detener el stream inmediatamente
      stream.getTracks().forEach(track => track.stop());
      return true;
    } catch (error: any) {
      addDebug(`❌ Error al solicitar permisos: ${error.message}`);
      toast({
        title: "Error de permisos",
        description: error.message,
        variant: "destructive"
      });
      return false;
    }
  };

  const startRecording = async () => {
    if (!recognitionRef.current) {
      addDebug('❌ No hay instancia de reconocimiento');
      return;
    }

    if (isRecording) {
      addDebug('⚠️ Ya está grabando');
      return;
    }

    // Solicitar permisos primero si no están concedidos
    if (!permissionGranted) {
      const granted = await requestPermissions();
      if (!granted) return;
      
      // Pequeño delay para asegurar que los permisos se procesaron
      await new Promise(resolve => setTimeout(resolve, 300));
    }

    try {
      addDebug('🎬 Intentando iniciar reconocimiento...');
      recognitionRef.current.start();
      addDebug('✅ Comando start() ejecutado');
      
      toast({
        title: "Grabación iniciada",
        description: "Habla claramente en español"
      });
    } catch (error: any) {
      addDebug(`❌ Error al iniciar: ${error.message}`);
      setIsRecording(false);
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  const stopRecording = () => {
    if (!recognitionRef.current) {
      addDebug('❌ No hay instancia de reconocimiento');
      return;
    }

    if (!isRecording) {
      addDebug('⚠️ No está grabando');
      return;
    }

    try {
      addDebug('🛑 Deteniendo reconocimiento...');
      recognitionRef.current.stop();
      addDebug(`📄 Transcripción final: "${finalTranscriptRef.current}"`);
      
      toast({
        title: "Grabación detenida",
        description: "Tu transcripción está lista"
      });
    } catch (error: any) {
      addDebug(`❌ Error al detener: ${error.message}`);
    }
  };

  const copyText = () => {
    navigator.clipboard.writeText(transcript);
    addDebug('📋 Copiado al portapapeles');
    toast({
      title: "Copiado",
      description: "Texto copiado al portapapeles"
    });
  };

  const downloadText = () => {
    const blob = new Blob([transcript], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transcripcion-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    addDebug('💾 Descargado');
    toast({
      title: "Descargado",
      description: "Archivo guardado"
    });
  };

  const clearText = () => {
    setTranscript('');
    finalTranscriptRef.current = '';
    addDebug('🗑️ Texto borrado');
    toast({
      title: "Limpiado",
      description: "Texto borrado"
    });
  };

  if (!supported) {
    return (
      <section id="demo" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-red-50 border-2 border-red-200">
            <div className="flex items-center gap-2 text-red-700 mb-4">
              <AlertCircle className="w-8 h-8" />
              <h3 className="font-bold text-2xl">Navegador No Soportado</h3>
            </div>
            <p className="text-red-600 text-lg">
              Tu navegador no soporta Web Speech API. Por favor usa Chrome o Edge.
            </p>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="demo" className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Pruébalo Ahora
          </h2>
          <p className="text-lg text-gray-600">
            Haz clic en el micrófono y comienza a hablar en español
          </p>
        </motion.div>

        <Card className="p-8 space-y-6">
          {/* Controles */}
          <div className="flex flex-wrap gap-4 justify-center">
            {!isRecording ? (
              <Button
                onClick={startRecording}
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg"
              >
                <Mic className="w-6 h-6 mr-2" />
                Iniciar Grabación
              </Button>
            ) : (
              <Button
                onClick={stopRecording}
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg animate-pulse"
              >
                <Square className="w-6 h-6 mr-2" />
                Detener
              </Button>
            )}
            
            <Button onClick={copyText} variant="outline" disabled={!transcript} className="px-6 py-6">
              <Copy className="w-5 h-5 mr-2" />
              Copiar
            </Button>
            
            <Button onClick={downloadText} variant="outline" disabled={!transcript} className="px-6 py-6">
              <Download className="w-5 h-5 mr-2" />
              Descargar
            </Button>
            
            <Button onClick={clearText} variant="outline" disabled={!transcript} className="px-6 py-6">
              <Trash2 className="w-5 h-5 mr-2" />
              Limpiar
            </Button>
          </div>

          {/* Estado */}
          <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
            <h3 className="font-bold text-blue-900 mb-3">📊 Estado del Sistema</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="text-blue-800">
                <strong>Estado:</strong> {isRecording ? '🔴 Grabando' : '⚪ Detenido'}
              </div>
              <div className="text-blue-800">
                <strong>Caracteres:</strong> {transcript.length}
              </div>
              <div className="text-blue-800">
                <strong>Permisos:</strong> {permissionGranted ? '✅ Concedidos' : '⚠️ No solicitados'}
              </div>
              <div className="text-blue-800">
                <strong>Navegador:</strong> Chrome/Edge
              </div>
            </div>
          </div>

          {/* Debug Log */}
          <div className="p-4 bg-gray-50 border-2 border-gray-200 rounded-lg">
            <h3 className="font-bold text-gray-900 mb-3">📊 Log de Eventos (últimos 10):</h3>
            <div className="space-y-1 text-xs font-mono max-h-48 overflow-y-auto bg-white p-3 rounded border">
              {debugInfo.length === 0 ? (
                <div className="text-gray-400">Esperando eventos...</div>
              ) : (
                debugInfo.map((msg, i) => (
                  <div key={i} className="text-gray-700 py-1 border-b border-gray-100 last:border-0">
                    {msg}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Transcripción */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Transcripción ({transcript.length} caracteres)
            </label>
            <Textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="El texto transcrito aparecerá aquí..."
              className="min-h-[200px] font-mono text-base"
            />
          </div>

          {/* Instrucciones */}
          <div className="p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg text-sm">
            <strong className="text-yellow-900 text-base">📌 Instrucciones importantes:</strong>
            <ol className="list-decimal ml-5 mt-3 space-y-2 text-yellow-800">
              <li>Haz clic en "Iniciar Grabación"</li>
              <li>Permite el acceso al micrófono cuando el navegador lo solicite</li>
              <li>Espera a ver "🎤 onaudiostart" en el log</li>
              <li>Habla CLARAMENTE en español</li>
              <li>Observa el log para ver si detecta tu voz</li>
            </ol>
            <p className="mt-3 p-3 bg-orange-100 border border-orange-300 rounded text-orange-800">
              <strong>⚠️ Si no aparece "🎤 onaudiostart":</strong> El navegador no está capturando audio. 
              Verifica que el micrófono esté seleccionado en la configuración del navegador 
              (haz clic en el candado en la barra de direcciones).
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default TranscriptionDemo;
