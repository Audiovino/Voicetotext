import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Volume2, VolumeX } from 'lucide-react';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';

interface VoiceControlsProps {
  text: string;
}

const VoiceControls = ({ text }: VoiceControlsProps) => {
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);

  const {
    speak,
    stop: stopSpeaking,
    isSpeaking,
    isSupported,
    voices,
    selectedVoice,
    setSelectedVoice,
  } = useSpeechSynthesis({
    lang: 'es-ES',
    rate,
    pitch,
  });

  const handleToggleSpeaking = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else if (text) {
      speak(text);
    }
  };

  // Filtrar y ordenar voces en español por calidad
  const spanishVoices = voices
    .filter(voice => voice.lang.startsWith('es'))
    .sort((a, b) => {
      // Priorizar voces premium/naturales
      const aScore = getVoiceQualityScore(a);
      const bScore = getVoiceQualityScore(b);
      return bScore - aScore;
    });

  // Función para evaluar calidad de voz
  function getVoiceQualityScore(voice: SpeechSynthesisVoice): number {
    let score = 0;
    const name = voice.name.toLowerCase();
    
    // Voces premium/naturales (Google, Microsoft Neural, etc.)
    if (name.includes('neural') || name.includes('premium')) score += 100;
    if (name.includes('google')) score += 50;
    if (name.includes('microsoft')) score += 40;
    if (name.includes('natural')) score += 30;
    
    // Voces específicas de España (más naturales para español)
    if (voice.lang === 'es-ES') score += 20;
    if (name.includes('spain') || name.includes('españa')) score += 15;
    
    // Voces femeninas suelen sonar más naturales
    if (name.includes('female') || name.includes('woman') || name.includes('helena') || name.includes('monica')) score += 10;
    
    return score;
  }

  return (
    <Card className="p-6">
      <h3 className="text-2xl font-bold mb-4">Reproducción de Voz</h3>

      {/* Selector de Voz */}
      {isSupported && spanishVoices.length > 0 && (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">
            Seleccionar Voz {selectedVoice && (
              <span className="text-xs text-gray-500">
                ({selectedVoice.localService ? 'Local' : 'Online'})
              </span>
            )}
          </label>
          <select
            className="w-full p-3 border rounded-lg bg-white hover:border-primary transition-colors"
            value={selectedVoice?.name || ''}
            onChange={(e) => {
              const voice = voices.find(v => v.name === e.target.value);
              if (voice) setSelectedVoice(voice);
            }}
          >
            {spanishVoices.map((voice) => (
              <option key={voice.name} value={voice.name}>
                {voice.name} 
                {voice.name.toLowerCase().includes('neural') && ' ⭐'}
                {voice.name.toLowerCase().includes('premium') && ' 💎'}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            💡 Tip: Las voces marcadas con ⭐ o 💎 suenan más naturales
          </p>
        </div>
      )}

      {/* Control de Velocidad */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">
          Velocidad: {rate.toFixed(1)}x
        </label>
        <Slider
          value={[rate]}
          onValueChange={(value) => setRate(value[0])}
          min={0.5}
          max={2}
          step={0.1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Lento (0.5x)</span>
          <span>Normal (1x)</span>
          <span>Rápido (2x)</span>
        </div>
      </div>

      {/* Control de Tono */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">
          Tono: {pitch.toFixed(1)}
        </label>
        <Slider
          value={[pitch]}
          onValueChange={(value) => setPitch(value[0])}
          min={0.5}
          max={2}
          step={0.1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Grave (0.5)</span>
          <span>Normal (1)</span>
          <span>Agudo (2)</span>
        </div>
      </div>

      {/* Botón de Reproducción */}
      <Button
        onClick={handleToggleSpeaking}
        disabled={!isSupported || !text}
        className={`w-full py-6 text-lg mb-4 ${
          isSpeaking 
            ? 'bg-red-500 hover:bg-red-600' 
            : 'bg-blue-500 hover:bg-blue-600'
        }`}
      >
        {isSpeaking ? (
          <>
            <VolumeX className="mr-2 h-6 w-6" />
            Detener Reproducción
          </>
        ) : (
          <>
            <Volume2 className="mr-2 h-6 w-6" />
            Reproducir Texto
          </>
        )}
      </Button>

      {/* Tips */}
      <div className="bg-blue-50 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <strong>💡 Tips para mejor calidad:</strong>
        </p>
        <ul className="text-sm text-blue-700 mt-2 space-y-1 list-disc list-inside">
          <li>Usa voces marcadas con ⭐ (Neural) o 💎 (Premium)</li>
          <li>Velocidad 0.9-1.1x suena más natural</li>
          <li>Mantén el tono en 1.0 para voz realista</li>
          <li>Las voces de Google suelen ser las mejores</li>
        </ul>
      </div>
    </Card>
  );
};

export default VoiceControls;
