import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from "@/components/ui/card";
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mic, Square, Volume2, Download, Trash2, Key, Sparkles } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { 
  saveCoquiVoiceProfile, 
  loadCoquiVoiceProfile, 
  deleteCoquiVoiceProfile,
  textToSpeechCoqui 
} from '@/services/coquiTTS';
import {
  cloneVoiceElevenLabs,
  textToSpeechElevenLabs,
  verifyElevenLabsKey
} from '@/services/elevenlabs';

const AdvancedVoiceClone = () => {
  const [mode, setMode] = useState<'free' | 'premium'>('free');
  const [recording, setRecording] = useState(false);
  const [hasRecording, setHasRecording] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [text, setText] = useState('');
  const [log, setLog] = useState<string[]>([]);
  const [apiKey, setApiKey] = useState('');
  const [voiceId, setVoiceId] = useState('');
  const [processing, setProcessing] = useState(false);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioBlobRef = useRef<Blob | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const { toast } = useToast();

  const addLog = (msg: string) => {
    console.log(msg);
    setLog(prev => [...prev, `${new Date().toLocaleTimeString()}: ${msg}`].slice(-12));
  };

  // Grabar voz
  const startRecording = async () => {
    try {
      addLog('🎤 Solicitando micrófono...');
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        }
      });
      
      addLog('✅ Micrófono obtenido');
      
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus'
      });
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        audioBlobRef.current = audioBlob;
        
        addLog(`✅ Audio guardado: ${(audioBlob.size / 1024).toFixed(2)} KB`);
        setHasRecording(true);
        
        stream.getTracks().forEach(track => track.stop());
        
        toast({
          title: "Voz grabada",
          description: `${(audioBlob.size / 1024).toFixed(2)} KB capturados`
        });
      };

      mediaRecorder.start();
      setRecording(true);
      addLog('🔴 Grabando... Habla durante 30-60 segundos');
      
      toast({
        title: "Grabando",
        description: "Habla claramente durante 30-60 segundos para mejor calidad"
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

  // Modo Gratuito (Coqui/Web Speech)
  const saveVoiceFree = async () => {
    if (!audioBlobRef.current) {
      toast({
        title: "Error",
        description: "Primero graba tu voz",
        variant: "destructive"
      });
      return;
    }

    try {
      addLog('💾 Guardando perfil de voz...');
      await saveCoquiVoiceProfile(audioBlobRef.current);
      addLog('✅ Perfil guardado localmente');
      
      toast({
        title: "Perfil guardado",
        description: "Tu voz ha sido guardada en el navegador"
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

  const speakTextFree = async () => {
    if (!text.trim()) {
      toast({
        title: "Error",
        description: "Escribe algo primero",
        variant: "destructive"
      });
      return;
    }

    try {
      setPlaying(true);
      addLog('🔊 Generando audio...');
      
      const profile = loadCoquiVoiceProfile();
      const audioBlob = await textToSpeechCoqui(text, profile);
      
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audioRef.current = audio;

      audio.onended = () => {
        setPlaying(false);
        URL.revokeObjectURL(audioUrl);
        addLog('✅ Reproducción completada');
      };

      audio.play();
      addLog('🔊 Reproduciendo...');
      
      toast({
        title: "Reproduciendo",
        description: "Usando voz mejorada del sistema"
      });
    } catch (error: any) {
      setPlaying(false);
      addLog(`❌ Error: ${error.message}`);
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  // Modo Premium (ElevenLabs)
  const verifyApiKey = async () => {
    if (!apiKey.trim()) {
      toast({
        title: "Error",
        description: "Ingresa tu API key",
        variant: "destructive"
      });
      return;
    }

    try {
      addLog('🔑 Verificando API key...');
      const isValid = await verifyElevenLabsKey(apiKey);
      
      if (isValid) {
        addLog('✅ API key válida');
        localStorage.setItem('elevenlabs_api_key', apiKey);
        toast({
          title: "API key válida",
          description: "Puedes clonar tu voz ahora"
        });
      } else {
        addLog('❌ API key inválida');
        toast({
          title: "API key inválida",
          description: "Verifica tu API key",
          variant: "destructive"
        });
      }
    } catch (error: any) {
      addLog(`❌ Error: ${error.message}`);
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  const cloneVoicePremium = async () => {
    if (!audioBlobRef.current) {
      toast({
        title: "Error",
        description: "Primero graba tu voz",
        variant: "destructive"
      });
      return;
    }

    if (!apiKey.trim()) {
      toast({
        title: "Error",
        description: "Ingresa tu API key de ElevenLabs",
        variant: "destructive"
      });
      return;
    }

    try {
      setProcessing(true);
      addLog('🤖 Clonando voz con IA...');
      
      const clonedVoiceId = await cloneVoiceElevenLabs(
        apiKey,
        `Mi Voz ${Date.now()}`,
        audioBlobRef.current
      );
      
      setVoiceId(clonedVoiceId);
      localStorage.setItem('elevenlabs_voice_id', clonedVoiceId);
      
      addLog(`✅ Voz clonada: ${clonedVoiceId}`);
      toast({
        title: "¡Voz clonada!",
        description: "Tu voz ha sido clonada con IA"
      });
    } catch (error: any) {
      addLog(`❌ Error: ${error.message}`);
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setProcessing(false);
    }
  };

  const speakTextPremium = async () => {
    if (!text.trim()) {
      toast({
        title: "Error",
        description: "Escribe algo primero",
        variant: "destructive"
      });
      return;
    }

    if (!voiceId) {
      toast({
        title: "Error",
        description: "Primero clona tu voz",
        variant: "destructive"
      });
      return;
    }

    try {
      setPlaying(true);
      setProcessing(true);
      addLog('🤖 Generando audio con tu voz clonada...');
      
      const audioBlob = await textToSpeechElevenLabs(apiKey, text, voiceId);
      
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audioRef.current = audio;

      audio.onended = () => {
        setPlaying(false);
        URL.revokeObjectURL(audioUrl);
        addLog('✅ Reproducción completada');
      };

      audio.play();
      addLog('🔊 Reproduciendo con tu voz clonada...');
      
      toast({
        title: "Reproduciendo",
        description: "Usando tu voz clonada con IA"
      });
    } catch (error: any) {
      setPlaying(false);
      addLog(`❌ Error: ${error.message}`);
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setProcessing(false);
    }
  };

  const stopPlaying = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setPlaying(false);
    }
  };

  const clearAll = () => {
    deleteCoquiVoiceProfile();
    localStorage.removeItem('elevenlabs_voice_id');
    setHasRecording(false);
    setVoiceId('');
    audioBlobRef.current = null;
    addLog('🗑️ Todo eliminado');
    toast({
      title: "Limpiado",
      description: "Todos los datos han sido eliminados"
    });
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">Clonación de Voz Avanzada</h2>
        <p className="text-center text-gray-600 mb-8">
          Elige entre modo gratuito (local) o premium (IA de alta calidad)
        </p>

        <Card className="p-6 space-y-6">
          <Tabs value={mode} onValueChange={(v) => setMode(v as any)}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="free" className="gap-2">
                <Sparkles className="w-4 h-4" />
                Modo Gratuito
              </TabsTrigger>
              <TabsTrigger value="premium" className="gap-2">
                <Key className="w-4 h-4" />
                Modo Premium (IA)
              </TabsTrigger>
            </TabsList>

            {/* Paso 1: Grabar (común para ambos) */}
            <div className="mt-6">
              <h3 className="text-xl font-bold mb-4">Paso 1: Graba tu voz</h3>
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <p className="text-sm text-blue-900 mb-2">
                  Lee este texto durante 30-60 segundos:
                </p>
                <p className="text-base text-blue-800 italic">
                  "Hola, mi nombre es [tu nombre]. Esta es una muestra de mi voz para crear un perfil personalizado. 
                  Me gusta usar la tecnología para hacer mi vida más fácil y accesible. 
                  Esta aplicación me ayudará a escuchar textos con mi propia voz. 
                  Espero que la calidad sea buena y que suene natural cuando lea cualquier texto."
                </p>
              </div>

              <div className="flex gap-4 justify-center">
                {!recording ? (
                  <Button
                    onClick={startRecording}
                    size="lg"
                    className="bg-red-600 hover:bg-red-700 text-white px-8 py-6"
                  >
                    <Mic className="w-6 h-6 mr-2" />
                    Grabar Mi Voz
                  </Button>
                ) : (
                  <Button
                    onClick={stopRecording}
                    size="lg"
                    className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-6 animate-pulse"
                  >
                    <Square className="w-6 h-6 mr-2" />
                    Detener
                  </Button>
                )}
              </div>
            </div>

            {/* Modo Gratuito */}
            <TabsContent value="free" className="space-y-4">
              <div className="bg-green-50 border-2 border-green-200 p-4 rounded-lg">
                <p className="text-sm text-green-900">
                  <strong>✅ Modo Gratuito:</strong> Usa la mejor voz del sistema. 
                  No requiere cuenta ni internet. 100% privado.
                </p>
              </div>

              {hasRecording && (
                <>
                  <div>
                    <h3 className="text-xl font-bold mb-4">Paso 2: Guardar perfil</h3>
                    <Button
                      onClick={saveVoiceFree}
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      <Download className="w-5 h-5 mr-2" />
                      Guardar Perfil Local
                    </Button>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-4">Paso 3: Probar</h3>
                    <Textarea
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="Escribe el texto que quieres escuchar..."
                      className="mb-3 min-h-[100px]"
                    />
                    <div className="flex gap-3">
                      <Button
                        onClick={speakTextFree}
                        disabled={playing || !text.trim()}
                        className="bg-purple-600 hover:bg-purple-700 text-white"
                      >
                        <Volume2 className="w-5 h-5 mr-2" />
                        Leer Texto
                      </Button>
                      {playing && (
                        <Button
                          onClick={stopPlaying}
                          variant="outline"
                        >
                          Detener
                        </Button>
                      )}
                    </div>
                  </div>
                </>
              )}
            </TabsContent>

            {/* Modo Premium */}
            <TabsContent value="premium" className="space-y-4">
              <div className="bg-purple-50 border-2 border-purple-200 p-4 rounded-lg">
                <p className="text-sm text-purple-900 mb-2">
                  <strong>🚀 Modo Premium:</strong> Clonación real con IA (ElevenLabs). 
                  Calidad profesional. Requiere API key gratuita.
                </p>
                <a 
                  href="https://elevenlabs.io" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-purple-700 underline text-sm"
                >
                  Obtener API key gratis →
                </a>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Paso 2: API Key</h3>
                <div className="flex gap-3">
                  <Input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Pega tu API key de ElevenLabs"
                    className="flex-1"
                  />
                  <Button onClick={verifyApiKey} variant="outline">
                    Verificar
                  </Button>
                </div>
              </div>

              {hasRecording && apiKey && (
                <>
                  <div>
                    <h3 className="text-xl font-bold mb-4">Paso 3: Clonar voz</h3>
                    <Button
                      onClick={cloneVoicePremium}
                      disabled={processing || !!voiceId}
                      className="bg-purple-600 hover:bg-purple-700 text-white"
                    >
                      {processing ? 'Clonando...' : voiceId ? '✅ Voz Clonada' : '🤖 Clonar con IA'}
                    </Button>
                  </div>

                  {voiceId && (
                    <div>
                      <h3 className="text-xl font-bold mb-4">Paso 4: Usar tu voz</h3>
                      <Textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Escribe cualquier texto..."
                        className="mb-3 min-h-[100px]"
                      />
                      <div className="flex gap-3">
                        <Button
                          onClick={speakTextPremium}
                          disabled={playing || processing || !text.trim()}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white"
                        >
                          <Volume2 className="w-5 h-5 mr-2" />
                          {processing ? 'Generando...' : 'Escuchar con Mi Voz'}
                        </Button>
                        {playing && (
                          <Button onClick={stopPlaying} variant="outline">
                            Detener
                          </Button>
                        )}
                      </div>
                    </div>
                  )}
                </>
              )}
            </TabsContent>
          </Tabs>

          {/* Log */}
          <div>
            <h3 className="text-sm font-bold mb-2">📊 Log:</h3>
            <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs h-40 overflow-y-auto">
              {log.length === 0 ? (
                <div className="text-gray-500">Esperando...</div>
              ) : (
                log.map((msg, i) => <div key={i}>{msg}</div>)
              )}
            </div>
          </div>

          {/* Limpiar */}
          {hasRecording && (
            <Button
              onClick={clearAll}
              variant="outline"
              className="w-full text-red-600"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Eliminar Todo
            </Button>
          )}
        </Card>
      </div>
    </section>
  );
};

export default AdvancedVoiceClone;
