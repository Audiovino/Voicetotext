import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap, Cpu, Wrench, Share2 } from "lucide-react";

const HandyButtons = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-pink-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Handy Buttons
          </h2>
          <p className="text-2xl text-gray-600 max-w-3xl mx-auto">
            Dispositivos físicos de un solo propósito para activar Handy. 
            Divertidos y hechos de prácticamente cualquier cosa.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl mb-12"
        >
          <div className="mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              ¿Qué son los Handy Buttons?
            </h3>
            <p className="text-xl text-gray-700 leading-relaxed">
              Los Handy Buttons son dispositivos de entrada de un solo propósito construidos 
              para activar el atajo de Handy. Pueden ser extremadamente divertidos y hechos 
              de prácticamente cualquier cosa en la que puedas meter un microcontrolador y un botón.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
              <h4 className="text-2xl font-bold text-purple-900 mb-4 flex items-center gap-3">
                <Wrench className="w-8 h-8" />
                Crea tu Propio Handy Button
              </h4>
              <p className="text-lg text-gray-700 mb-4">
                La idea principal es hacer un dispositivo de entrada de teclado y hacer que 
                presione el atajo que quieras.
              </p>
              <div className="space-y-3 text-base text-gray-700">
                <p className="font-semibold">Necesitarás:</p>
                <ul className="space-y-2 ml-4">
                  <li>• Una cosa que quieras convertir en botón</li>
                  <li>• Un microcontrolador que soporte QMK/ZMK</li>
                  <li>• El firmware</li>
                  <li>• Un interruptor para actuar como botón</li>
                </ul>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200">
              <h4 className="text-2xl font-bold text-blue-900 mb-4 flex items-center gap-3">
                <Cpu className="w-8 h-8" />
                Hardware Reutilizable
              </h4>
              <p className="text-lg text-gray-700 mb-4">
                El hardware comercial también puede ser reutilizado como Handy Button.
              </p>
              <div className="space-y-3 text-base text-gray-700">
                <p className="font-semibold">Ejemplos de la comunidad:</p>
                <ul className="space-y-2 ml-4">
                  <li>• <strong>Handy M0100:</strong> Mouse Apple vintage convertido</li>
                  <li>• <strong>'Footy' Foot Pedal:</strong> Pedal impreso en 3D</li>
                  <li>• Teclados mecánicos personalizados</li>
                  <li>• Dispositivos USB reprogramables</li>
                </ul>
              </div>
            </Card>
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-6 mb-8">
            <h4 className="text-2xl font-bold text-yellow-900 mb-4 flex items-center gap-3">
              <Zap className="w-8 h-8" />
              ¡Sé Creativo!
            </h4>
            <p className="text-lg text-gray-700">
              La comunidad de teclados mecánicos DIY hace esto mucho más fácil con buena 
              documentación. En el futuro podríamos tener una guía más completa, pero por 
              ahora, ¡explora los botones existentes y sus tutoriales!
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <Button 
              onClick={() => {
                window.open('https://handy.computer/buttons', '_blank');
              }}
              className="flex-1 h-20 text-2xl font-bold bg-pink-600 hover:bg-pink-700 shadow-lg hover:shadow-xl transition-all"
            >
              <Share2 className="w-8 h-8 mr-3" />
              Ver Galería de Botones
            </Button>
            <Button 
              onClick={() => {
                window.open('https://github.com/cjpais/handy', '_blank');
              }}
              variant="outline"
              className="flex-1 h-20 text-2xl font-bold border-4 border-pink-600 text-pink-600 hover:bg-pink-50 shadow-lg hover:shadow-xl transition-all"
            >
              Ver en GitHub
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-xl text-gray-600">
            ¿Creaste tu propio Handy Button? Compártelo con la comunidad en contact@handy.computer
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HandyButtons;
