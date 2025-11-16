import { motion } from "framer-motion";
import { Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSelector from "@/components/LanguageSelector";

const Hero = () => {
  const { t } = useLanguage();
  
  const scrollToDemo = () => {
    const opciones = document.getElementById('opciones');
    if (opciones) {
      opciones.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Language Selector - Fixed top right */}
      <div className="fixed top-2 right-2 md:top-4 md:right-4 z-50">
        <LanguageSelector />
      </div>

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&h=800&fit=crop"
          alt="Person using voice technology"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#F5F3EF]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-[#8FD14F] rounded-full flex items-center justify-center">
              <Mic className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-600">VoiceScribe</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            {t('hero.title')}
          </h1>
          
          <p className="text-base md:text-lg lg:text-xl text-white mb-4 leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            {t('hero.subtitle')}
          </p>
          
          <div className="bg-purple-700 backdrop-blur-sm border-2 border-purple-500 rounded-lg p-3 md:p-4 mb-6 md:mb-8 shadow-lg">
            <p className="text-white font-bold flex items-center gap-2 text-sm md:text-base">
              <span className="text-xl md:text-2xl">♿</span>
              <span>{t('hero.accessibility')}</span>
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-6">
            <Button 
              onClick={scrollToDemo}
              className="bg-gray-900 hover:bg-gray-800 text-white px-6 md:px-8 py-4 md:py-6 text-base md:text-lg rounded-full flex-1"
            >
              {t('hero.getStarted')}
            </Button>
            
            <Button 
              onClick={() => {
                window.open('https://handy.computer/', '_blank');
              }}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 md:px-8 py-4 md:py-6 text-lg md:text-2xl font-bold rounded-full flex-1 shadow-xl hover:shadow-2xl transition-all"
            >
              📥 {t('hero.downloadHandy')}
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute top-4 right-4 w-3 h-3 bg-[#8FD14F] rounded-full animate-pulse" />
          <img
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=600&fit=crop"
            alt="Professional using VoiceScribe"
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
