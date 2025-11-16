import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Eye, 
  Sun, 
  Moon, 
  Glasses, 
  Shield,
  Type,
  Zap,
  Settings,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ContrastMode, FontSize } from '@/contexts/AccessibilityContext';

const AccessibilityControls = () => {
  const {
    contrastMode,
    setContrastMode,
    fontSize,
    setFontSize,
    reducedMotion,
    setReducedMotion,
  } = useAccessibility();
  
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);

  const contrastModes: { value: ContrastMode; label: string; icon: any; description: string }[] = [
    {
      value: 'normal',
      label: t('accessibility.modes.normal'),
      icon: Eye,
      description: t('accessibility.modes.normalDesc')
    },
    {
      value: 'high',
      label: t('accessibility.modes.high'),
      icon: Sun,
      description: t('accessibility.modes.highDesc')
    },
    {
      value: 'high-dark',
      label: t('accessibility.modes.highDark'),
      icon: Moon,
      description: t('accessibility.modes.highDarkDesc')
    },
    {
      value: 'yellow',
      label: t('accessibility.modes.yellow'),
      icon: Glasses,
      description: t('accessibility.modes.yellowDesc')
    },
    {
      value: 'dark',
      label: t('accessibility.modes.dark'),
      icon: Moon,
      description: t('accessibility.modes.darkDesc')
    },
    {
      value: 'blue-light',
      label: t('accessibility.modes.blueLight'),
      icon: Shield,
      description: t('accessibility.modes.blueLightDesc')
    }
  ];

  const fontSizes: { value: FontSize; label: string; size: string }[] = [
    { value: 'normal', label: t('accessibility.sizes.normal'), size: '16px' },
    { value: 'large', label: t('accessibility.sizes.large'), size: '18px' },
    { value: 'xlarge', label: t('accessibility.sizes.xlarge'), size: '20px' }
  ];

  return (
    <Card className="p-6 sticky top-4 z-10 max-h-[90vh] flex flex-col">
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Settings className="h-5 w-5 text-primary" />
          <h3 className="text-xl font-bold">{t('accessibility.title')}</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-label={isExpanded ? 'Ocultar controles' : 'Mostrar controles'}
        >
          {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </Button>
      </div>

      {isExpanded && (
        <div className="space-y-6 overflow-y-auto pr-2 flex-1" style={{ maxHeight: 'calc(90vh - 80px)' }}>
          {/* Modos de Contraste */}
          <div>
            <label className="block text-sm font-semibold mb-3">
              🎨 {t('accessibility.contrast')}
            </label>
            <div className="grid grid-cols-1 gap-2">
              {contrastModes.map((mode) => {
                const Icon = mode.icon;
                return (
                  <Button
                    key={mode.value}
                    variant={contrastMode === mode.value ? 'default' : 'outline'}
                    onClick={() => setContrastMode(mode.value)}
                    className="w-full justify-start h-auto py-3"
                  >
                    <Icon className="h-5 w-5 mr-3 flex-shrink-0" />
                    <div className="text-left flex-1">
                      <div className="font-semibold">{mode.label}</div>
                      <div className="text-xs opacity-75">{mode.description}</div>
                    </div>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Tamaño de Fuente */}
          <div>
            <label className="block text-sm font-semibold mb-3">
              <Type className="inline h-4 w-4 mr-1" />
              {t('accessibility.fontSize')}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {fontSizes.map((size) => (
                <Button
                  key={size.value}
                  variant={fontSize === size.value ? 'default' : 'outline'}
                  onClick={() => setFontSize(size.value)}
                  className="flex flex-col items-center py-4 h-auto"
                >
                  <span className="font-semibold">{size.label}</span>
                  <span className="text-xs opacity-75">{size.size}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Movimiento Reducido */}
          <div>
            <label className="flex items-center justify-between">
              <span className="text-sm font-semibold">
                <Zap className="inline h-4 w-4 mr-1" />
                {t('accessibility.reduceMotion')}
              </span>
              <Button
                variant={reducedMotion ? 'default' : 'outline'}
                size="sm"
                onClick={() => setReducedMotion(!reducedMotion)}
              >
                {reducedMotion ? t('accessibility.enabled') : t('accessibility.disabled')}
              </Button>
            </label>
            <p className="text-xs text-gray-600 mt-1">
              Reduce movimientos para personas sensibles al mareo
            </p>
          </div>

          {/* Información */}
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>💡 Guía de Modos:</strong>
            </p>
            <ul className="text-sm text-blue-700 mt-2 space-y-2 list-disc list-inside">
              <li><strong>Lentes Amarillos:</strong> Tonos crema suaves, sin blancos brillantes. Perfecto si el blanco te molesta o usas lentes amarillos para fotofobia.</li>
              <li><strong>Modo Oscuro:</strong> Fondo negro, reduce fatiga visual y sensibilidad a la luz brillante.</li>
              <li><strong>Filtro Luz Azul:</strong> Tonos cálidos para uso nocturno, reduce luz azul que afecta el sueño.</li>
              <li><strong>Alto Contraste:</strong> Blanco y negro puro para máxima legibilidad.</li>
            </ul>
          </div>

          {/* Configuración Actual */}
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm font-semibold text-green-800 mb-2">
              ✅ Configuración Actual:
            </p>
            <ul className="text-sm text-green-700 space-y-1">
              <li>Contraste: <strong>{contrastModes.find(m => m.value === contrastMode)?.label}</strong></li>
              <li>Tamaño: <strong>{fontSizes.find(s => s.value === fontSize)?.label}</strong></li>
              <li>Animaciones: <strong>{reducedMotion ? 'Reducidas' : 'Normales'}</strong></li>
            </ul>
            <p className="text-xs text-green-600 mt-2">
              Tu configuración se guarda automáticamente
            </p>
          </div>
        </div>
      )}

      {/* Vista Compacta */}
      {!isExpanded && (
        <div className="text-sm text-gray-600">
          <p>
            Modo: <strong>{contrastModes.find(m => m.value === contrastMode)?.label}</strong>
          </p>
          <p className="text-xs mt-1">
            Haz clic para ver más opciones
          </p>
        </div>
      )}
    </Card>
  );
};

export default AccessibilityControls;
