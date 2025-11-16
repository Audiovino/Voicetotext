import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Play, Loader2, Smartphone, Monitor, Zap, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { detectDeviceCapabilities, getDeviceInfo } from '@/utils/deviceDetection';
import CoquiVoiceClone from './CoquiVoiceClone';
import VoiceCloneUpload from './VoiceCloneUpload';

interface SmartVoiceCloneProps {
  text: string;
}

const SmartVoiceClone = ({ text }: SmartVoiceCloneProps) => {
  const [deviceInfo, setDeviceInfo] = useState<ReturnType<typeof detectDeviceCapabilities> | null>(null);
  const [useAPI, setUseAPI] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  useEffect(() => {
    const info = detectDeviceCapabilities();
    setDeviceInfo(info);
    setUseAPI(info.recommendedMethod === 'api');
  }, []);

  if (!deviceInfo) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Información del Dispositivo */}
      <Card className="p-4 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-start gap-3">
          {deviceInfo.isMobile ? (
            <Smartphone className="h-5 w-5 text-blue-600 mt-0.5" />
          ) : (
            <Monitor className="h-5 w-5 text-purple-600 mt-0.5" />
          )}
          <div className="flex-1">
            <h4 className="font-semibold text-gray-800 mb-1">
              {getDeviceInfo()}
            </h4>
            <p className="text-sm text-gray-600">
              {deviceInfo.recommendedMethod === 'api' ? (
                <>
                  <Zap className="inline h-4 w-4 mr-1 text-yellow-500" />
                  Recomendamos usar <strong>clonación premium (API)</strong> para mejor calidad en tu dispositivo
                </>
              ) : (
                <>
                  <Zap className="inline h-4 w-4 mr-1 text-green-500" />
                  Tu dispositivo puede usar <strong>clonación local gratuita</strong> con buena calidad
                </>
              )}
            </p>
          </div>
        </div>
      </Card>

      {/* Selector de Método */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold">Método de Clonación</h4>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            {showAdvanced ? 'Ocultar' : 'Cambiar'}
          </Button>
        </div>

        {showAdvanced && (
          <div className="grid grid-cols-2 gap-3 mb-4">
            <Button
              variant={!useAPI ? 'default' : 'outline'}
              onClick={() => setUseAPI(false)}
              className="flex flex-col items-center py-6 h-auto"
            >
              <Monitor className="h-6 w-6 mb-2" />
              <span className="font-semibold">Local</span>
              <span className="text-xs opacity-75">Gratis, Privado</span>
            </Button>
            <Button
              variant={useAPI ? 'default' : 'outline'}
              onClick={() => setUseAPI(true)}
              className="flex flex-col items-center py-6 h-auto"
            >
              <Zap className="h-6 w-6 mb-2" />
              <span className="font-semibold">Premium</span>
              <span className="text-xs opacity-75">Mejor Calidad</span>
            </Button>
          </div>
        )}

        {/* Advertencia para dispositivos de gama baja */}
        {deviceInfo.isLowEnd && !useAPI && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div className="text-sm text-yellow-800">
                <strong>Aviso:</strong> Tu dispositivo puede tener dificultades con la clonación local.
                Te recomendamos usar el método Premium para mejor experiencia.
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Componente según método seleccionado */}
      {useAPI ? (
        <VoiceCloneUpload text={text} />
      ) : (
        <CoquiVoiceClone text={text} />
      )}

      {/* Comparación de Métodos */}
      <Card className="p-4 bg-gray-50">
        <h4 className="font-semibold mb-3 text-sm">📊 Comparación de Métodos</h4>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <p className="font-semibold text-gray-700 mb-2">🖥️ Local (Gratis)</p>
            <ul className="space-y-1 text-gray-600">
              <li>✅ 100% Gratis</li>
              <li>✅ Privado</li>
              <li>✅ Offline</li>
              <li>⚠️ Calidad variable</li>
              <li>⚠️ Depende del dispositivo</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-gray-700 mb-2">⚡ Premium (API)</p>
            <ul className="space-y-1 text-gray-600">
              <li>✅ Calidad profesional</li>
              <li>✅ Funciona en todos los dispositivos</li>
              <li>✅ Rápido</li>
              <li>⚠️ Requiere API key</li>
              <li>⚠️ Límites en plan gratuito</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SmartVoiceClone;
