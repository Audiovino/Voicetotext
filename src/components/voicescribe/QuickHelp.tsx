import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, X } from "lucide-react";
import { useState } from "react";

const QuickHelp = () => {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full bg-blue-600 hover:bg-blue-700 shadow-2xl"
        title="Ayuda rápida"
      >
        <HelpCircle className="w-8 h-8" />
      </Button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <Card className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white p-8 relative">
        <Button
          onClick={() => setIsOpen(false)}
          variant="ghost"
          className="absolute top-4 right-4 h-10 w-10 p-0"
        >
          <X className="w-6 h-6" />
        </Button>

        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          🎤 Ayuda Rápida - Transcripción de Voz
        </h2>

        {/* VoiceScribe Web */}
        <div className="mb-8">
          <h3 className="text-3xl font-bold text-blue-900 mb-4">
            🌐 VoiceScribe Web (Esta Página)
          </h3>
          
          <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-6 mb-4">
            <h4 className="text-2xl font-bold text-blue-900 mb-3">
              📝 Cómo Usar el Bloc de Notas
            </h4>
            <ol className="space-y-3 text-lg text-gray-700">
              <li className="flex items-start gap-3">
                <span className="font-bold text-blue-600 text-2xl">1.</span>
                <span>Selecciona <strong>"Bloc de Notas con Voz"</strong></span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-blue-600 text-2xl">2.</span>
                <span>Presiona el botón <strong>"Grabar"</strong> (se pone rojo 🔴)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-blue-600 text-2xl">3.</span>
                <span>Habla claro y despacio</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-blue-600 text-2xl">4.</span>
                <span>Presiona <strong>"Detener"</strong> cuando termines</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-blue-600 text-2xl">5.</span>
                <span>Usa los botones para Copiar, Descargar o Guardar</span>
              </li>
            </ol>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4">
              <h5 className="text-xl font-bold text-green-900 mb-2">✅ Ventajas</h5>
              <ul className="space-y-1 text-base text-gray-700">
                <li>• No necesitas instalar nada</li>
                <li>• Funciona en cualquier dispositivo</li>
                <li>• Guarda automáticamente</li>
                <li>• Descarga como archivo .txt</li>
              </ul>
            </div>
            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4">
              <h5 className="text-xl font-bold text-yellow-900 mb-2">💡 Consejos</h5>
              <ul className="space-y-1 text-base text-gray-700">
                <li>• Usa Chrome, Edge o Safari</li>
                <li>• Permite acceso al micrófono</li>
                <li>• Habla en lugar silencioso</li>
                <li>• Acerca el micrófono</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Handy Desktop */}
        <div className="mb-8">
          <h3 className="text-3xl font-bold text-purple-900 mb-4">
            💻 Handy Desktop (Para Cualquier App)
          </h3>
          
          <div className="bg-purple-50 border-2 border-purple-300 rounded-xl p-6 mb-4">
            <h4 className="text-2xl font-bold text-purple-900 mb-3">
              ⚡ Cómo Usar Handy
            </h4>
            <div className="space-y-4">
              <div>
                <p className="text-lg font-bold text-purple-900 mb-2">
                  Modo 1: Push-to-Talk (Mantener Presionado) ⭐
                </p>
                <ol className="space-y-2 text-base text-gray-700 ml-4">
                  <li>1. Coloca el cursor donde quieres escribir</li>
                  <li>2. <strong>Mantén presionado</strong> Ctrl + Espacio</li>
                  <li>3. Habla mientras lo mantienes presionado</li>
                  <li>4. Suelta el atajo cuando termines</li>
                  <li>5. Espera 2-3 segundos - ¡El texto aparece!</li>
                </ol>
              </div>
              
              <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
                <p className="text-lg font-bold text-purple-900 mb-2">
                  Modo 2: Toggle (Presionar para Iniciar/Detener)
                </p>
                <p className="text-base text-gray-700 mb-2">
                  Si desactivas "Push To Talk" en la configuración:
                </p>
                <ol className="space-y-2 text-base text-gray-700 ml-4">
                  <li>1. Presiona Ctrl + Espacio una vez para INICIAR</li>
                  <li>2. Habla todo lo que quieras</li>
                  <li>3. Presiona Ctrl + Espacio otra vez para DETENER</li>
                </ol>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4">
              <h5 className="text-xl font-bold text-green-900 mb-2">✅ Ventajas</h5>
              <ul className="space-y-1 text-base text-gray-700">
                <li>• Funciona en CUALQUIER app</li>
                <li>• 100% privado (todo local)</li>
                <li>• Funciona sin internet</li>
                <li>• Súper rápido</li>
              </ul>
            </div>
            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
              <h5 className="text-xl font-bold text-red-900 mb-2">⚠️ Importante</h5>
              <ul className="space-y-1 text-base text-gray-700">
                <li>• Debes MANTENER presionado el atajo</li>
                <li>• Coloca el cursor antes de hablar</li>
                <li>• Espera 2-3 segundos después</li>
                <li>• Verifica que Handy esté abierto</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Comparación */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-300 rounded-xl p-6">
          <h4 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            🆚 ¿Cuál Usar?
          </h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-xl font-bold text-blue-900 mb-3">Usa VoiceScribe Web para:</p>
              <ul className="space-y-2 text-base text-gray-700">
                <li>✓ Transcripciones largas con edición</li>
                <li>✓ Guardar y descargar transcripciones</li>
                <li>✓ Usar desde cualquier dispositivo</li>
                <li>✓ No instalar nada</li>
              </ul>
            </div>
            <div>
              <p className="text-xl font-bold text-purple-900 mb-3">Usa Handy Desktop para:</p>
              <ul className="space-y-2 text-base text-gray-700">
                <li>✓ Escribir en Word, Excel, emails</li>
                <li>✓ Máxima privacidad (todo local)</li>
                <li>✓ Funcionar sin internet</li>
                <li>✓ Atajo rápido global</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          <Button
            onClick={() => {
              window.location.href = '/handy-guia';
            }}
            className="w-full h-16 text-2xl font-bold bg-purple-600 hover:bg-purple-700"
          >
            📖 Ver Guía Completa y Simple
          </Button>
          <Button
            onClick={() => setIsOpen(false)}
            variant="outline"
            className="w-full h-14 text-xl font-bold border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            Cerrar
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default QuickHelp;
