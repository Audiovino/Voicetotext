import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Download, Copy, Trash2, Save } from "lucide-react";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { toast } from "sonner";

const VoiceNotepad = () => {
  const [notepadText, setNotepadText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const {
    isListening,
    isSupported,
    transcript,
    interimTranscript,
    error,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition({
    continuous: true,
    interimResults: true,
    lang: "es-ES",
    onResult: (text, isFinal) => {
      if (isFinal) {
        setNotepadText((prev) => prev + text + " ");
      }
    },
  });

  useEffect(() => {
    if (transcript) {
      setNotepadText(transcript);
    }
  }, [transcript]);

  const handleToggleListening = () => {
    if (isListening) {
      stopListening();
      toast.success("Grabación detenida");
    } else {
      startListening();
      toast.success("Grabación iniciada - Habla ahora");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(notepadText);
    toast.success("Texto copiado al portapapeles");
  };

  const handleDownload = () => {
    const blob = new Blob([notepadText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transcripcion-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Archivo descargado");
  };

  const handleClear = () => {
    setNotepadText("");
    resetTranscript();
    toast.success("Bloc de notas limpiado");
  };

  const handleSave = () => {
    localStorage.setItem("voicescribe-notepad", notepadText);
    toast.success("Guardado en el navegador");
  };

  useEffect(() => {
    const saved = localStorage.getItem("voicescribe-notepad");
    if (saved) {
      setNotepadText(saved);
    }
  }, []);

  if (!isSupported) {
    return (
      <Card className="p-8 bg-red-50 border-2 border-red-300">
        <p className="text-xl text-red-800">
          ❌ Tu navegador no soporta reconocimiento de voz. 
          Intenta usar Chrome, Edge o Safari.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Controles */}
      <Card className="p-6 bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-emerald-300">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div className="flex-1 min-w-[200px]">
            <h3 className="text-2xl font-bold text-emerald-900 mb-2">
              🎤 Bloc de Notas con Voz
            </h3>
            <p className="text-lg text-emerald-700">
              {isListening ? "🔴 Grabando... Habla ahora" : "Presiona el botón para empezar"}
            </p>
          </div>

          <Button
            onClick={handleToggleListening}
            className={`h-20 px-8 text-2xl font-bold shadow-xl transition-all ${
              isListening
                ? "bg-red-600 hover:bg-red-700 animate-pulse"
                : "bg-emerald-600 hover:bg-emerald-700"
            }`}
          >
            {isListening ? (
              <>
                <MicOff className="w-8 h-8 mr-3" />
                Detener
              </>
            ) : (
              <>
                <Mic className="w-8 h-8 mr-3" />
                Grabar
              </>
            )}
          </Button>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-100 border-2 border-red-300 rounded-lg">
            <p className="text-lg text-red-800">⚠️ {error}</p>
          </div>
        )}

        {interimTranscript && (
          <div className="mt-4 p-4 bg-yellow-100 border-2 border-yellow-300 rounded-lg">
            <p className="text-lg text-yellow-900">
              💬 Escuchando: <em>{interimTranscript}</em>
            </p>
          </div>
        )}
      </Card>

      {/* Bloc de Notas */}
      <Card className="p-6 bg-white border-2 border-gray-300">
        <div className="mb-4 flex flex-wrap gap-3">
          <Button
            onClick={handleCopy}
            variant="outline"
            className="flex-1 min-w-[120px] h-14 text-lg border-2 border-blue-500 text-blue-600 hover:bg-blue-50"
          >
            <Copy className="w-5 h-5 mr-2" />
            Copiar
          </Button>
          <Button
            onClick={handleDownload}
            variant="outline"
            className="flex-1 min-w-[120px] h-14 text-lg border-2 border-green-500 text-green-600 hover:bg-green-50"
          >
            <Download className="w-5 h-5 mr-2" />
            Descargar
          </Button>
          <Button
            onClick={handleSave}
            variant="outline"
            className="flex-1 min-w-[120px] h-14 text-lg border-2 border-purple-500 text-purple-600 hover:bg-purple-50"
          >
            <Save className="w-5 h-5 mr-2" />
            Guardar
          </Button>
          <Button
            onClick={handleClear}
            variant="outline"
            className="flex-1 min-w-[120px] h-14 text-lg border-2 border-red-500 text-red-600 hover:bg-red-50"
          >
            <Trash2 className="w-5 h-5 mr-2" />
            Limpiar
          </Button>
        </div>

        <textarea
          ref={textareaRef}
          value={notepadText}
          onChange={(e) => setNotepadText(e.target.value)}
          placeholder="Tu transcripción aparecerá aquí... También puedes escribir directamente."
          className="w-full h-[500px] p-6 text-xl leading-relaxed border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none resize-none font-mono"
          style={{ fontSize: "20px", lineHeight: "1.8" }}
        />

        <div className="mt-4 flex justify-between items-center text-lg text-gray-600">
          <span>
            📝 {notepadText.length} caracteres | {notepadText.split(/\s+/).filter(w => w).length} palabras
          </span>
          <span className="text-sm text-gray-500">
            💾 Se guarda automáticamente en tu navegador
          </span>
        </div>
      </Card>

      {/* Instrucciones */}
      <Card className="p-6 bg-blue-50 border-2 border-blue-300">
        <h4 className="text-2xl font-bold text-blue-900 mb-3">📋 Instrucciones</h4>
        <ol className="space-y-2 text-lg text-blue-800">
          <li>1️⃣ Presiona el botón <strong>"Grabar"</strong></li>
          <li>2️⃣ Habla claro y despacio</li>
          <li>3️⃣ Tu voz se convertirá en texto automáticamente</li>
          <li>4️⃣ Presiona <strong>"Detener"</strong> cuando termines</li>
          <li>5️⃣ Usa los botones para copiar, descargar o guardar</li>
        </ol>
      </Card>
    </div>
  );
};

export default VoiceNotepad;
