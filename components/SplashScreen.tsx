import { Trophy } from 'lucide-react';

export function SplashScreen() {

  return (
    <div className="fixed inset-0 gradient-primary flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative mb-8">
          <div className="absolute inset-0 animate-pulse">
            <div className="w-32 h-32 mx-auto bg-white/20 rounded-full blur-2xl" />
          </div>
          <div className="relative w-32 h-32 mx-auto bg-white rounded-3xl flex items-center justify-center shadow-2xl animate-bounce">
            <Trophy className="w-16 h-16 text-[#e63946]" />
          </div>
        </div>
        
        <h1 className="text-5xl text-white mb-3 animate-pulse">Fantasy11</h1>
        <p className="text-white/90 text-lg">Play. Win. Celebrate.</p>
        
        <div className="mt-12">
          <div className="w-32 h-1 bg-white/20 rounded-full mx-auto overflow-hidden">
            <div className="h-full bg-white rounded-full animate-pulse" style={{ width: '60%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
