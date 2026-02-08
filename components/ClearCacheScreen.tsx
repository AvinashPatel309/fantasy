import { useState } from 'react';
import { ArrowLeft, Trash2, HardDrive, Image, FileText, Music, Video, Check } from 'lucide-react';
import type { Screen } from '../App'; 

interface ClearCacheScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function ClearCacheScreen({ onNavigate }: ClearCacheScreenProps) {
  const [clearing, setClearing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const cacheData = [
    {
      icon: Image,
      label: 'Image Cache',
      size: '124.5 MB',
      description: 'Cached player photos and match images',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: FileText,
      label: 'App Data',
      size: '45.2 MB',
      description: 'Temporary app data and settings',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Video,
      label: 'Video Cache',
      size: '89.7 MB',
      description: 'Cached video highlights',
      color: 'from-red-500 to-orange-500'
    },
    {
      icon: Music,
      label: 'Audio Cache',
      size: '12.3 MB',
      description: 'Sound effects and notifications',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const totalSize = cacheData.reduce((acc, item) => {
    const size = parseFloat(item.size);
    return acc + size;
  }, 0);

  const handleClearCache = async () => {
    setClearing(true);
    
    // Simulate cache clearing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setClearing(false);
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
      onNavigate('settings');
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
              <Trash2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white text-lg">Clear Cache</h1>
              <p className="text-white/60 text-xs">Free up storage space</p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-gradient-to-r from-[#06d6a0] to-[#1b9aaa] rounded-full shadow-2xl animate-slide-in-up">
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-white" />
            <p className="text-white">Cache cleared successfully</p>
          </div>
        </div>
      )}

      {/* Total Storage Card */}
      <div className="px-6 pt-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#f77f00] to-[#fcbf49] p-6">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <HardDrive className="w-8 h-8 text-white" />
              </div>
              <div className="text-right">
                <p className="text-white/80 text-xs">Total Cache Size</p>
                <h2 className="text-white text-lg">{totalSize.toFixed(1)} MB</h2>
              </div>
            </div>
            
            {/* Storage Bar */}
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full" style={{ width: '65%' }}></div>
            </div>
            <p className="text-white/80 mt-2">65% of cache storage used</p>
          </div>

          {/* Background decoration */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
        </div>
      </div>

      {/* Cache Items */}
      <div className="px-6 py-6 space-y-3">
        {cacheData.map((item, index) => (
          <div
            key={index}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white">{item.label}</p>
                  <p className="text-white/50">{item.description}</p>
                </div>
              </div>
              <p className="text-white/70">{item.size}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Clear Button */}
      <div className="px-6 pb-6">
        <button
          onClick={handleClearCache}
          disabled={clearing}
          className="w-full py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl hover:shadow-lg hover:shadow-red-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {clearing ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Clearing Cache...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <Trash2 className="w-5 h-5" />
              <span>Clear All Cache</span>
            </div>
          )}
        </button>
      </div>

      {/* Info Card */}
      <div className="mx-6 mb-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
        <div className="flex gap-3">
          <HardDrive className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-white/90">What happens when you clear cache?</p>
            <p className="text-white/60">Clearing cache will free up storage space and may improve app performance. Your account data and settings will not be affected.</p>
          </div>
        </div>
      </div>
    </div>
  );
}