# 🎤 VoiceScribe - Documentación Completa

## 📋 Índice
1. [Descripción General](#descripción-general)
2. [Características](#características)
3. [Estructura del Proyecto](#estructura-del-proyecto)
4. [Instalación](#instalación)
5. [Uso](#uso)
6. [Sistema de Traducción](#sistema-de-traducción)
7. [Sistema de Accesibilidad](#sistema-de-accesibilidad)
8. [Componentes Principales](#componentes-principales)
9. [Solución de Problemas](#solución-de-problemas)

---

## 📖 Descripción General

VoiceScribe es una aplicación web de transcripción de voz a texto con características avanzadas de accesibilidad. Permite a los usuarios:
- Transcribir voz a texto en tiempo real
- Clonar voces usando síntesis de voz
- Usar un bloc de notas con entrada por voz
- Acceder a múltiples modos de accesibilidad
- Cambiar entre 3 idiomas (Español, Inglés, Portugués)

---

## ✨ Características

### 🎙️ Transcripción de Voz
- Reconocimiento de voz en tiempo real
- Soporte para múltiples idiomas
- Transcripción continua o por frases
- Exportación de texto

### 🔊 Clonación de Voz
- Grabación de muestra de voz
- Reproducción con voces del sistema
- Selector de voces en español (Argentina, México, España)
- Síntesis de texto a voz

### 📝 Bloc de Notas con Voz
- Transcripción directa a bloc de notas
- Botones para copiar, descargar, guardar
- Guardado automático en localStorage
- Contador de palabras y caracteres

### ♿ Accesibilidad
- **6 Modos de Contraste:**
  - Normal
  - Alto Contraste
  - Alto Contraste Sin Brillo
  - Modo Lentes Amarillos
  - Modo Oscuro
  - Filtro Luz Azul

- **3 Tamaños de Texto:**
  - Normal (16px)
  - Grande (18px)
  - Muy Grande (20px)

- **Reducción de Animaciones**
- **Scroll adaptativo**

### 🌍 Multiidioma
- Español (predeterminado)
- English
- Português
- Cambio instantáneo de idioma
- Persistencia de preferencia

---

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── voicescribe/
│   │   ├── Hero.tsx                    # Página principal
│   │   ├── AccessibilityControls.tsx   # Panel de accesibilidad
│   │   ├── VoiceNotepad.tsx           # Bloc de notas con voz
│   │   ├── SimpleTranscription.tsx    # Transcripción simple
│   │   ├── SimpleVoiceClone.tsx       # Clonación de voz
│   │   ├── AboutHandy.tsx             # Info sobre Handy
│   │   ├── HandyButtons.tsx           # Botones físicos Handy
│   │   └── QuickHelp.tsx              # Ayuda rápida
│   ├── LanguageSelector.tsx           # Selector de idioma
│   └── ui/                            # Componentes UI base
├── contexts/
│   ├── AccessibilityContext.tsx       # Estado de accesibilidad
│   └── LanguageContext.tsx            # Estado de idioma
├── i18n/
│   └── translations.ts                # Traducciones
├── pages/
│   ├── VoiceScribe.tsx               # Página principal
│   └── HandyGuide.tsx                # Guía de Handy
├── hooks/
│   ├── useSpeechRecognition.ts       # Hook de reconocimiento
│   └── useSpeechSynthesis.ts         # Hook de síntesis
└── styles/
    └── accessibility.css              # Estilos de accesibilidad
```

---

## 🚀 Instalación

```bash
# Clonar el repositorio
git clone [URL_DEL_REPO]

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build
```

---

## 💻 Uso

### Iniciar la Aplicación

1. Abre tu navegador en `http://localhost:8080/voicescribe`
2. Permite el acceso al micrófono cuando se solicite
3. Selecciona tu idioma preferido (esquina superior derecha)
4. Elige un modo de accesibilidad si lo necesitas

### Transcribir Voz a Texto

1. Haz clic en "🎤 Transcribir Voz a Texto"
2. Presiona el botón "INICIAR"
3. Habla claramente
4. Presiona "DETENER" cuando termines
5. Copia o descarga tu transcripción

### Usar el Bloc de Notas

1. Haz clic en "📝 Bloc de Notas con Voz"
2. Presiona "Grabar"
3. Habla tu texto
4. Usa los botones para:
   - 📋 Copiar
   - 📥 Descargar
   - 💾 Guardar
   - 🗑️ Limpiar

### Clonar Voz

1. Haz clic en "🔊 Clonar Voz"
2. **PASO 1:** Graba tu voz leyendo el texto de muestra
3. **PASO 2:** Escucha tu grabación
4. **PASO 3:** Selecciona una voz del sistema
5. **PASO 4:** Escribe texto y escúchalo con la voz seleccionada

---

## 🌍 Sistema de Traducción

### Arquitectura

El sistema usa React Context para manejar el estado del idioma:

```typescript
// Uso en componentes
import { useLanguage } from '@/contexts/LanguageContext';

const MyComponent = () => {
  const { t, language, setLanguage } = useLanguage();
  
  return <h1>{t('hero.title')}</h1>;
};
```

### Agregar Nuevas Traducciones

Edita `src/i18n/translations.ts`:

```typescript
export const translations = {
  es: {
    mySection: {
      title: 'Mi Título',
      description: 'Mi descripción'
    }
  },
  en: {
    mySection: {
      title: 'My Title',
      description: 'My description'
    }
  },
  pt: {
    mySection: {
      title: 'Meu Título',
      description: 'Minha descrição'
    }
  }
};
```

Usa en componentes:
```typescript
<h1>{t('mySection.title')}</h1>
<p>{t('mySection.description')}</p>
```

---

## ♿ Sistema de Accesibilidad

### Modos de Contraste

#### 1. Normal
- Colores estándar del diseño
- Sin filtros aplicados

#### 2. Alto Contraste
- Blanco puro (#ffffff) y negro puro (#000000)
- Bordes gruesos (3-5px)
- Texto en negrita (font-weight: 700-800)
- Ratio de contraste: 21:1 (WCAG AAA)

#### 3. Alto Contraste Sin Brillo
- Fondo negro (#1a1a1a)
- Texto gris claro (#e0e0e0)
- Sin blancos brillantes
- Ideal para fotofobia severa

#### 4. Modo Lentes Amarillos
- Tonos crema suaves (#fffef5)
- Filtro sepia(0.25)
- Reduce brillo
- Para usuarios con lentes amarillos

#### 5. Modo Oscuro
- Fondo negro (#1a1a1a)
- Colores vibrantes para botones
- Texto claro (#e0e0e0)
- Reduce fatiga visual

#### 6. Filtro Luz Azul
- Tonos cálidos (#fff8f0)
- Filtro hue-rotate(-5deg)
- Reduce luz azul
- Para uso nocturno

### Tamaños de Texto

Los tamaños se aplican mediante clases CSS:

```css
.font-large {
  font-size: 112.5%; /* 18px */
}

.font-xlarge {
  font-size: 125%; /* 20px */
}
```

### Implementar Accesibilidad

```typescript
import { useAccessibility } from '@/contexts/AccessibilityContext';

const MyComponent = () => {
  const { 
    contrastMode, 
    setContrastMode,
    fontSize,
    setFontSize,
    reducedMotion,
    setReducedMotion
  } = useAccessibility();
  
  return (
    <div>
      <button onClick={() => setContrastMode('dark')}>
        Modo Oscuro
      </button>
    </div>
  );
};
```

---

## 🧩 Componentes Principales

### Hero
Página de inicio con título, descripción y botones principales.

**Props:** Ninguno
**Características:**
- Selector de idioma integrado
- Fondo con imagen
- Texto con sombra para contraste
- Responsive

### VoiceNotepad
Bloc de notas con entrada por voz.

**Características:**
- Grabación continua
- Guardado automático
- Exportación (copiar/descargar)
- Contador de palabras

### SimpleVoiceClone
Clonación de voz con síntesis.

**Características:**
- Grabación de muestra
- Selector de voces
- Reproducción de audio
- Síntesis de texto

### AccessibilityControls
Panel de control de accesibilidad.

**Características:**
- 6 modos de contraste
- 3 tamaños de texto
- Reducción de animaciones
- Scroll interno
- Colapsable

### LanguageSelector
Selector de idioma con banderas.

**Características:**
- 3 idiomas
- Dropdown con banderas
- Persistencia en localStorage
- Responsive

---

## 🔧 Solución de Problemas

### El micrófono no funciona

**Problema:** El navegador no detecta el micrófono

**Soluciones:**
1. Verifica permisos del navegador
2. Usa HTTPS (requerido para Web Speech API)
3. Prueba en Chrome, Edge o Safari
4. Verifica que el micrófono esté conectado

### El texto no se transcribe

**Problema:** Hablas pero no aparece texto

**Soluciones:**
1. Habla más claro y despacio
2. Acerca el micrófono
3. Reduce ruido de fondo
4. Verifica el idioma seleccionado

### Los modos de contraste no funcionan

**Problema:** Al cambiar modo, no se aplican los estilos

**Soluciones:**
1. Recarga la página (Ctrl + F5)
2. Limpia caché del navegador
3. Verifica que los estilos CSS estén cargados
4. Revisa la consola por errores

### El selector de idioma no cambia el texto

**Problema:** Cambias idioma pero el texto no se traduce

**Soluciones:**
1. Verifica que el componente use `useLanguage()`
2. Asegúrate de usar `t('key')` para textos
3. Revisa que la clave exista en translations.ts
4. Recarga la página

### La página no es responsive

**Problema:** En móvil se ve mal

**Soluciones:**
1. Usa clases responsive de Tailwind (sm:, md:, lg:)
2. Verifica viewport meta tag
3. Prueba en diferentes tamaños
4. Usa Chrome DevTools para simular móvil

---

## 📱 Responsive Design

### Breakpoints

```css
/* Mobile First */
/* xs: 0-639px (predeterminado) */
/* sm: 640px+ */
/* md: 768px+ */
/* lg: 1024px+ */
/* xl: 1280px+ */
```

### Ejemplo de Uso

```tsx
<h1 className="text-2xl md:text-4xl lg:text-6xl">
  Título Responsive
</h1>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* Contenido */}
</div>
```

---

## 🎨 Personalización

### Cambiar Colores

Edita `src/index.css`:

```css
:root {
  --primary: 142.1 70.6% 45.3%;
  --secondary: 240 5.9% 10%;
  /* ... más colores */
}
```

### Agregar Nuevo Modo de Contraste

1. Agrega el tipo en `AccessibilityContext.tsx`:
```typescript
export type ContrastMode = 'normal' | 'high' | 'my-mode';
```

2. Agrega estilos en `src/index.css`:
```css
.contrast-my-mode body {
  background: #color;
  color: #color;
}
```

3. Agrega traducción en `translations.ts`
4. Agrega opción en `AccessibilityControls.tsx`

---

## 🚀 Despliegue

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel
```

### Build Manual

```bash
# Compilar
npm run build

# Los archivos estarán en /dist
# Sube a tu servidor web
```

---

## 📄 Licencia

© 2024 VoiceScribe. Todos los derechos reservados.

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-caracteristica`)
3. Commit cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

---

## 📞 Soporte

- **Email:** opusauri@gmail.com
- **WhatsApp:** +54 9 11 6360-1511
- **Sitio:** https://www.opusauri.com

---

## 🙏 Agradecimientos

- OpenAI Whisper (Handy)
- Web Speech API
- React + TypeScript
- Tailwind CSS
- shadcn/ui
