export type Language = 'es' | 'en' | 'pt';

export const translations = {
  es: {
    // Hero
    hero: {
      title: 'Convierte Audio a Texto',
      subtitle: 'Transforma tu voz en palabras escritas al instante. Perfecto para reuniones, entrevistas, conferencias y escritura creativa. Experimenta el poder de la transcripción impulsada por IA.',
      accessibility: 'Diseñado para personas con discapacidad visual - Clona tu voz y escucha con texto grande',
      getStarted: 'Comenzar',
      downloadHandy: 'Descargar Handy Gratis'
    },
    // Main options
    options: {
      title: '¿Qué quieres hacer?',
      subtitle: 'Elige una opción para comenzar',
      notepad: {
        title: 'Bloc de Notas con Voz',
        description: 'Escribe con tu voz en un bloc integrado'
      },
      transcription: {
        title: 'Transcribir Voz a Texto',
        description: 'Habla y convierte tu voz en texto escrito'
      },
      voiceClone: {
        title: 'Clonar Voz',
        description: 'Graba tu voz y úsala para leer cualquier texto'
      }
    },
    // Notepad
    notepad: {
      title: 'Bloc de Notas con Voz',
      subtitle: 'Presiona "Grabar", habla y tu voz se convertirá en texto. Puedes copiar, descargar o guardar tu transcripción.',
      recording: 'GRABANDO...',
      ready: 'Listo para grabar',
      speakNow: 'Habla ahora',
      pressToStart: 'Presiona el botón para comenzar',
      record: 'Grabar',
      stop: 'Detener',
      copy: 'Copiar',
      download: 'Descargar',
      save: 'Guardar',
      clear: 'Limpiar',
      placeholder: 'Tu transcripción aparecerá aquí... También puedes escribir directamente.',
      characters: 'caracteres',
      words: 'palabras',
      autoSave: 'Se guarda automáticamente en tu navegador'
    },
    // Voice Clone
    voiceClone: {
      step1: {
        title: 'PASO 1: Graba Tu Voz',
        readText: 'Lee este texto en voz alta:',
        sampleText: 'Hola, mi nombre es [tu nombre]. Me gusta usar la tecnología para hacer mi vida más fácil. Esta es una muestra de mi voz que estoy grabando para poder usarla después. Espero que la calidad sea buena y que suene natural.',
        record: 'GRABAR MI VOZ',
        stop: 'DETENER',
        delete: 'BORRAR'
      },
      step2: {
        title: 'PASO 2: Escucha Tu Voz',
        listen: 'ESCUCHAR',
        pause: 'PAUSAR',
        download: 'DESCARGAR'
      },
      step3: {
        title: 'PASO 3: Elige la Voz',
        subtitle: 'Selecciona la voz en español que prefieras:',
        current: 'Voz actual:',
        language: 'Idioma:',
        loading: 'Cargando voces... Si no aparecen, recarga la página.'
      },
      step4: {
        title: 'PASO 4: Prueba con Texto',
        subtitle: 'Escribe algo y escúchalo con la voz seleccionada:',
        placeholder: 'Escribe aquí el texto que quieres escuchar...',
        read: 'LEER TEXTO'
      },
      status: {
        recording: 'GRABANDO TU VOZ...',
        recorded: '¡Voz Grabada!',
        ready: 'Listo para Grabar',
        speakNow: 'Habla ahora',
        canUse: 'Ahora puedes usarla',
        pressButton: 'Presiona el botón rojo'
      },
      note: {
        title: 'Nota Importante',
        text: 'Esta versión graba tu voz y te permite escucharla. Para usar tu voz grabada para leer cualquier texto (clonación real), necesitarías una API de IA como ElevenLabs. Por ahora, el texto se lee con la mejor voz del sistema disponible.'
      }
    },
    // Accessibility
    accessibility: {
      title: 'Accesibilidad',
      contrast: 'Modo de Contraste',
      fontSize: 'Tamaño de Texto',
      reduceMotion: 'Reducir Animaciones',
      enabled: 'Activado',
      disabled: 'Desactivado',
      modes: {
        normal: 'Normal',
        normalDesc: 'Colores estándar',
        high: 'Alto Contraste',
        highDesc: 'Blanco y negro para máxima legibilidad',
        highDark: 'Alto Contraste Sin Brillo',
        highDarkDesc: 'Negro y gris - Sin blancos brillantes',
        yellow: 'Modo Lentes Amarillos',
        yellowDesc: 'Tonos crema suaves - Ideal si usas lentes amarillos o tienes fotofobia',
        dark: 'Modo Oscuro',
        darkDesc: 'Reduce fatiga visual y sensibilidad a la luz',
        blueLight: 'Filtro Luz Azul',
        blueLightDesc: 'Reduce luz azul para uso nocturno'
      },
      sizes: {
        normal: 'Normal',
        large: 'Grande',
        xlarge: 'Muy Grande'
      }
    },
    // Tips
    tips: {
      title: 'Consejos',
      tip1: 'Habla claro y despacio',
      tip2: 'Usa un lugar silencioso',
      tip3: 'Acerca el micrófono',
      tip4: 'Revisa los permisos del navegador'
    },
    // Browser compatibility
    browsers: {
      title: 'Funciona Mejor En',
      chrome: 'Google Chrome',
      edge: 'Microsoft Edge',
      safari: 'Safari (Mac/iOS)',
      internet: 'Con buena conexión a internet'
    },
    // Handy section
    handy: {
      title: '¿Quieres Más Poder?',
      subtitle: 'Prueba Handy - Transcripción con IA Local',
      what: {
        title: '¿Qué es Handy?',
        description: 'Una app que convierte tu voz a texto usando Whisper de OpenAI directamente en tu computadora.',
        features: {
          private: '100% Privado - Todo local, nada a internet',
          fast: 'Súper Rápido - Ctrl + Espacio y listo',
          offline: 'Funciona Offline - Sin conexión necesaria',
          free: 'Gratis - Open source, sin límites'
        }
      },
      how: {
        title: '¿Cómo Funciona?',
        step1: 'Instala Handy en tu PC',
        step2: 'Abre cualquier programa (Word, Bloc de notas, email, etc.)',
        step3: 'Mantén presionado Shift + Espacio mientras hablas',
        step4: 'Suelta las teclas y el texto aparecerá escrito automáticamente'
      },
      download: 'Descargar Handy Gratis',
      guide: 'Ver Guía Simple'
    },
    // Common
    common: {
      loading: 'Cargando...',
      error: 'Error',
      success: 'Éxito',
      close: 'Cerrar',
      back: 'Volver',
      next: 'Siguiente',
      previous: 'Anterior',
      language: 'Idioma'
    }
  },
  en: {
    // Hero
    hero: {
      title: 'Convert Audio to Text',
      subtitle: 'Transform your voice into written words instantly. Perfect for meetings, interviews, lectures, and creative writing. Experience the power of AI-driven transcription.',
      accessibility: 'Designed for people with visual disabilities - Clone your voice and listen with large text',
      getStarted: 'Get Started',
      downloadHandy: 'Download Handy Free'
    },
    // Main options
    options: {
      title: 'What do you want to do?',
      subtitle: 'Choose an option to get started',
      notepad: {
        title: 'Voice Notepad',
        description: 'Write with your voice in an integrated notepad'
      },
      transcription: {
        title: 'Transcribe Voice to Text',
        description: 'Speak and convert your voice to written text'
      },
      voiceClone: {
        title: 'Clone Voice',
        description: 'Record your voice and use it to read any text'
      }
    },
    // Notepad
    notepad: {
      title: 'Voice Notepad',
      subtitle: 'Press "Record", speak and your voice will be converted to text. You can copy, download or save your transcription.',
      recording: 'RECORDING...',
      ready: 'Ready to record',
      speakNow: 'Speak now',
      pressToStart: 'Press the button to start',
      record: 'Record',
      stop: 'Stop',
      copy: 'Copy',
      download: 'Download',
      save: 'Save',
      clear: 'Clear',
      placeholder: 'Your transcription will appear here... You can also type directly.',
      characters: 'characters',
      words: 'words',
      autoSave: 'Automatically saved in your browser'
    },
    // Voice Clone
    voiceClone: {
      step1: {
        title: 'STEP 1: Record Your Voice',
        readText: 'Read this text aloud:',
        sampleText: 'Hello, my name is [your name]. I like using technology to make my life easier. This is a sample of my voice that I am recording to use later. I hope the quality is good and it sounds natural.',
        record: 'RECORD MY VOICE',
        stop: 'STOP',
        delete: 'DELETE'
      },
      step2: {
        title: 'STEP 2: Listen to Your Voice',
        listen: 'LISTEN',
        pause: 'PAUSE',
        download: 'DOWNLOAD'
      },
      step3: {
        title: 'STEP 3: Choose Voice',
        subtitle: 'Select your preferred voice:',
        current: 'Current voice:',
        language: 'Language:',
        loading: 'Loading voices... If they don\'t appear, reload the page.'
      },
      step4: {
        title: 'STEP 4: Test with Text',
        subtitle: 'Write something and listen to it with the selected voice:',
        placeholder: 'Type here the text you want to hear...',
        read: 'READ TEXT'
      },
      status: {
        recording: 'RECORDING YOUR VOICE...',
        recorded: 'Voice Recorded!',
        ready: 'Ready to Record',
        speakNow: 'Speak now',
        canUse: 'Now you can use it',
        pressButton: 'Press the red button'
      },
      note: {
        title: 'Important Note',
        text: 'This version records your voice and lets you listen to it. To use your recorded voice to read any text (real cloning), you would need an AI API like ElevenLabs. For now, the text is read with the best available system voice.'
      }
    },
    // Accessibility
    accessibility: {
      title: 'Accessibility',
      contrast: 'Contrast Mode',
      fontSize: 'Text Size',
      reduceMotion: 'Reduce Animations',
      enabled: 'Enabled',
      disabled: 'Disabled',
      modes: {
        normal: 'Normal',
        normalDesc: 'Standard colors',
        high: 'High Contrast',
        highDesc: 'Black and white for maximum readability',
        highDark: 'High Contrast No Glare',
        highDarkDesc: 'Black and gray - No bright whites',
        yellow: 'Yellow Lens Mode',
        yellowDesc: 'Soft cream tones - Ideal if you use yellow lenses or have photophobia',
        dark: 'Dark Mode',
        darkDesc: 'Reduces eye strain and light sensitivity',
        blueLight: 'Blue Light Filter',
        blueLightDesc: 'Reduces blue light for nighttime use'
      },
      sizes: {
        normal: 'Normal',
        large: 'Large',
        xlarge: 'Extra Large'
      }
    },
    // Tips
    tips: {
      title: 'Tips',
      tip1: 'Speak clearly and slowly',
      tip2: 'Use a quiet place',
      tip3: 'Get close to the microphone',
      tip4: 'Check browser permissions'
    },
    // Browser compatibility
    browsers: {
      title: 'Works Best On',
      chrome: 'Google Chrome',
      edge: 'Microsoft Edge',
      safari: 'Safari (Mac/iOS)',
      internet: 'With good internet connection'
    },
    // Handy section
    handy: {
      title: 'Want More Power?',
      subtitle: 'Try Handy - Local AI Transcription',
      what: {
        title: 'What is Handy?',
        description: 'An app that converts your voice to text using OpenAI\'s Whisper directly on your computer.',
        features: {
          private: '100% Private - Everything local, nothing to internet',
          fast: 'Super Fast - Ctrl + Space and done',
          offline: 'Works Offline - No connection needed',
          free: 'Free - Open source, no limits'
        }
      },
      how: {
        title: 'How Does it Work?',
        step1: 'Install Handy on your PC',
        step2: 'Open any program (Word, Notepad, email, etc.)',
        step3: 'Hold Shift + Space while speaking',
        step4: 'Release the keys and text will appear automatically'
      },
      download: 'Download Handy Free',
      guide: 'View Simple Guide'
    },
    // Common
    common: {
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      close: 'Close',
      back: 'Back',
      next: 'Next',
      previous: 'Previous',
      language: 'Language'
    }
  },
  pt: {
    // Hero
    hero: {
      title: 'Converter Áudio em Texto',
      subtitle: 'Transforme sua voz em palavras escritas instantaneamente. Perfeito para reuniões, entrevistas, palestras e escrita criativa. Experimente o poder da transcrição impulsionada por IA.',
      accessibility: 'Projetado para pessoas com deficiência visual - Clone sua voz e ouça com texto grande',
      getStarted: 'Começar',
      downloadHandy: 'Baixar Handy Grátis'
    },
    // Main options
    options: {
      title: 'O que você quer fazer?',
      subtitle: 'Escolha uma opção para começar',
      notepad: {
        title: 'Bloco de Notas com Voz',
        description: 'Escreva com sua voz em um bloco integrado'
      },
      transcription: {
        title: 'Transcrever Voz para Texto',
        description: 'Fale e converta sua voz em texto escrito'
      },
      voiceClone: {
        title: 'Clonar Voz',
        description: 'Grave sua voz e use-a para ler qualquer texto'
      }
    },
    // Notepad
    notepad: {
      title: 'Bloco de Notas com Voz',
      subtitle: 'Pressione "Gravar", fale e sua voz será convertida em texto. Você pode copiar, baixar ou salvar sua transcrição.',
      recording: 'GRAVANDO...',
      ready: 'Pronto para gravar',
      speakNow: 'Fale agora',
      pressToStart: 'Pressione o botão para começar',
      record: 'Gravar',
      stop: 'Parar',
      copy: 'Copiar',
      download: 'Baixar',
      save: 'Salvar',
      clear: 'Limpar',
      placeholder: 'Sua transcrição aparecerá aqui... Você também pode digitar diretamente.',
      characters: 'caracteres',
      words: 'palavras',
      autoSave: 'Salvo automaticamente no seu navegador'
    },
    // Voice Clone
    voiceClone: {
      step1: {
        title: 'PASSO 1: Grave Sua Voz',
        readText: 'Leia este texto em voz alta:',
        sampleText: 'Olá, meu nome é [seu nome]. Gosto de usar tecnologia para facilitar minha vida. Esta é uma amostra da minha voz que estou gravando para usar depois. Espero que a qualidade seja boa e soe natural.',
        record: 'GRAVAR MINHA VOZ',
        stop: 'PARAR',
        delete: 'EXCLUIR'
      },
      step2: {
        title: 'PASSO 2: Ouça Sua Voz',
        listen: 'OUVIR',
        pause: 'PAUSAR',
        download: 'BAIXAR'
      },
      step3: {
        title: 'PASSO 3: Escolha a Voz',
        subtitle: 'Selecione a voz que preferir:',
        current: 'Voz atual:',
        language: 'Idioma:',
        loading: 'Carregando vozes... Se não aparecerem, recarregue a página.'
      },
      step4: {
        title: 'PASSO 4: Teste com Texto',
        subtitle: 'Escreva algo e ouça com a voz selecionada:',
        placeholder: 'Digite aqui o texto que deseja ouvir...',
        read: 'LER TEXTO'
      },
      status: {
        recording: 'GRAVANDO SUA VOZ...',
        recorded: 'Voz Gravada!',
        ready: 'Pronto para Gravar',
        speakNow: 'Fale agora',
        canUse: 'Agora você pode usá-la',
        pressButton: 'Pressione o botão vermelho'
      },
      note: {
        title: 'Nota Importante',
        text: 'Esta versão grava sua voz e permite ouvi-la. Para usar sua voz gravada para ler qualquer texto (clonagem real), você precisaria de uma API de IA como ElevenLabs. Por enquanto, o texto é lido com a melhor voz do sistema disponível.'
      }
    },
    // Accessibility
    accessibility: {
      title: 'Acessibilidade',
      contrast: 'Modo de Contraste',
      fontSize: 'Tamanho do Texto',
      reduceMotion: 'Reduzir Animações',
      enabled: 'Ativado',
      disabled: 'Desativado',
      modes: {
        normal: 'Normal',
        normalDesc: 'Cores padrão',
        high: 'Alto Contraste',
        highDesc: 'Preto e branco para máxima legibilidade',
        highDark: 'Alto Contraste Sem Brilho',
        highDarkDesc: 'Preto e cinza - Sem brancos brilhantes',
        yellow: 'Modo Lentes Amarelas',
        yellowDesc: 'Tons creme suaves - Ideal se você usa lentes amarelas ou tem fotofobia',
        dark: 'Modo Escuro',
        darkDesc: 'Reduz fadiga visual e sensibilidade à luz',
        blueLight: 'Filtro de Luz Azul',
        blueLightDesc: 'Reduz luz azul para uso noturno'
      },
      sizes: {
        normal: 'Normal',
        large: 'Grande',
        xlarge: 'Muito Grande'
      }
    },
    // Tips
    tips: {
      title: 'Dicas',
      tip1: 'Fale claro e devagar',
      tip2: 'Use um lugar silencioso',
      tip3: 'Aproxime o microfone',
      tip4: 'Verifique as permissões do navegador'
    },
    // Browser compatibility
    browsers: {
      title: 'Funciona Melhor Em',
      chrome: 'Google Chrome',
      edge: 'Microsoft Edge',
      safari: 'Safari (Mac/iOS)',
      internet: 'Com boa conexão à internet'
    },
    // Handy section
    handy: {
      title: 'Quer Mais Poder?',
      subtitle: 'Experimente Handy - Transcrição com IA Local',
      what: {
        title: 'O que é Handy?',
        description: 'Um aplicativo que converte sua voz em texto usando Whisper da OpenAI diretamente no seu computador.',
        features: {
          private: '100% Privado - Tudo local, nada para internet',
          fast: 'Super Rápido - Ctrl + Espaço e pronto',
          offline: 'Funciona Offline - Sem conexão necessária',
          free: 'Grátis - Código aberto, sem limites'
        }
      },
      how: {
        title: 'Como Funciona?',
        step1: 'Instale Handy no seu PC',
        step2: 'Abra qualquer programa (Word, Bloco de notas, email, etc.)',
        step3: 'Mantenha pressionado Shift + Espaço enquanto fala',
        step4: 'Solte as teclas e o texto aparecerá automaticamente'
      },
      download: 'Baixar Handy Grátis',
      guide: 'Ver Guia Simples'
    },
    // Common
    common: {
      loading: 'Carregando...',
      error: 'Erro',
      success: 'Sucesso',
      close: 'Fechar',
      back: 'Voltar',
      next: 'Próximo',
      previous: 'Anterior',
      language: 'Idioma'
    }
  }
};

export const getTranslation = (lang: Language, key: string): string => {
  const keys = key.split('.');
  let value: any = translations[lang];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
};
