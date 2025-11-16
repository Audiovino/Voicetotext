import { lazy, Suspense, useState } from "react";
import Hero from "@/components/voicescribe/Hero";
import AccessibilityControls from "@/components/voicescribe/AccessibilityControls";
import AboutHandy from "@/components/voicescribe/AboutHandy";
import HandyButtons from "@/components/voicescribe/HandyButtons";
import VoiceNotepad from "@/components/voicescribe/VoiceNotepad";
import QuickHelp from "@/components/voicescribe/QuickHelp";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mic, Volume2, Settings, FileText } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

// Lazy load components
const SimpleTranscription = lazy(() => import("@/components/voicescribe/SimpleTranscription"));
const SimpleVoiceClone = lazy(() => import("@/components/voicescribe/SimpleVoiceClone"));
const Footer = lazy(() => import("@/components/voicescribe/Footer"));

const LoadingFallback = () => (
  <div className="flex items-center justify-center py-12">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
  </div>
);

const VoiceScribe = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'notepad' | 'transcription' | 'voice'>('notepad');

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Controles de Accesibilidad Flotantes */}
      <div className="fixed top-20 right-4 z-50 max-w-sm hidden lg:block">
        <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-2xl">
          <AccessibilityControls />
        </div>
      </div>

      {/* Botón de Ayuda Flotante */}
      <QuickHelp />

      <Hero />

      {/* Sección Principal - Organizada */}
      <div id="opciones" className="container mx-auto px-4 py-12 max-w-6xl">
        
        {/* Controles de Accesibilidad para Móvil */}
        <div className="lg:hidden mb-8">
          <Card className="p-6 bg-blue-50 border-2 border-blue-200">
            <div className="flex items-center gap-3 mb-4">
              <Settings className="h-8 w-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-blue-900">Ajustes de Accesibilidad</h3>
            </div>
            <AccessibilityControls />
          </Card>
        </div>

        {/* Título de Sección */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
            {t('options.title')}
          </h2>
          <p className="text-lg md:text-xl lg:text-2xl text-gray-600">
            {t('options.subtitle')}
          </p>
        </div>

        {/* Selector de Funciones - Más Grande y Claro */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
          <Button
            onClick={() => setActiveTab('notepad')}
            className={`h-auto min-h-[160px] md:min-h-[200px] py-6 md:py-8 px-4 md:px-6 flex flex-col items-center gap-3 md:gap-4 transition-all ${
              activeTab === 'notepad'
                ? 'bg-blue-600 hover:bg-blue-700 shadow-2xl scale-105'
                : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
            }`}
          >
            <FileText className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0" />
            <div className="w-full text-center">
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-1 md:mb-2 break-words">
                📝 {t('options.notepad.title')}
              </h3>
              <p className="text-sm md:text-base lg:text-lg opacity-90 break-words">
                {t('options.notepad.description')}
              </p>
            </div>
          </Button>

          <Button
            onClick={() => setActiveTab('transcription')}
            className={`h-auto min-h-[160px] md:min-h-[200px] py-6 md:py-8 px-4 md:px-6 flex flex-col items-center gap-3 md:gap-4 transition-all ${
              activeTab === 'transcription'
                ? 'bg-emerald-600 hover:bg-emerald-700 shadow-2xl scale-105'
                : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
            }`}
          >
            <Mic className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0" />
            <div className="w-full text-center">
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-1 md:mb-2 break-words">
                🎤 {t('options.transcription.title')}
              </h3>
              <p className="text-sm md:text-base lg:text-lg opacity-90 break-words">
                {t('options.transcription.description')}
              </p>
            </div>
          </Button>

          <Button
            onClick={() => setActiveTab('voice')}
            className={`h-auto min-h-[160px] md:min-h-[200px] py-6 md:py-8 px-4 md:px-6 flex flex-col items-center gap-3 md:gap-4 transition-all ${
              activeTab === 'voice'
                ? 'bg-purple-600 hover:bg-purple-700 shadow-2xl scale-105'
                : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
            }`}
          >
            <Volume2 className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0" />
            <div className="w-full text-center">
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-1 md:mb-2 break-words">
                🔊 {t('options.voiceClone.title')}
              </h3>
              <p className="text-sm md:text-base lg:text-lg opacity-90 break-words">
                {t('options.voiceClone.description')}
              </p>
            </div>
          </Button>
        </div>

        {/* Área de Trabajo */}
        <Suspense fallback={<LoadingFallback />}>
          {activeTab === 'notepad' && (
            <div className="animate-in fade-in duration-500">
              <Card className="p-8 bg-white shadow-xl border-2 border-blue-200">
                <div className="mb-6">
                  <h3 className="text-3xl md:text-4xl font-bold text-blue-900 mb-3">
                    📝 {t('notepad.title')}
                  </h3>
                  <p className="text-xl text-gray-600">
                    {t('notepad.subtitle')}
                  </p>
                </div>
                <VoiceNotepad />
              </Card>
            </div>
          )}

          {activeTab === 'transcription' && (
            <div className="animate-in fade-in duration-500">
              <Card className="p-8 bg-white shadow-xl border-2 border-emerald-200">
                <div className="mb-6">
                  <h3 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-3">
                    📝 {t('options.transcription.title')}
                  </h3>
                  <p className="text-xl text-gray-600">
                    {t('options.transcription.description')}
                  </p>
                </div>
                <SimpleTranscription />
              </Card>
            </div>
          )}

          {activeTab === 'voice' && (
            <div className="animate-in fade-in duration-500">
              <Card className="p-8 bg-white shadow-xl border-2 border-purple-200">
                <div className="mb-6">
                  <h3 className="text-3xl md:text-4xl font-bold text-purple-900 mb-3">
                    🎭 {t('options.voiceClone.title')}
                  </h3>
                  <p className="text-xl text-gray-600">
                    {t('options.voiceClone.description')}
                  </p>
                </div>
                <SimpleVoiceClone />
              </Card>
            </div>
          )}
        </Suspense>

        {/* Información de Ayuda */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <Card className="p-6 bg-blue-50 border-2 border-blue-200">
            <h4 className="text-2xl font-bold text-blue-900 mb-3">💡 {t('tips.title')}</h4>
            <ul className="space-y-2 text-lg text-blue-800">
              <li>✓ {t('tips.tip1')}</li>
              <li>✓ {t('tips.tip2')}</li>
              <li>✓ {t('tips.tip3')}</li>
              <li>✓ {t('tips.tip4')}</li>
            </ul>
          </Card>

          <Card className="p-6 bg-green-50 border-2 border-green-200">
            <h4 className="text-2xl font-bold text-green-900 mb-3">🎯 {t('browsers.title')}</h4>
            <ul className="space-y-2 text-lg text-green-800">
              <li>✓ {t('browsers.chrome')}</li>
              <li>✓ {t('browsers.edge')}</li>
              <li>✓ {t('browsers.safari')}</li>
              <li>✓ {t('browsers.internet')}</li>
            </ul>
          </Card>
        </div>

        {/* Sección Handy - Simplificada */}
        <div className="mt-16">
          <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 border-4 border-purple-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-6xl">🎤</div>
              <div>
                <h3 className="text-3xl md:text-4xl font-bold text-purple-900">
                  {t('handy.title')}
                </h3>
                <p className="text-xl md:text-2xl text-purple-700">
                  {t('handy.subtitle')}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-6 rounded-xl border-2 border-purple-200">
                <h4 className="text-2xl font-bold text-purple-900 mb-3">
                  🚀 {t('handy.what.title')}
                </h4>
                <p className="text-lg text-gray-700 mb-4">
                  {t('handy.what.description')}
                </p>
                <ul className="space-y-2 text-base text-gray-700">
                  <li>✅ {t('handy.what.features.private')}</li>
                  <li>✅ {t('handy.what.features.fast')}</li>
                  <li>✅ {t('handy.what.features.offline')}</li>
                  <li>✅ {t('handy.what.features.free')}</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl border-2 border-purple-200">
                <h4 className="text-2xl font-bold text-purple-900 mb-3">
                  ⚡ {t('handy.how.title')}
                </h4>
                <ol className="space-y-3 text-lg text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-purple-600">1.</span>
                    <span>{t('handy.how.step1')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-purple-600">2.</span>
                    <span>{t('handy.how.step2')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-purple-600">3.</span>
                    <span>{t('handy.how.step3')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-purple-600">4.</span>
                    <span>{t('handy.how.step4')}</span>
                  </li>
                </ol>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <Button 
                onClick={() => {
                  window.open('https://handy.computer/', '_blank');
                }}
                className="flex-1 h-24 text-2xl md:text-3xl font-bold bg-purple-600 hover:bg-purple-700 shadow-lg hover:shadow-xl transition-all"
              >
                📥 {t('handy.download')}
              </Button>
              <Button 
                onClick={() => {
                  window.location.href = '/handy-guia';
                }}
                variant="outline" 
                className="flex-1 h-24 text-2xl md:text-3xl font-bold border-4 border-purple-600 text-purple-600 hover:bg-purple-50 shadow-lg hover:shadow-xl transition-all"
              >
                📖 {t('handy.guide')}
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Secciones Adicionales de Handy */}
      <Suspense fallback={<LoadingFallback />}>
        <AboutHandy />
        <HandyButtons />
        <Footer />
      </Suspense>
    </div>
  );
};

export default VoiceScribe;
