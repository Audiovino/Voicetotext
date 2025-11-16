import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from "@/components/ui/card";
import { Textarea } from '@/components/ui/textarea';
import { Mic, Square, Volume2, Download, Trash2, Play, Pause } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const SimpleVoiceClone = () => {
  const [recording, setRecording] = useState(false);
  const [hasRecording, setHasRecording] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [text, setText] = useState('');
  const [log, setLog] = useState<string[]>([]);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioUrlRef = useRef<string>('');
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const { toast } = useToast();

  const addLog = (msg: string) => {
    console.log(msg);
    setLog(prev => [...prev, msg].slice(-10));
  };

  // Cargar voces disponibles
  const loadVoices = () => {
    const availableVoices = window.speechSynthesis.getVoices();
    const spanishVoices = availableVoices.filter(v => 
      v.lang.includes('es') || v.lang.includes('ES')
    );
    
    // Ordenar voces: Google primero, luego por región
    const sortedVoices = spanishVoices.sort((a, b) => {
      const aIsGoogle = a.name.includes('Google');
      const bIsGoogle = b.name.includes('Google');
      if (aIsGoogle && !bIsGoogle) return -1;
      if (!aIsGoogle && bIsGoogle) return 1;
      return a.name.localeCompare(b.name);
    });
    
    setVoices(sortedVoices);
    
    if (sortedVoices.length > 0 && !selectedVoice) {
      // Seleccionar automáticamente la mejor voz argentina
      const bestVoice = 
        sortedVoices.find(v => v.name.includes('Google') && v.lang.includes('es-AR')) ||
        sortedVoices.find(v => v.name.includes('Google') && v.lang.includes('es_AR')) ||
        sortedVoices.find(v => v.name.includes('Google') && (v.lang.includes('es-419') || v.lang.includes('es-MX'))) ||
        sortedVoices.find(v => v.name.includes('Google')) ||
        sortedVoices[0];
      
      setSelectedVoice(bestVoice);
      addLog(`✅ Voz seleccionada: ${bestVoice.name} (${bestVoice.lang})`);
    }
  };

  // Cargar voces al montar el componente
  useState(() => {
    loadVoices();
    
    // Las voces pueden tardar en cargar
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
    
    // Intentar cargar después de un delay
    setTimeout(loadVoices, 100);
  });

  const startRecording = async () => {
    try {
      addLog('🎤 Solicitando micrófono...');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      addLog('✅ Micrófono obtenido');
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
          addLog(`📦 Chunk grabado: ${event.data.size} bytes`);
        }
      };

      mediaRecorder.onstop = () => {
        addLog('🛑 Grabación detenida');
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        audioUrlRef.current = audioUrl;
        
        addLog(`✅ Audio guardado: ${audioBlob.size} bytes`);
        setHasRecording(true);
        
        // Detener el stream
        stream.getTracks().forEach(track => track.stop());
        
        toast({
          title: "Voz grabada",
          description: "Tu muestra de voz ha sido guardada"
        });
      };

      mediaRecorder.start();
      setRecording(true);
      addLog('🔴 Grabando... Habla ahora');
      
      toast({
        title: "Grabando",
        description: "Habla claramente durante 10-30 segundos"
      });
    } catch (error: any) {
      addLog(`❌ Error: ${error.message}`);
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  const playRecording = () => {
    if (!audioUrlRef.current) {
      toast({
        title: "Error",
        description: "No hay grabación disponible",
        variant: "destructive"
      });
      return;
    }

    addLog('🔊 Reproduciendo tu voz...');
    const audio = new Audio(audioUrlRef.current);
    audioRef.current = audio;

    audio.onplay = () => setPlaying(true);
    audio.onended = () => {
      setPlaying(false);
      addLog('✅ Reproducción completada');
    };
    audio.onerror = () => {
      setPlaying(false);
      addLog('❌ Error al reproducir');
    };

    audio.play();
    
    toast({
      title: "Reproduciendo",
      description: "Escuchando tu voz grabada"
    });
  };

  const stopPlaying = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setPlaying(false);
      addLog('⏹️ Reproducción detenida');
    }
  };

  const downloadRecording = () => {
    if (!audioUrlRef.current) return;

    const a = document.createElement('a');
    a.href = audioUrlRef.current;
    a.download = `mi-voz-${Date.now()}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    addLog('💾 Descargado');
    toast({
      title: "Descargado",
      description: "Tu voz ha sido guardada"
    });
  };

  const clearRecording = () => {
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = '';
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    audioChunksRef.current = [];
    setHasRecording(false);
    setPlaying(false);
    addLog('🗑️ Grabación eliminada');
    
    toast({
      title: "Eliminado",
      description: "La grabación ha sido borrada"
    });
  };

  // Función para leer el texto con la voz seleccionada
  const speakText = () => {
    if (!text.trim()) {
      toast({
        title: "Error",
        description: "Escribe algo primero",
        variant: "destructive"
      });
      return;
    }

    if (!selectedVoice) {
      toast({
        title: "Error",
        description: "Selecciona una voz primero",
        variant: "destructive"
      });
      return;
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      utterance.voice = selectedVoice;
      utterance.lang = selectedVoice.lang;

      addLog(`🔊 Usando: ${selectedVoice.name} (${selectedVoice.lang})`);
      
      toast({
        title: "Leyendo texto",
        description: `Voz: ${selectedVoice.name}`
      });

      utterance.onstart = () => {
        setPlaying(true);
        addLog('🔊 Leyendo texto...');
      };
      
      utterance.onend = () => {
        setPlaying(false);
        addLog('✅ Lectura completada');
      };

      utterance.onerror = (e) => {
        setPlaying(false);
        addLog(`❌ Error: ${e.error}`);
        toast({
          title: "Error",
          description: `No se pudo leer el texto: ${e.error}`,
          variant: "destructive"
        });
      };

      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-6">
      {/* Estado Visual */}
      <div className={`text-center p-8 rounded-2xl border-4 transition-all ${
        recording 
          ? 'bg-red-50 border-red-500 animate-pulse' 
          : hasRecording
          ? 'bg-green-50 border-green-500'
          : 'bg-gray-50 border-gray-300'
      }`}>
        <div className="text-6xl mb-4">
          {recording ? '🔴' : hasRecording ? '✅' : '🎤'}
        </div>
        <div className="text-3xl md:text-4xl font-bold">
          {recording ? 'GRABANDO TU VOZ...' : hasRecording ? '¡Voz Grabada!' : 'Listo para Grabar'}
        </div>
        <div className="text-xl md:text-2xl text-gray-600 mt-2">
          {recording ? 'Habla ahora' : hasRecording ? 'Ahora puedes usarla' : 'Presiona el botón rojo'}
        </div>
      </div>

      {/* PASO 1: Grabar Voz */}
      <Card className="p-8 bg-purple-50 border-4 border-purple-300">
        <h3 className="text-3xl md:text-4xl font-bold text-purple-900 mb-4">
          PASO 1: Graba Tu Voz
        </h3>
        
        <div className="bg-white p-6 rounded-xl mb-6 border-2 border-purple-200">
          <p className="text-xl md:text-2xl text-gray-700 mb-3 font-semibold">
            📖 Lee este texto en voz alta:
          </p>
          <p className="text-lg md:text-xl text-gray-800 italic leading-relaxed">
            "Hola, mi nombre es [tu nombre]. Me gusta usar la tecnología para hacer mi vida más fácil. 
            Esta es una muestra de mi voz que estoy grabando para poder usarla después. 
            Espero que la calidad sea buena y que suene natural."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {!recording ? (
            <Button
              onClick={startRecording}
              className="h-28 text-2xl md:text-3xl font-bold bg-red-600 hover:bg-red-700"
            >
              <Mic className="w-10 h-10 mr-3" />
              🎤 GRABAR MI VOZ
            </Button>
          ) : (
            <Button
              onClick={stopRecording}
              className="h-28 text-2xl md:text-3xl font-bold bg-gray-900 hover:bg-gray-800 animate-pulse"
            >
              <Square className="w-10 h-10 mr-3" />
              ⏹️ DETENER
            </Button>
          )}
          
          {hasRecording && (
            <Button
              onClick={clearRecording}
              variant="outline"
              className="h-28 text-2xl md:text-3xl font-bold border-4 text-red-600"
            >
              <Trash2 className="w-10 h-10 mr-3" />
              🗑️ BORRAR
            </Button>
          )}
        </div>
      </Card>

      {/* PASO 2: Escuchar Grabación */}
      {hasRecording && (
        <Card className="p-8 bg-green-50 border-4 border-green-300">
          <h3 className="text-3xl md:text-4xl font-bold text-green-900 mb-6">
            PASO 2: Escucha Tu Voz
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {!playing ? (
              <Button
                onClick={playRecording}
                className="h-24 text-2xl md:text-3xl font-bold bg-green-600 hover:bg-green-700"
              >
                <Play className="w-10 h-10 mr-3" />
                ▶️ ESCUCHAR
              </Button>
            ) : (
              <Button
                onClick={stopPlaying}
                className="h-24 text-2xl md:text-3xl font-bold bg-orange-600 hover:bg-orange-700"
              >
                <Pause className="w-10 h-10 mr-3" />
                ⏸️ PAUSAR
              </Button>
            )}
            
            <Button
              onClick={downloadRecording}
              variant="outline"
              className="h-24 text-2xl md:text-3xl font-bold border-4"
            >
              <Download className="w-10 h-10 mr-3" />
              💾 DESCARGAR
            </Button>
          </div>
        </Card>
      )}

      {/* PASO 3: Seleccionar Voz */}
      <Card className="p-8 bg-purple-50 border-4 border-purple-300">
        <h3 className="text-3xl md:text-4xl font-bold text-purple-900 mb-6">
          PASO 3: Elige la Voz
        </h3>
        
        <p className="text-xl md:text-2xl text-gray-700 mb-4">
          Selecciona la voz en español que prefieras:
        </p>
        
        {voices.length > 0 ? (
          <div className="space-y-3">
            <select
              value={selectedVoice?.name || ''}
              onChange={(e) => {
                const voice = voices.find(v => v.name === e.target.value);
                if (voice) {
                  setSelectedVoice(voice);
                  addLog(`🎤 Voz cambiada a: ${voice.name} (${voice.lang})`);
                  toast({
                    title: "Voz seleccionada",
                    description: `${voice.name} - ${voice.lang}`
                  });
                }
              }}
              className="w-full p-4 text-xl border-4 border-purple-300 rounded-lg bg-white"
            >
              {voices.map((voice) => (
                <option key={voice.name} value={voice.name}>
                  {voice.name.includes('Google') ? '🌟 ' : ''}
                  {voice.name} - {voice.lang}
                  {voice.lang.includes('AR') ? ' 🇦🇷' : ''}
                  {voice.lang.includes('MX') ? ' 🇲🇽' : ''}
                  {voice.lang.includes('ES') && !voice.lang.includes('AR') && !voice.lang.includes('MX') ? ' 🇪🇸' : ''}
                </option>
              ))}
            </select>
            
            {selectedVoice && (
              <div className="bg-white p-4 rounded-lg border-2 border-purple-200">
                <p className="text-lg font-semibold text-purple-900">
                  ✅ Voz actual: {selectedVoice.name}
                </p>
                <p className="text-base text-gray-700">
                  Idioma: {selectedVoice.lang}
                  {selectedVoice.lang.includes('AR') && ' (Argentina 🇦🇷)'}
                  {selectedVoice.lang.includes('MX') && ' (México 🇲🇽)'}
                  {selectedVoice.lang.includes('ES') && !selectedVoice.lang.includes('AR') && !selectedVoice.lang.includes('MX') && ' (España 🇪🇸)'}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-yellow-100 border-2 border-yellow-400 rounded-lg p-4">
            <p className="text-lg text-yellow-900">
              ⚠️ Cargando voces... Si no aparecen, recarga la página.
            </p>
          </div>
        )}
      </Card>

      {/* PASO 4: Leer Texto */}
      <Card className="p-8 bg-blue-50 border-4 border-blue-300">
        <h3 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
          PASO 4: Prueba con Texto
        </h3>
        
        <p className="text-xl md:text-2xl text-gray-700 mb-4">
          Escribe algo y escúchalo con la voz seleccionada:
        </p>
        
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Escribe aquí el texto que quieres escuchar..."
          className="mb-6 min-h-[150px] text-xl md:text-2xl p-6 border-4"
        />
        
        <Button
          onClick={speakText}
          disabled={!text.trim() || playing}
          className="w-full h-24 text-2xl md:text-3xl font-bold bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
        >
          <Volume2 className="w-10 h-10 mr-3" />
          🔊 LEER TEXTO
        </Button>
      </Card>

      {/* Nota Importante */}
      <Card className="p-6 bg-yellow-50 border-4 border-yellow-400">
        <h4 className="text-2xl md:text-3xl font-bold text-yellow-900 mb-3">
          ⚠️ Nota Importante
        </h4>
        <p className="text-lg md:text-xl text-yellow-900">
          Esta versión graba tu voz y te permite escucharla. 
          Para usar tu voz grabada para leer cualquier texto (clonación real), 
          necesitarías una API de IA como ElevenLabs. Por ahora, el texto se lee 
          con la mejor voz del sistema disponible.
        </p>
      </Card>

      {/* Log Técnico (Colapsable) */}
      <details className="bg-gray-900 rounded-xl overflow-hidden">
        <summary className="p-4 cursor-pointer text-xl text-green-400 font-bold hover:bg-gray-800">
          🔧 Ver Información Técnica
        </summary>
        <div className="p-4 text-green-400 font-mono text-base h-48 overflow-y-auto">
          {log.length === 0 ? (
            <div className="text-gray-500">Esperando...</div>
          ) : (
            log.map((msg, i) => <div key={i}>{msg}</div>)
          )}
        </div>
      </details>
    </div>
  );
};

export default SimpleVoiceClone;
