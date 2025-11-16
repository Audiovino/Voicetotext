import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Upload, Play, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { cloneVoiceElevenLabs, textToSpeechElevenLabs, verifyElevenLabsKey } from '@/services/elevenlabs';

interface VoiceCloneUploadProps {
  text: string;
}

const VoiceCloneUpload = ({ text }: VoiceCloneUploadProps) => {
  const [apiKey, setApiKey] = useState('');
  const [voiceFile, setVoiceFile] = useState<File | null>(null);
  const [voiceUrl, setVoiceUrl] = useState('');
  const [clonedVoiceId, setClonedVoiceId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [step, setStep] = useState<'upload' | 'clone' | 'ready'>('upload');

  // Manejar subida de archivo
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validar tipo de archivo
      const validTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/webm', 'audio/ogg'];
      if (!validTypes.includes(file.type)) {
        toast.error('Formato no válido. Usa MP3, WAV, WEBM u OGG');
        return;
      }
      
      // Validar tamaño (máximo 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error('El archivo es muy grande. Máximo 10MB');
        return;
      }
      
      setVoiceFile(file);
      toast.success('Archivo cargado correctamente');
    }
  };

  // Manejar URL de audio
  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVoiceUrl(e.target.value);
  };

  // Cargar audio desde URL
  const loadAudioFromUrl = async () => {
    if (!voiceUrl) {
      toast.error('Ingresa una URL válida');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(voiceUrl);
      if (!response.ok) throw new Error('No se pudo cargar el audio');
      
      const blob = await response.blob();
      const file = new File([blob], 'voice-sample.mp3', { type: blob.type });
      setVoiceFile(file);
      toast.success('Audio cargado desde URL');
    } catch (error) {
      toast.error('Error al cargar el audio desde la URL');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  // Clonar voz con ElevenLabs
  const handleCloneVoice = async () => {
    if (!apiKey) {
      toast.error('Ingresa tu API Key de ElevenLabs');
      return;
    }

    if (!voiceFile) {
      toast.error('Primero carga un archivo de audio');
      return;
    }

    setIsLoading(true);
    try {
      // Verificar API key
      const isValid = await verifyElevenLabsKey(apiKey);
      if (!isValid) {
        toast.error('API Key inválida');
        setIsLoading(false);
        return;
      }

      // Clonar voz
      toast.info('Clonando tu voz... Esto puede tomar unos segundos');
      const voiceId = await cloneVoiceElevenLabs(
        apiKey,
        'Mi Voz Clonada',
        voiceFile
      );

      setClonedVoiceId(voiceId);
      setStep('ready');
      toast.success('¡Voz clonada exitosamente! 🎉');
    } catch (error) {
      toast.error('Error al clonar la voz');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  // Reproducir con voz clonada
  const handlePlayWithClonedVoice = async () => {
    if (!clonedVoiceId || !apiKey) {
      toast.error('Primero clona tu voz');
      return;
    }

    if (!text) {
      toast.error('No hay texto para reproducir');
      return;
    }

    setIsPlaying(true);
    try {
      toast.info('Generando audio con tu voz...');
      const audioBlob = await textToSpeechElevenLabs(apiKey, text, clonedVoiceId);
      
      // Reproducir audio
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      
      audio.onended = () => {
        setIsPlaying(false);
        URL.revokeObjectURL(audioUrl);
      };
      
      audio.onerror = () => {
        setIsPlaying(false);
        toast.error('Error al reproducir el audio');
      };
      
      await audio.play();
      toast.success('Reproduciendo con tu voz clonada');
    } catch (error) {
      toast.error('Error al generar el audio');
      console.error(error);
      setIsPlaying(false);
    }
  };

  return (
    <Card className="p-8">
      <h3 className="text-3xl md:text-4xl font-bold mb-6">🎭 Clonación de Voz (Premium)</h3>

      {/* Paso 1: API Key */}
      {step === 'upload' && (
        <>
          <div className="mb-6">
            <label className="block text-lg md:text-xl font-medium mb-3">
              API Key de ElevenLabs
            </label>
            <Input
              type="password"
              placeholder="sk-..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full text-lg p-4"
            />
            <p className="text-base text-gray-500 mt-2">
              Obtén tu API key gratis en{' '}
              <a 
                href="https://elevenlabs.io" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline font-semibold"
              >
                elevenlabs.io
              </a>
            </p>
          </div>

          {/* Opción 1: Subir archivo */}
          <div className="mb-6">
            <label className="block text-lg md:text-xl font-medium mb-3">
              Opción 1: Subir Archivo de Audio
            </label>
            <div className="flex gap-2">
              <Input
                type="file"
                accept="audio/*"
                onChange={handleFileChange}
                className="flex-1 text-base p-3"
              />
              {voiceFile && (
                <CheckCircle className="h-8 w-8 text-green-500" />
              )}
            </div>
            <p className="text-base text-gray-500 mt-2">
              Formatos: MP3, WAV, WEBM, OGG (máx. 10MB)
            </p>
          </div>

          {/* Opción 2: URL */}
          <div className="mb-6">
            <label className="block text-lg md:text-xl font-medium mb-3">
              Opción 2: URL del Audio
            </label>
            <div className="flex gap-2">
              <Input
                type="url"
                placeholder="https://ejemplo.com/mi-voz.mp3"
                value={voiceUrl}
                onChange={handleUrlChange}
                className="flex-1 text-lg p-4"
              />
              <Button
                onClick={loadAudioFromUrl}
                disabled={isLoading || !voiceUrl}
                variant="outline"
                className="px-6"
              >
                {isLoading ? (
                  <Loader2 className="h-6 w-6 animate-spin" />
                ) : (
                  <Upload className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>

          {/* Botón para clonar */}
          <Button
            onClick={handleCloneVoice}
            disabled={isLoading || !apiKey || !voiceFile}
            className="w-full py-8 text-xl md:text-2xl bg-purple-500 hover:bg-purple-600"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-3 h-8 w-8 animate-spin" />
                Clonando Voz...
              </>
            ) : (
              <>
                <Upload className="mr-3 h-8 w-8" />
                Clonar Mi Voz
              </>
            )}
          </Button>
        </>
      )}

      {/* Paso 2: Voz Clonada Lista */}
      {step === 'ready' && (
        <>
          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 mb-6">
            <div className="flex items-center gap-3 text-green-800">
              <CheckCircle className="h-8 w-8" />
              <span className="font-medium text-xl">¡Tu voz ha sido clonada exitosamente!</span>
            </div>
          </div>

          <Button
            onClick={handlePlayWithClonedVoice}
            disabled={isPlaying || !text}
            className="w-full py-8 text-xl md:text-2xl bg-purple-500 hover:bg-purple-600 mb-4"
          >
            {isPlaying ? (
              <>
                <Loader2 className="mr-3 h-8 w-8 animate-spin" />
                Generando Audio...
              </>
            ) : (
              <>
                <Play className="mr-3 h-8 w-8" />
                Reproducir con Mi Voz
              </>
            )}
          </Button>

          <Button
            onClick={() => setStep('upload')}
            variant="outline"
            className="w-full py-6 text-lg"
          >
            Clonar Otra Voz
          </Button>
        </>
      )}

      {/* Información */}
      <div className="bg-purple-50 rounded-lg p-6 mt-6">
        <p className="text-lg md:text-xl text-purple-800">
          <strong>💡 Sobre la Clonación de Voz:</strong>
        </p>
        <ul className="text-base md:text-lg text-purple-700 mt-3 space-y-2 list-disc list-inside">
          <li>Necesitas una cuenta en ElevenLabs (gratis)</li>
          <li>Usa un audio claro de 30 segundos mínimo</li>
          <li>Mejor calidad = mejor clonación</li>
          <li>La voz clonada se guarda en tu cuenta</li>
        </ul>
      </div>

      {/* Advertencia */}
      <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6 mt-6">
        <div className="flex items-start gap-3 text-yellow-800">
          <AlertCircle className="h-7 w-7 mt-0.5" />
          <div className="text-base md:text-lg">
            <strong>Importante:</strong> Solo clona tu propia voz o voces con permiso explícito. 
            El uso indebido de clonación de voz puede tener consecuencias legales.
          </div>
        </div>
      </div>
    </Card>
  );
};

export default VoiceCloneUpload;
