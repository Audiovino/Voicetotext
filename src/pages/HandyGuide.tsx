import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HandyGuide = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Botón Volver */}
        <Button
          onClick={() => navigate(-1)}
          variant="outline"
          className="mb-8 h-16 px-8 text-xl font-bold"
        >
          <ArrowLeft className="w-6 h-6 mr-3" />
          Volver
        </Button>

        {/* Título Principal */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            🎤 Guía Simple de Handy
          </h1>
          <p className="text-2xl md:text-3xl text-gray-600">
            Aprende a usar Handy en 3 pasos
          </p>
        </div>

        {/* PASO 1 */}
        <Card className="p-8 md:p-12 mb-8 bg-gradient-to-br from-blue-50 to-cyan-50 border-4 border-blue-300">
          <div className="flex items-center gap-4 mb-6">
            <div className="text-6xl md:text-7xl">1️⃣</div>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900">
              Descargar Handy
            </h2>
          </div>

          <div className="space-y-6">
            <p className="text-2xl md:text-3xl text-gray-800 font-semibold">
              Haz clic en este botón:
            </p>

            <Button
              onClick={() => window.open('https://handy.computer/', '_blank')}
              className="w-full h-32 text-3xl md:text-4xl font-bold bg-blue-600 hover:bg-blue-700 shadow-xl"
            >
              <Download className="w-12 h-12 mr-4" />
              DESCARGAR HANDY
            </Button>

            <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
              <p className="text-xl md:text-2xl text-gray-700 mb-4">
                📌 <strong>Después de hacer clic:</strong>
              </p>
              <ol className="space-y-3 text-xl md:text-2xl text-gray-700 ml-6">
                <li>1. Se abrirá una página nueva</li>
                <li>2. Haz clic en el botón de descarga</li>
                <li>3. Elige tu sistema (Windows, Mac o Linux)</li>
                <li>4. Instala el programa como cualquier otro</li>
              </ol>
            </div>
          </div>
        </Card>

        {/* PASO 2 */}
        <Card className="p-8 md:p-12 mb-8 bg-gradient-to-br from-green-50 to-emerald-50 border-4 border-green-300">
          <div className="flex items-center gap-4 mb-6">
            <div className="text-6xl md:text-7xl">2️⃣</div>
            <h2 className="text-4xl md:text-5xl font-bold text-green-900">
              Abrir Handy
            </h2>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl p-8 border-2 border-green-200">
              <p className="text-2xl md:text-3xl text-gray-800 font-semibold mb-6">
                Después de instalar:
              </p>
              <div className="space-y-4 text-xl md:text-2xl text-gray-700">
                <div className="flex items-start gap-4">
                  <span className="text-3xl">💻</span>
                  <p>Busca "Handy" en tu computadora y ábrelo</p>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-3xl">✅</span>
                  <p>Verás una ventana pequeña - ¡eso es Handy!</p>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-3xl">🎤</span>
                  <p>Permite el acceso al micrófono si te lo pide</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* PASO 3 */}
        <Card className="p-8 md:p-12 mb-8 bg-gradient-to-br from-purple-50 to-pink-50 border-4 border-purple-300">
          <div className="flex items-center gap-4 mb-6">
            <div className="text-6xl md:text-7xl">3️⃣</div>
            <h2 className="text-4xl md:text-5xl font-bold text-purple-900">
              Usar Handy
            </h2>
          </div>

          <div className="space-y-6">
            <div className="bg-yellow-100 rounded-xl p-8 border-4 border-yellow-400">
              <p className="text-3xl md:text-4xl font-bold text-yellow-900 mb-6 text-center">
                ⚠️ MUY IMPORTANTE ⚠️
              </p>
              <p className="text-2xl md:text-3xl text-yellow-900 font-bold text-center">
                Debes MANTENER PRESIONADO el atajo mientras hablas
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border-2 border-purple-200">
              <p className="text-2xl md:text-3xl text-gray-800 font-semibold mb-6">
                📝 Instrucciones paso a paso:
              </p>
              <ol className="space-y-6 text-xl md:text-2xl text-gray-700">
                <li className="flex items-start gap-4">
                  <span className="font-bold text-purple-600 text-3xl">1.</span>
                  <div>
                    <p className="font-semibold mb-2">Abre donde quieres escribir</p>
                    <p className="text-lg text-gray-600">
                      (Word, email, WhatsApp, Bloc de notas, etc.)
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="font-bold text-purple-600 text-3xl">2.</span>
                  <div>
                    <p className="font-semibold mb-2">Haz clic donde quieres el texto</p>
                    <p className="text-lg text-gray-600">
                      (El cursor debe estar parpadeando)
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="font-bold text-purple-600 text-3xl">3.</span>
                  <div>
                    <p className="font-semibold mb-4">MANTÉN PRESIONADO:</p>
                    <div className="bg-gray-800 text-white px-8 py-6 rounded-lg text-center">
                      <kbd className="text-3xl md:text-4xl font-bold">Ctrl + Espacio</kbd>
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="font-bold text-purple-600 text-3xl">4.</span>
                  <div>
                    <p className="font-semibold mb-2">Habla mientras lo mantienes presionado</p>
                    <p className="text-lg text-gray-600">
                      Di lo que quieres escribir, claro y despacio
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="font-bold text-purple-600 text-3xl">5.</span>
                  <div>
                    <p className="font-semibold mb-2">Suelta el atajo cuando termines</p>
                    <p className="text-lg text-gray-600">
                      Deja de presionar Ctrl + Espacio
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="font-bold text-purple-600 text-3xl">6.</span>
                  <div>
                    <p className="font-semibold mb-2">Espera 2-3 segundos</p>
                    <p className="text-lg text-gray-600">
                      ¡El texto aparecerá automáticamente!
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </Card>

        {/* Ejemplo Visual */}
        <Card className="p-8 md:p-12 mb-8 bg-gradient-to-br from-orange-50 to-red-50 border-4 border-orange-300">
          <h2 className="text-4xl md:text-5xl font-bold text-orange-900 mb-8 text-center">
            🎬 Ejemplo Práctico
          </h2>

          <div className="space-y-6">
            <div className="bg-white rounded-xl p-8 border-2 border-orange-200">
              <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Imagina que quieres escribir un email:
              </p>
              
              <div className="space-y-6 text-xl md:text-2xl text-gray-700">
                <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
                  <span className="text-4xl">📧</span>
                  <p>Abres tu email (Gmail, Outlook, etc.)</p>
                </div>
                
                <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
                  <span className="text-4xl">👆</span>
                  <p>Haces clic en el cuadro de texto</p>
                </div>
                
                <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-lg">
                  <span className="text-4xl">⌨️</span>
                  <p>Presionas y MANTIENES Ctrl + Espacio</p>
                </div>
                
                <div className="flex items-center gap-4 p-4 bg-yellow-50 rounded-lg">
                  <span className="text-4xl">🗣️</span>
                  <p>Dices: "Hola Juan, te escribo para..."</p>
                </div>
                
                <div className="flex items-center gap-4 p-4 bg-pink-50 rounded-lg">
                  <span className="text-4xl">🎉</span>
                  <p>Sueltas el atajo y ¡aparece el texto!</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Problemas Comunes */}
        <Card className="p-8 md:p-12 mb-8 bg-red-50 border-4 border-red-300">
          <h2 className="text-4xl md:text-5xl font-bold text-red-900 mb-8 text-center">
            ❌ Si No Funciona
          </h2>

          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border-2 border-red-200">
              <p className="text-2xl font-bold text-red-900 mb-4">
                "No pasa nada cuando presiono el atajo"
              </p>
              <ul className="space-y-3 text-xl text-gray-700 ml-6">
                <li>✓ Verifica que Handy esté abierto (mira la barra de tareas)</li>
                <li>✓ Asegúrate de MANTENER presionado, no solo tocar</li>
                <li>✓ El cursor debe estar en un lugar donde puedas escribir</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-red-200">
              <p className="text-2xl font-bold text-red-900 mb-4">
                "No detecta mi voz"
              </p>
              <ul className="space-y-3 text-xl text-gray-700 ml-6">
                <li>✓ Verifica que el micrófono esté conectado</li>
                <li>✓ Habla más cerca del micrófono</li>
                <li>✓ Revisa los permisos de micrófono en Windows</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-red-200">
              <p className="text-2xl font-bold text-red-900 mb-4">
                "Transcribe mal en español"
              </p>
              <ul className="space-y-3 text-xl text-gray-700 ml-6">
                <li>✓ Habla más claro y despacio</li>
                <li>✓ Usa un lugar más silencioso</li>
                <li>✓ Verifica que el idioma esté en español en Handy</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Botón Final */}
        <div className="text-center">
          <Button
            onClick={() => navigate(-1)}
            className="h-24 px-12 text-3xl font-bold bg-purple-600 hover:bg-purple-700 shadow-xl"
          >
            ✅ ¡Entendido! Volver
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HandyGuide;
