# 🎤 Handy - Transcripción con IA Local

## 🤔 ¿Qué es Handy?

**Handy** es una aplicación de código abierto que convierte tu voz a texto usando **Inteligencia Artificial local** (Whisper de OpenAI).

### ✨ Características Principales

- 🎙️ **Voz a Texto Instantáneo**: Hablas y aparece el texto donde estés escribiendo
- 🔒 **100% Privado**: Todo funciona en tu computadora, nada se envía a internet
- ⚡ **Súper Rápido**: Usa atajos de teclado (Ctrl + Espacio)
- 🆓 **Gratis y Open Source**: Sin límites ni costos
- 🌍 **Multiidioma**: Funciona en español, inglés y más de 90 idiomas
- 💻 **Multiplataforma**: Windows, macOS y Linux

---

## 🆚 Handy vs VoiceScribe

| Característica | Handy | VoiceScribe (Web) |
|----------------|-------|-------------------|
| **Instalación** | Requiere instalar app | Solo abrir navegador |
| **Privacidad** | 100% local | Usa API del navegador |
| **Velocidad** | Muy rápida | Depende de conexión |
| **Uso** | Atajo de teclado global | Solo en la web |
| **Calidad** | Excelente (Whisper) | Buena (Google/Microsoft) |
| **Funciona offline** | ✅ Sí | ❌ No |
| **Pega en cualquier app** | ✅ Sí | ❌ Solo en navegador |

---

## 🚀 Cómo Usar Handy

### Paso 1: Instalar Handy

#### Windows:
```bash
# Descargar desde GitHub
https://github.com/cjpais/handy/releases

# O instalar con Scoop
scoop install handy
```

#### macOS:
```bash
# Descargar desde GitHub
https://github.com/cjpais/handy/releases

# O instalar con Homebrew
brew install handy
```

#### Linux:
```bash
# Descargar AppImage desde GitHub
https://github.com/cjpais/handy/releases
```

### Paso 2: Configurar

1. Abre Handy
2. Selecciona el modelo Whisper (recomendado: `base` o `small`)
3. Configura tu atajo de teclado (por defecto: `Ctrl + Espacio`)
4. ¡Listo!

### Paso 3: Usar

1. Coloca el cursor donde quieres escribir (Word, email, chat, etc.)
2. Presiona `Ctrl + Espacio`
3. Habla claramente
4. Suelta la tecla
5. ¡El texto aparece automáticamente!

---

## 🎯 Casos de Uso

### 📧 Emails
```
Ctrl + Espacio → "Hola Juan, te escribo para..."
```

### 📝 Documentos
```
Ctrl + Espacio → "El proyecto consiste en desarrollar..."
```

### 💬 Chats
```
Ctrl + Espacio → "Nos vemos mañana a las 3"
```

### 🔍 Búsquedas
```
Ctrl + Espacio → "restaurantes argentinos cerca de mí"
```

---

## 🔧 Modelos Whisper Disponibles

| Modelo | Tamaño | Velocidad | Calidad | Recomendado Para |
|--------|--------|-----------|---------|------------------|
| `tiny` | 75 MB | ⚡⚡⚡ | ⭐⭐ | PCs antiguas |
| `base` | 142 MB | ⚡⚡ | ⭐⭐⭐ | **Uso general** |
| `small` | 466 MB | ⚡ | ⭐⭐⭐⭐ | **Mejor balance** |
| `medium` | 1.5 GB | 🐌 | ⭐⭐⭐⭐⭐ | PCs potentes |
| `large` | 2.9 GB | 🐌🐌 | ⭐⭐⭐⭐⭐ | Máxima calidad |

**Recomendación:** Empieza con `base`, si tu PC es rápida prueba `small`.

---

## 💡 Integración con VoiceScribe

### Opción 1: Usar Ambos (Recomendado)

**Handy para:**
- ✅ Escribir en cualquier aplicación
- ✅ Uso diario rápido
- ✅ Máxima privacidad

**VoiceScribe para:**
- ✅ Transcripciones largas con edición
- ✅ Clonación de voz
- ✅ Compartir transcripciones
- ✅ Usar desde cualquier dispositivo

### Opción 2: Solo Handy
Si solo necesitas dictar texto rápido en tu PC.

### Opción 3: Solo VoiceScribe
Si prefieres trabajar desde el navegador sin instalar nada.

---

## 🎨 Flujo de Trabajo Ideal

```
┌─────────────────────────────────────┐
│  DICTADO RÁPIDO                     │
│  (emails, chats, búsquedas)         │
│  → Usa HANDY (Ctrl + Espacio)       │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│  TRANSCRIPCIONES LARGAS             │
│  (reuniones, entrevistas, notas)    │
│  → Usa VOICESCRIBE (navegador)      │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│  CLONACIÓN DE VOZ                   │
│  (leer textos con tu voz)           │
│  → Usa VOICESCRIBE + ElevenLabs     │
└─────────────────────────────────────┘
```

---

## ⚙️ Configuración Avanzada

### Cambiar Idioma
```
Handy → Settings → Language → Spanish
```

### Ajustar Sensibilidad
```
Handy → Settings → Voice Activation → Ajustar umbral
```

### Cambiar Atajo de Teclado
```
Handy → Settings → Hotkey → Personalizar
```

### Usar Modelo Personalizado
```
Handy → Settings → Model → Browse → Seleccionar archivo .bin
```

---

## 🐛 Solución de Problemas

### "No detecta mi voz"
- ✅ Verifica que el micrófono esté conectado
- ✅ Ajusta la sensibilidad en Settings
- ✅ Habla más cerca del micrófono

### "Va muy lento"
- ✅ Usa un modelo más pequeño (`tiny` o `base`)
- ✅ Cierra otras aplicaciones pesadas
- ✅ Actualiza Handy a la última versión

### "No pega el texto"
- ✅ Verifica que el cursor esté en un campo de texto
- ✅ Prueba con otra aplicación
- ✅ Reinicia Handy

### "Transcribe mal en español"
- ✅ Asegúrate de tener seleccionado "Spanish" en Settings
- ✅ Usa modelo `small` o superior
- ✅ Habla más claro y despacio

---

## 📊 Comparación de Calidad

### Whisper (Handy) vs Web Speech API (VoiceScribe)

**Whisper (Handy):**
- ✅ Mejor con acentos regionales
- ✅ Mejor con ruido de fondo
- ✅ Mejor con términos técnicos
- ✅ Más consistente

**Web Speech API (VoiceScribe):**
- ✅ Más rápido en tiempo real
- ✅ No requiere instalación
- ✅ Funciona en cualquier dispositivo
- ✅ Gratis sin límites

---

## 🔗 Enlaces Útiles

- **GitHub Oficial**: https://github.com/cjpais/handy
- **Descargas**: https://github.com/cjpais/handy/releases
- **Documentación**: https://github.com/cjpais/handy/wiki
- **Whisper de OpenAI**: https://github.com/openai/whisper

---

## 💰 Costos

| Herramienta | Costo | Límites |
|-------------|-------|---------|
| **Handy** | 🆓 Gratis | Sin límites |
| **VoiceScribe (Web)** | 🆓 Gratis | Sin límites |
| **ElevenLabs (Clonación)** | 🆓 Gratis | 10k chars/mes |

---

## 🎯 Recomendación Final

### Para Máxima Productividad:

1. **Instala Handy** para dictado rápido diario
2. **Usa VoiceScribe** para transcripciones largas y clonación de voz
3. **Configura ElevenLabs** si necesitas clonación de voz real

### Flujo Ideal:
```
Dictado rápido → Handy (Ctrl + Espacio)
Transcripción larga → VoiceScribe (navegador)
Clonar voz → VoiceScribe + ElevenLabs
```

---

## 🚀 Próximos Pasos

1. [ ] Descargar Handy desde GitHub
2. [ ] Instalar y configurar
3. [ ] Probar con `Ctrl + Espacio`
4. [ ] Ajustar modelo según tu PC
5. [ ] Integrar en tu flujo de trabajo diario

¡Disfruta de la transcripción con IA! 🎉
