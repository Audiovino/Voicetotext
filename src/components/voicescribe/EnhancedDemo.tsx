import { useState } from 'react';
import { Mic, MicOff, Copy, Download, Trash2 } from 'lucide-react';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';
import VoiceControls from './VoiceControls';
import SmartVoiceClone from './SmartVoiceClone';

const EnhancedDemo = () => {
  const [savedTranscripts, setSavedTranscripts] = useState<string[]>([]);

  const {
    isListening,
    isSupported: isRecognitionSupported,
    transcript,
    interimTranscript,
    error: recognitionError,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition({
    lang: 'es-ES',
    continuous: true,
    interimResults: true,
  });

  const handleToggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleCopy = async () => {
    if (transcript) {
      await navigator.clipboard.writeText(transcript);
      toast.success('Texto copiado al portapapeles');
    }
  };

  const handleDownload = () => {
    if (transcript) {
      const blob = new Blob([transcript], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `transcripcion-${Date.now()}.txt`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Transcripción descargada');
    }
  };

  const handleSave = () => {
    if (transcript) {
      setSavedTranscripts(prev => [...prev, transcript]);
      toast.success('Transcripción guardada');
      resetTranscript();
    }
  };

  const handleClear = () => {
    resetTranscript();
    toast.info('Transcripción borrada');
  };



  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Demo Mejorada</h2>
          <p className="text-xl text-gray-600">
            Prueba todas las funcionalidades de VoiceScribe
          </p>
        </div>

        {!isRecognitionSupported && (
          <Card className="p-6 mb-6 bg-red-50 border-red-200">
            <p className="text-red-800">
              Tu navegador no soporta reconocimiento de voz. Por favor, usa Chrome, Edge o Safari.
            </p>
          </Card>
        )}

        {recognitionError && (
          <Card className="p-6 mb-6 bg-yellow-50 border-yellow-200">
            <p className="text-yellow-800">{recognitionError}</p>
          </Card>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Panel de Transcripción */}
          <Card className="p-6">
            <h3 className="text-2xl font-bold mb-4">Transcripción en Vivo</h3>
            
            <div className="mb-4">
              <Button
                onClick={handleToggleListening}
                disabled={!isRecognitionSupported}
                className={`w-full py-6 text-lg ${
                  isListening 
                    ? 'bg-red-500 hover:bg-red-600' 
                    : 'bg-green-500 hover:bg-green-600'
                }`}
              >
                {isListening ? (
                  <>
                    <MicOff className="mr-2 h-6 w-6" />
                    Detener Grabación
                  </>
                ) : (
                  <>
                    <Mic className="mr-2 h-6 w-6" />
                    Iniciar Grabación
                  </>
                )}
              </Button>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 min-h-[200px] max-h-[400px] overflow-y-auto">
              <p className="text-gray-800 whitespace-pre-wrap">
                {transcript}
                {interimTranscript && (
                  <span className="text-gray-400 italic">{interimTranscript}</span>
                )}
              </p>
              {!transcript && !interimTranscript && (
                <p className="text-gray-400 italic">
                  Haz clic en "Iniciar Grabación" y comienza a hablar...
                </p>
              )}
            </div>

            <div className="flex gap-2 mt-4">
              <Button onClick={handleCopy} variant="outline" size="sm">
                <Copy className="h-4 w-4 mr-2" />
                Copiar
              </Button>
              <Button onClick={handleDownload} variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Descargar
              </Button>
              <Button onClick={handleSave} variant="outline" size="sm">
                Guardar
              </Button>
              <Button onClick={handleClear} variant="outline" size="sm">
                <Trash2 className="h-4 w-4 mr-2" />
                Borrar
              </Button>
            </div>
          </Card>

          {/* Panel de Síntesis de Voz Mejorado */}
          <VoiceControls text={transcript} />
        </div>

        {/* Clonación de Voz Inteligente */}
        <div className="mb-6">
          <SmartVoiceClone text={transcript} />
        </div>

        {/* Transcripciones Guardadas */}
        {savedTranscripts.length > 0 && (
          <Card className="p-6">
            <h3 className="text-2xl font-bold mb-4">Transcripciones Guardadas</h3>
            <div className="space-y-4">
              {savedTranscripts.map((saved, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm text-gray-500">
                      Transcripción #{index + 1}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSavedTranscripts(prev => prev.filter((_, i) => i !== index));
                        toast.info('Transcripción eliminada');
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-gray-800">{saved}</p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </section>
  );
};

export default EnhancedDemo;
