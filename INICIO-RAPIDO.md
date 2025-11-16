# 🚀 Inicio Rápido - VoiceScribe

## Para Usuarios de Windows

### Opción 1: Script Automático (Más Fácil)

1. Haz doble clic en `start-voicescribe.bat`
2. Espera a que se instalen las dependencias
3. El navegador se abrirá automáticamente
4. ¡Listo para usar!

### Opción 2: Manual

```cmd
# 1. Instalar dependencias (solo la primera vez)
npm install

# 2. Iniciar servidor
npm run dev

# 3. Abrir en navegador
# http://localhost:8080
```

## Primeros Pasos

### 1. Probar Reconocimiento de Voz

1. Ve a la sección "Demo Mejorada"
2. Haz clic en **"Iniciar Grabación"** (botón verde)
3. Cuando el navegador pida permiso, haz clic en **"Permitir"**
4. Habla claramente en español
5. Verás el texto aparecer en tiempo real
6. Haz clic en **"Detener Grabación"** cuando termines

### 2. Reproducir con Voz

1. Después de grabar texto
2. Selecciona una voz del menú desplegable
3. Haz clic en **"Reproducir Texto"** (botón azul)
4. Escucha tu transcripción

### 3. Guardar tu Trabajo

- **Copiar**: Copia el texto al portapapeles
- **Descargar**: Guarda como archivo .txt
- **Guardar**: Añade a la lista de transcripciones guardadas
- **Borrar**: Limpia el texto actual

## Navegadores Recomendados

✅ **Chrome** - Mejor experiencia
✅ **Edge** - Totalmente compatible
⚠️ **Safari** - Funciona con limitaciones
❌ **Firefox** - No soporta reconocimiento de voz

## Solución de Problemas Comunes

### "No se detecta el micrófono"

1. Verifica que tu micrófono esté conectado
2. Ve a Configuración de Windows → Privacidad → Micrófono
3. Asegúrate de que el navegador tenga permiso
4. Recarga la página

### "Permiso denegado"

1. Haz clic en el ícono de candado en la barra de direcciones
2. Cambia "Micrófono" a "Permitir"
3. Recarga la página

### "No funciona en mi navegador"

1. Asegúrate de usar Chrome o Edge
2. Actualiza tu navegador a la última versión
3. Verifica que estés usando HTTPS (en producción)

## Características Principales

### 🎤 Transcripción en Tiempo Real
- Convierte tu voz a texto instantáneamente
- Soporta español (es-ES)
- Resultados mientras hablas

### 🔊 Texto a Voz
- Múltiples voces disponibles
- Ajusta velocidad y tono
- Reproduce tus transcripciones

### 💾 Gestión de Archivos
- Guarda múltiples transcripciones
- Descarga como archivos .txt
- Copia al portapapeles fácilmente

### ♿ Accesible
- Navegación por teclado
- Compatible con lectores de pantalla
- Diseño responsive para móviles

## Atajos de Teclado

- `Tab` - Navegar entre botones
- `Enter` o `Espacio` - Activar botón
- `Ctrl + C` - Copiar (cuando el texto está seleccionado)

## Consejos para Mejor Precisión

1. **Habla claramente** - Pronuncia bien las palabras
2. **Evita ruido de fondo** - Busca un lugar tranquilo
3. **Micrófono cerca** - Mantén el micrófono a 15-30 cm
4. **Pausas naturales** - Habla con ritmo normal
5. **Prueba diferentes voces** - Algunas funcionan mejor que otras

## Próximos Pasos

Una vez que domines lo básico:

1. Explora las diferentes secciones de la aplicación
2. Prueba las funciones de accesibilidad
3. Experimenta con voice cloning (si está disponible)
4. Lee la documentación completa en `VOICESCRIBE-COMPLETE.md`

## Desarrollo

### Comandos Útiles

```bash
# Iniciar desarrollo
npm run dev

# Crear build de producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

### Estructura de Carpetas

```
src/
├── components/voicescribe/  # Componentes de VoiceScribe
├── hooks/                   # Hooks personalizados
├── utils/                   # Utilidades
└── pages/                   # Páginas principales
```

## Recursos Adicionales

- 📖 [Documentación Completa](./VOICESCRIBE-COMPLETE.md)
- 🚀 [Guía de Deployment](./VOICESCRIBE-DEPLOYMENT.md)
- 🧪 [Guía de Testing](./VOICESCRIBE-TESTING.md)
- 🐛 [Troubleshooting](./VOICESCRIBE-TROUBLESHOOTING.md)

## Soporte

¿Necesitas ayuda?

1. Revisa esta guía primero
2. Consulta el troubleshooting
3. Busca en la documentación
4. Crea un issue en GitHub

---

¡Disfruta usando VoiceScribe! 🎉
