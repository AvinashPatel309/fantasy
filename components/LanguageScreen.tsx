import { useState } from 'react';
import { ArrowLeft, Check, Globe } from 'lucide-react';
import type { Screen } from '../App'; 

interface LanguageScreenProps {
  onNavigate: (screen: Screen) => void;
}

const languages = [
  { code: 'af', name: 'Afrikaans', nativeName: 'Afrikaans' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'fa', name: 'Dari', nativeName: 'دری' },
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली' },
  { code: 'ps', name: 'Pashto', nativeName: 'پښتو' },
  { code: 'si', name: 'Sinhala', nativeName: 'සිංහල' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو' }
];

export function LanguageScreen({ onNavigate }: LanguageScreenProps) {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleLanguageSelect = (code: string) => {
    setSelectedLanguage(code);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e]">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-[#e63946]/15 to-[#f77f00]/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>
        
        <div className="relative flex items-center gap-4">
          <button
            onClick={() => onNavigate('settings')}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f77f00] to-[#fcbf49] flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white text-lg">Language</h1>
              <p className="text-white/60 text-xs">Choose your preferred language</p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-gradient-to-r from-[#06d6a0] to-[#1b9aaa] rounded-full shadow-2xl animate-slide-in-up">
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-white" />
            <p className="text-white">Language updated successfully</p>
          </div>
        </div>
      )}

      {/* Languages List */}
      <div className="px-6 py-6 space-y-3">
        {languages.map((language, index) => (
          <button
            key={language.code}
            onClick={() => handleLanguageSelect(language.code)}
            className="w-full relative group"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Background gradient that appears on selection */}
            <div className={`absolute inset-0 rounded-xl transition-all duration-300 ${
              selectedLanguage === language.code
                ? 'bg-gradient-to-r from-[#f77f00] to-[#fcbf49] opacity-100'
                : 'bg-white/5 group-hover:bg-white/10 opacity-100'
            }`}></div>
            
            {/* Content */}
            <div className="relative flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                  selectedLanguage === language.code
                    ? 'bg-white/20'
                    : 'bg-white/10'
                }`}>
                  <Globe className={`w-6 h-6 ${
                    selectedLanguage === language.code ? 'text-white' : 'text-white/60'
                  }`} />
                </div>
                <div className="text-left">
                  <p className={`${
                    selectedLanguage === language.code ? 'text-white' : 'text-white/90'
                  }`}>
                    {language.name}
                  </p>
                  <p className={`${
                    selectedLanguage === language.code ? 'text-white/80' : 'text-white/50'
                  }`}>
                    {language.nativeName}
                  </p>
                </div>
              </div>

              {/* Check mark for selected language */}
              {selectedLanguage === language.code && (
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                  <Check className="w-5 h-5 text-[#f77f00]" />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Info Card */}
      <div className="mx-6 mb-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
        <div className="flex gap-3">
          <Globe className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-white/90">Language Preference</p>
            <p className="text-white/60">Your language preference will be saved and applied across the app. Some content may still appear in English if translations are unavailable.</p>
          </div>
        </div>
      </div>
    </div>
  );
}