import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { Download, Monitor, Apple, Laptop } from "lucide-react";

const HandyDownload = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const platforms = [
    {
      name: "Windows",
      icon: Monitor,
      description: "Para PC con Windows 10/11",
      color: "bg-blue-500",
      hoverColor: "hover:bg-blue-600"
    },
    {
      name: "macOS",
      icon: Apple,
      description: "Para Mac con macOS",
      color: "bg-gray-700",
      hoverColor: "hover:bg-gray-800"
    },
    {
      name: "Linux",
      icon: Laptop,
      description: "Para distribuciones Linux",
      color: "bg-orange-500",
      hoverColor: "hover:bg-orange-600"
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Descarga Handy Gratis
          </h2>
          <p className="text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
            Transcripción de voz a texto en tu computadora. Funciona sin internet.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl mb-12"
        >
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {platforms.map((platform, index) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="text-center"
              >
                <div className={`${platform.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <platform.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{platform.name}</h3>
                <p className="text-lg text-gray-600">{platform.description}</p>
              </motion.div>
            ))}
          </div>

          <Button
            onClick={() => {
              window.open('https://handy.computer/', '_blank');
            }}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-8 text-3xl font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all"
          >
            <Download className="w-10 h-10 mr-4" />
            Descargar Ahora
          </Button>

          <div className="mt-8 bg-purple-50 rounded-2xl p-6">
            <h3 className="text-2xl font-bold text-purple-900 mb-4 text-center">
              📋 Instrucciones Simples:
            </h3>
            <ol className="space-y-3 text-xl text-purple-800">
              <li className="flex items-start gap-3">
                <span className="font-bold text-2xl">1.</span>
                <span>Haz clic en el botón "Descargar Ahora"</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-2xl">2.</span>
                <span>Elige tu sistema operativo (Windows, Mac o Linux)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-2xl">3.</span>
                <span>Instala el programa en tu computadora</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-2xl">4.</span>
                <span>¡Listo! Ya puedes usar transcripción de voz sin internet</span>
              </li>
            </ol>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-xl text-gray-600">
            ✅ Gratis para siempre • ✅ Sin registro • ✅ Funciona sin internet
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HandyDownload;
