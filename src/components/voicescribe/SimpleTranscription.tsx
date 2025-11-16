import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from "@/components/ui/card";

const SimpleTranscription = () => {
  const [text, setText] = useState('');
  const [recording, setRecording] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const recognitionRef = useRef<any>(null);

  const addLog = (msg: string) => {
    console.log(msg);
    setLog(prev => [...prev, msg].slice(-15));
  };

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      addLog('❌ No soportado');
      return;
    }

    addLog('✅ Inicializando...');
    
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'es-ES';

    recognition.onstart = () => {
      addLog('✅ INICIADO');
      setRecording(true);
    };

    recognition.onaudiostart = () => addLog('🎤 AUDIO CAPTURADO');
    recognition.onsoundstart = () => addLog('🔊 SONIDO DETECTADO');
    recognition.onspeechstart = () => addLog('🗣️ VOZ DETECTADA');

    recognition.onresult = (event: any) => {
      let final = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript + ' ';
        }
      }
      if (final) {
        addLog(`📝 "${final}"`);
        setText(prev => prev + final);
      }
    };

    recognition.onend = () => {
      addLog('⏹️ DETENIDO');
      setRecording(false);
    };

    recognition.onerror = (e: any) => {
      addLog(`❌ ERROR: ${e.error}`);
      setRecording(false);
    };

    recognitionRef.current = recognition;
    addLog('✅ Listo para usar');

    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
    };
  }, []);

  const start = async () => {
    if (!recognitionRef.current || recording) return;
    
    try {
      addLog('🔑 Pidiendo permisos...');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      addLog('✅ Permisos OK');
      stream.getTracks().forEach(t => t.stop());
      
      await new Promise(r => setTimeout(r, 200));
      
      addLog('🎬 Iniciando...');
      recognitionRef.current.start();
    } catch (err: any) {
      addLog(`❌ ${err.message}`);
    }
  };

  const stop = () => {
    if (recognitionRef.current && recording) {
      recognitionRef.current.stop();
    }
  };

  return (
    <div className="space-y-6">
      {/* Estado Visual Grande */}
      <div className={`text-center p-8 rounded-2xl border-4 transition-all ${
        recording 
          ? 'bg-red-50 border-red-500 animate-pulse' 
          : 'bg-gray-50 border-gray-300'
      }`}>
        <div className="text-6xl mb-4">
          {recording ? '🔴' : '⚪'}
        </div>
        <div className="text-3xl md:text-4xl font-bold">
          {recording ? 'GRABANDO...' : 'Listo para grabar'}
        </div>
        <div className="text-xl md:text-2xl text-gray-600 mt-2">
          {recording ? 'Habla ahora' : 'Presiona el botón para comenzar'}
        </div>
      </div>

      {/* Botones Grandes y Claros */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button 
          onClick={start} 
          disabled={recording}
          className="h-24 text-2xl md:text-3xl font-bold bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50"
        >
          {recording ? '🔴 Grabando...' : '🎤 INICIAR'}
        </Button>
        
        <Button 
          onClick={stop} 
          disabled={!recording}
          className="h-24 text-2xl md:text-3xl font-bold bg-red-600 hover:bg-red-700 disabled:opacity-50"
        >
          ⏹️ DETENER
        </Button>
        
        <Button 
          onClick={() => setText('')}
          variant="outline"
          className="h-24 text-2xl md:text-3xl font-bold border-4"
        >
          🗑️ LIMPIAR
        </Button>
      </div>

      {/* Texto Transcrito */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h4 className="text-2xl md:text-3xl font-bold text-gray-900">
            📝 Tu Texto
          </h4>
          <span className="text-xl text-gray-600 font-semibold">
            {text.length} caracteres
          </span>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-64 p-6 border-4 border-gray-300 rounded-xl text-xl md:text-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200"
          placeholder="Tu voz aparecerá aquí como texto..."
        />
      </div>

      {/* Instrucciones Simples */}
      <Card className="p-6 bg-blue-50 border-4 border-blue-300">
        <h4 className="text-2xl md:text-3xl font-bold text-blue-900 mb-4">
          📋 Cómo Usar
        </h4>
        <ol className="space-y-3 text-xl md:text-2xl text-blue-800">
          <li className="flex items-start gap-3">
            <span className="font-bold text-blue-600">1.</span>
            <span>Presiona el botón <strong>"🎤 INICIAR"</strong></span>
          </li>
          <li className="flex items-start gap-3">
            <span className="font-bold text-blue-600">2.</span>
            <span>Permite el acceso al micrófono cuando te lo pida</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="font-bold text-blue-600">3.</span>
            <span>Habla claro y despacio en español</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="font-bold text-blue-600">4.</span>
            <span>Presiona <strong>"⏹️ DETENER"</strong> cuando termines</span>
          </li>
        </ol>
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

export default SimpleTranscription;
