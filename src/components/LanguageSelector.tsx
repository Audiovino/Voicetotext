import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { Globe } from 'lucide-react';
import { useState } from 'react';

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'es' as const, name: 'Español', flag: '🇪🇸' },
    { code: 'en' as const, name: 'English', flag: '🇬🇧' },
    { code: 'pt' as const, name: 'Português', flag: '🇧🇷' }
  ];

  const currentLang = languages.find(l => l.code === language);

  return (
    <div className="relative">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        className="flex items-center gap-1 md:gap-2 h-10 md:h-12 px-2 md:px-4 text-sm md:text-lg font-semibold bg-white/95 backdrop-blur-sm shadow-lg border-2"
      >
        <Globe className="w-4 h-4 md:w-5 md:h-5" />
        <span className="text-xl md:text-2xl">{currentLang?.flag}</span>
        <span className="hidden sm:inline">{currentLang?.name}</span>
      </Button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full right-0 mt-2 bg-white/98 backdrop-blur-md rounded-lg shadow-2xl border-2 border-gray-300 overflow-hidden z-50 min-w-[200px]">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-100 transition-colors ${
                  language === lang.code ? 'bg-blue-50 font-bold' : ''
                }`}
              >
                <span className="text-3xl">{lang.flag}</span>
                <span className="text-lg">{lang.name}</span>
                {language === lang.code && (
                  <span className="ml-auto text-blue-600">✓</span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageSelector;
