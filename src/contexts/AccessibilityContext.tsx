import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type ContrastMode = 'normal' | 'high' | 'high-dark' | 'yellow' | 'dark' | 'blue-light';
export type FontSize = 'normal' | 'large' | 'xlarge';

interface AccessibilityContextType {
  contrastMode: ContrastMode;
  setContrastMode: (mode: ContrastMode) => void;
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
  reducedMotion: boolean;
  setReducedMotion: (value: boolean) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [contrastMode, setContrastModeState] = useState<ContrastMode>('normal');
  const [fontSize, setFontSizeState] = useState<FontSize>('normal');
  const [reducedMotion, setReducedMotionState] = useState(false);

  // Cargar preferencias guardadas
  useEffect(() => {
    const savedContrast = localStorage.getItem('accessibility_contrast') as ContrastMode;
    const savedFontSize = localStorage.getItem('accessibility_fontSize') as FontSize;
    const savedMotion = localStorage.getItem('accessibility_reducedMotion') === 'true';

    if (savedContrast) setContrastModeState(savedContrast);
    if (savedFontSize) setFontSizeState(savedFontSize);
    setReducedMotionState(savedMotion);
  }, []);

  // Aplicar modo de contraste
  useEffect(() => {
    const root = document.documentElement;
    
    // Remover clases anteriores
    root.classList.remove('contrast-high', 'contrast-high-dark', 'contrast-yellow', 'contrast-dark', 'contrast-blue-light');
    
    // Aplicar nueva clase
    if (contrastMode !== 'normal') {
      root.classList.add(`contrast-${contrastMode}`);
    }
  }, [contrastMode]);

  // Aplicar tamaño de fuente
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('font-large', 'font-xlarge');
    
    if (fontSize !== 'normal') {
      root.classList.add(`font-${fontSize}`);
    }
  }, [fontSize]);

  // Aplicar movimiento reducido
  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
  }, [reducedMotion]);

  const setContrastMode = (mode: ContrastMode) => {
    setContrastModeState(mode);
    localStorage.setItem('accessibility_contrast', mode);
  };

  const setFontSize = (size: FontSize) => {
    setFontSizeState(size);
    localStorage.setItem('accessibility_fontSize', size);
  };

  const setReducedMotion = (value: boolean) => {
    setReducedMotionState(value);
    localStorage.setItem('accessibility_reducedMotion', value.toString());
  };

  return (
    <AccessibilityContext.Provider
      value={{
        contrastMode,
        setContrastMode,
        fontSize,
        setFontSize,
        reducedMotion,
        setReducedMotion,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
}
