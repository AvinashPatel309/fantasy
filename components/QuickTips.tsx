import { X, Lightbulb, Trophy, Users, Zap } from 'lucide-react';
import { useState } from 'react';

export function QuickTips() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-24 right-4 z-40 max-w-sm animate-slide-in-up">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="gradient-primary text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            <h3 className="text-white mb-0">Quick Tips</h3>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tips */}
        <div className="p-4 space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
              <Trophy className="w-4 h-4 text-[#e63946]" />
            </div>
            <div>
              <p className="text-sm mb-1">Pick Star Players</p>
              <p className="text-xs text-gray-600">Choose players who are in form</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
              <Users className="w-4 h-4 text-[#f77f00]" />
            </div>
            <div>
              <p className="text-sm mb-1">Balance Your Team</p>
              <p className="text-xs text-gray-600">Mix star and budget players</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-yellow-50 rounded-lg flex items-center justify-center flex-shrink-0">
              <Zap className="w-4 h-4 text-[#fcbf49]" />
            </div>
            <div>
              <p className="text-sm mb-1">Join Early</p>
              <p className="text-xs text-gray-600">More contests to choose from</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
          <button
            onClick={() => setIsVisible(false)}
            className="w-full px-4 py-2 gradient-primary text-white rounded-lg hover:shadow-lg transition-all text-sm"
          >
            Got It!
          </button>
        </div>
      </div>
    </div>
  );
}
