import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card } from "@/components/ui/card";
import { Heart, Code, Users, Sparkles } from "lucide-react";

const AboutHandy = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-pink-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Sobre Handy
          </h2>
          <p className="text-2xl text-gray-600 max-w-3xl mx-auto">
            La historia detrás de la herramienta de voz a texto más "forkeable"
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl mb-12"
        >
          <div className="mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <Heart className="w-10 h-10 text-red-500" />
              ¿Por Qué Existe Handy?
            </h3>
            <p className="text-xl text-gray-700 leading-relaxed mb-4">
              Construí Handy porque me rompí un dedo, me pusieron un yeso y como resultado 
              mi mano quedó fuera de servicio. Probé algunas de las aplicaciones de voz a 
              texto existentes, pero ninguna era de código abierto y extensible.
            </p>
            <p className="text-xl text-gray-700 leading-relaxed">
              Así que Handy fue creado para llenar este vacío.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200">
              <h4 className="text-2xl font-bold text-blue-900 mb-4">
                🎯 Objetivos del Proyecto
              </h4>
              <p className="text-lg text-gray-700 mb-4 font-semibold">
                Handy no intenta ser la mejor app de voz a texto. 
                Intenta ser la más "forkeable".
              </p>
              <p className="text-base text-gray-700">
                Handy es un punto de partida para cuando necesitas funciones de accesibilidad, 
                quieres experimentar con computación por voz, o simplemente prefieres 
                herramientas que realmente puedas poseer y modificar.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
              <h4 className="text-2xl font-bold text-green-900 mb-4">
                🔧 Diseñado para Ser Modificado
              </h4>
              <p className="text-lg text-gray-700 mb-4">
                El proyecto está diseñado para ser pequeño y extensible. Es opinionado y 
                podrías tener solicitudes de funciones que no lleguen al proyecto principal.
              </p>
              <p className="text-base text-gray-700 font-semibold">
                Pero eres más que bienvenido a implementarlas tú mismo.
              </p>
            </Card>
          </div>

          <div className="bg-purple-50 border-2 border-purple-300 rounded-xl p-8 mb-8">
            <h4 className="text-3xl font-bold text-purple-900 mb-6 text-center flex items-center justify-center gap-3">
              <Code className="w-10 h-10" />
              Bajo el Capó
            </h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3 text-lg text-gray-700">
                <p>• Presiona un atajo para iniciar/detener grabación</p>
                <p>• El silencio se elimina vía filtro VAD (silero)</p>
                <p>• Transcribe usando modelos Whisper o Parakeet</p>
                <p>• Pega el texto directamente en cualquier app</p>
              </div>
              <div className="space-y-3 text-lg text-gray-700">
                <p>• Funciona completamente en tu máquina</p>
                <p>• Aceleración GPU cuando está disponible</p>
                <p>• Compatible con Windows, macOS y Linux</p>
                <p>• <strong>Eso es todo.</strong></p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-pink-100 to-purple-100 border-2 border-pink-300 rounded-xl p-8">
            <h4 className="text-3xl font-bold text-purple-900 mb-4 text-center flex items-center justify-center gap-3">
              <Users className="w-10 h-10" />
              Echa una Mano
            </h4>
            <p className="text-xl text-gray-700 mb-6 text-center">
              ¿Quieres ayudar a hacer este código más limpio, robusto y accesible?
            </p>
            <div className="space-y-4 text-lg text-gray-700">
              <p>
                Estoy buscando activamente colaboradores que quieran ayudar a hacer esta 
                base de código más limpia, más robusta y más accesible.
              </p>
              <p>
                Espero que Handy pueda ser la base de código inicial más simple para alguien 
                que quiera jugar con una aplicación de escritorio de voz a texto.
              </p>
              <p className="font-semibold text-purple-900">
                Hay tanta posibilidad en las interfaces de computación por voz que solo 
                necesitan a alguien con imaginación para hacerlas realidad.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-3xl p-8 shadow-xl text-center"
        >
          <Sparkles className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Empieza Aquí
          </h3>
          <p className="text-xl text-gray-700 mb-6">
            Descárgalo, pruébalo, lee el código. Ve si funciona para lo que necesitas.
          </p>
          <p className="text-2xl font-bold text-purple-900">
            Tu búsqueda de la herramienta de voz a texto correcta puede terminar aquí—no 
            porque Handy sea perfecto, sino porque puedes hacerlo perfecto para ti.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHandy;
