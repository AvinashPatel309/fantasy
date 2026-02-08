import { useState } from 'react';
import { ArrowLeft, Crown, Star, Award, Check, AlertTriangle, Trash2, X} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { Screen } from "../App";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';

interface Player {
  id: number;
  name: string;
  team: string;
  role: 'WK' | 'BAT' | 'AR' | 'BOWL';
  points: number;
  credits: number;
  selectedBy: number;
  playedLastMatch: boolean;
  imageUrl: string;
}

interface ChooseCaptainScreenProps {
  onBack: () => void;
  onSaveTeam: (captain: Player, viceCaptain: Player) => void;
  onNavigate?: (screen: Screen, data?: any) => void;
  data?: any;
  selectedPlayers: Player[];
  match: {
    team1: string;
    team2: string;
    timeRemaining: string;
  };
}

export function ChooseCaptainScreen({
  onBack,
  onSaveTeam,
  selectedPlayers,
  match,
}: ChooseCaptainScreenProps) {
  const [captain, setCaptain] = useState<Player | null>(null);
  const [viceCaptain, setViceCaptain] = useState<Player | null>(null);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Handler for back button
  const handleBackClick = () => {
    // If captain or vice-captain is selected, show confirmation dialog
    if (captain || viceCaptain) {
      setShowExitConfirm(true);
    } else {
      // No changes, just go back
      onBack();
    }
  };

  // Handler for confirming exit
  const handleConfirmExit = () => {
    setShowExitConfirm(false);
    onBack();
  };

  const roleGradients = {
    WK: 'from-purple-500 to-pink-500',
    BAT: 'from-blue-500 to-cyan-500',
    AR: 'from-orange-500 to-red-500',
    BOWL: 'from-green-500 to-emerald-500',
  };

  const handleCaptainSelect = (player: Player) => {
    if (captain?.id === player.id) {
      setCaptain(null);
    } else {
      setCaptain(player);
      if (viceCaptain?.id === player.id) {
        setViceCaptain(null);
      }
    }
  };

  const handleViceCaptainSelect = (player: Player) => {
    if (viceCaptain?.id === player.id) {
      setViceCaptain(null);
    } else {
      setViceCaptain(player);
      if (captain?.id === player.id) {
        setCaptain(null);
      }
    }
  };

  const handleContinue = () => {
    if (!captain || !viceCaptain) {
      toast.error('Please select both Captain and Vice-Captain');
      return;
    }
    onSaveTeam(captain, viceCaptain);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#e63946] rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse-soft"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-[#f77f00] rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse-soft" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Header */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-white/5 border-b border-white/10"
      >
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleBackClick}
              className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <div>
              <h1 className="text-lg">Choose Captain</h1>
              <p className="text-xs text-gray-400">{match.timeRemaining} left</p>
            </div>
          </div>
        </div>

        {/* Selection Status */}
        <div className="px-4 pb-4">
          <div className="grid grid-cols-2 gap-3">
            {/* Captain Card */}
            <div className={`rounded-2xl p-4 border-2 transition-all ${
              captain 
                ? 'bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 border-[#fcbf49]' 
                : 'bg-white/5 border-white/10 border-dashed'
            }`}>
              <div className="flex items-center gap-2 mb-2">
                <Crown className={`w-4 h-4 ${captain ? 'text-[#fcbf49]' : 'text-gray-500'}`} />
                <span className="text-xs">Captain</span>
              </div>
              {captain ? (
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#fcbf49]">
                    <ImageWithFallback
                      src={captain.imageUrl}
                      alt={captain.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{captain.name}</p>
                    <p className="text-xs text-[#fcbf49]">2x Points</p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-gray-500">Not selected</p>
              )}
            </div>

            {/* Vice-Captain Card */}
            <div className={`rounded-2xl p-4 border-2 transition-all ${
              viceCaptain 
                ? 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-400' 
                : 'bg-white/5 border-white/10 border-dashed'
            }`}>
              <div className="flex items-center gap-2 mb-2">
                <Award className={`w-4 h-4 ${viceCaptain ? 'text-purple-400' : 'text-gray-500'}`} />
                <span className="text-xs">Vice-Captain</span>
              </div>
              {viceCaptain ? (
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-purple-400">
                    <ImageWithFallback
                      src={viceCaptain.imageUrl}
                      alt={viceCaptain.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{viceCaptain.name}</p>
                    <p className="text-xs text-purple-400">1.5x Points</p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-gray-500">Not selected</p>
              )}
            </div>
          </div>
        </div>
      </motion.header>

      {/* Info Banner */}
      <div className="px-4 py-3 bg-gradient-to-r from-[#e63946]/10 to-[#f77f00]/10 border-y border-white/5">
        <div className="flex items-start gap-2 text-xs text-gray-300">
          <Star className="w-4 h-4 text-[#fcbf49] flex-shrink-0 mt-0.5" />
          <div>
            <p className="mb-1">Captain gets 2x points, Vice-Captain gets 1.5x points</p>
            <p className="text-gray-400">Choose players who are likely to perform well</p>
          </div>
        </div>
      </div>

      {/* Players List */}
      <main className="px-4 py-6 pb-32">
        <motion.div layout className="space-y-3">
          <AnimatePresence mode="popLayout">
            {selectedPlayers.map((player, index) => {
              const isCaptain = captain?.id === player.id;
              const isViceCaptain = viceCaptain?.id === player.id;
              const gradient = roleGradients[player.role];
              
              return (
                <motion.div
                  key={player.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className={`relative rounded-2xl overflow-hidden ${
                    isCaptain || isViceCaptain ? 'ring-2' : ''
                  } ${
                    isCaptain ? 'ring-[#fcbf49]' : isViceCaptain ? 'ring-purple-400' : ''
                  }`}
                >
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-10`}></div>
                  
                  {/* Glass Effect */}
                  <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 p-4">
                    <div className="flex items-center gap-4">
                      {/* Player Avatar */}
                      <div className="relative flex-shrink-0">
                        <div className={`w-16 h-16 rounded-2xl overflow-hidden ring-2 ${
                          isCaptain ? 'ring-[#fcbf49]' : isViceCaptain ? 'ring-purple-400' : 'ring-white/20'
                        }`}>
                          <ImageWithFallback
                            src={player.imageUrl}
                            alt={player.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        {/* Team Badge */}
                        <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-lg flex items-center justify-center text-[10px] ${
                          player.team === 'ENG' ? 'bg-red-500' : 'bg-green-600'
                        }`}>
                          {player.team === 'ENG' ? '🏴' : '🇧🇩'}
                        </div>
                        
                        {/* Captain/VC Badge */}
                        {(isCaptain || isViceCaptain) && (
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className={`absolute -top-2 -left-2 w-7 h-7 rounded-full flex items-center justify-center ${
                              isCaptain ? 'bg-[#fcbf49]' : 'bg-purple-500'
                            }`}
                          >
                            {isCaptain ? (
                              <Crown className="w-4 h-4 text-white" />
                            ) : (
                              <Award className="w-4 h-4 text-white" />
                            )}
                          </motion.div>
                        )}
                      </div>

                      {/* Player Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm mb-1 truncate">{player.name}</h3>
                            <div className="flex items-center gap-2">
                              <span className={`text-[10px] px-2 py-1 rounded-lg bg-gradient-to-r ${gradient}`}>
                                {player.role}
                              </span>
                              {player.playedLastMatch && (
                                <span className="text-[10px] px-2 py-1 rounded-lg bg-blue-500/20 text-blue-300">
                                  Played
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-[#fcbf49]" />
                            <span className="text-xs">{player.points} pts</span>
                          </div>
                          <div className="text-xs text-gray-400">
                            Sel {player.selectedBy.toFixed(1)}%
                          </div>
                        </div>
                      </div>

                      {/* Selection Buttons */}
                      <div className="flex flex-col gap-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleCaptainSelect(player)}
                          disabled={isViceCaptain}
                          className={`px-3 py-2 rounded-xl text-xs transition-all flex items-center gap-1 ${
                            isCaptain
                              ? 'bg-gradient-to-r from-[#fcbf49] to-[#f77f00] text-white'
                              : isViceCaptain
                              ? 'bg-white/5 text-gray-500 cursor-not-allowed'
                              : 'bg-white/10 hover:bg-white/20 border border-white/20'
                          }`}
                        >
                          {isCaptain && <Check className="w-3 h-3" />}
                          <span>C</span>
                        </motion.button>
                        
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleViceCaptainSelect(player)}
                          disabled={isCaptain}
                          className={`px-3 py-2 rounded-xl text-xs transition-all flex items-center gap-1 ${
                            isViceCaptain
                              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                              : isCaptain
                              ? 'bg-white/5 text-gray-500 cursor-not-allowed'
                              : 'bg-white/10 hover:bg-white/20 border border-white/20'
                          }`}
                        >
                          {isViceCaptain && <Check className="w-3 h-3" />}
                          <span>VC</span>
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* Floating Continue Button */}
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed bottom-0 left-0 right-0 z-50 p-4 backdrop-blur-xl bg-gradient-to-t from-[#1a1a2e] to-transparent"
      >
        <motion.button
          whileHover={{ scale: captain && viceCaptain ? 1.02 : 1 }}
          whileTap={{ scale: captain && viceCaptain ? 0.98 : 1 }}
          onClick={handleContinue}
          disabled={!captain || !viceCaptain}
          className={`w-full py-4 rounded-2xl transition-all flex items-center justify-center gap-2 ${
            captain && viceCaptain
              ? 'bg-gradient-to-r from-[#009C1A] to-[#007A15] shadow-lg shadow-[#009C1A]/30 hover:shadow-xl'
              : 'bg-white/5 text-gray-500 cursor-not-allowed'
          }`}
        >
          <span>Continue to Preview</span>
          {captain && viceCaptain && <Check className="w-5 h-5" />}
        </motion.button>

        {/* Helper Text */}
        {(!captain || !viceCaptain) && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-xs text-gray-400 mt-3"
          >
            {!captain && !viceCaptain 
              ? 'Select Captain and Vice-Captain to continue'
              : !captain 
              ? 'Select a Captain to continue'
              : 'Select a Vice-Captain to continue'}
          </motion.p>
        )}
      </motion.div>

      {/* Exit Confirmation Dialog */}
      <AlertDialog open={showExitConfirm} onOpenChange={setShowExitConfirm}>
        <AlertDialogContent className="bg-gradient-to-br from-[#1a1a2e] via-[#1a1a2e] to-[#0f0f1e] border-2 border-[#e63946]/30 shadow-2xl shadow-[#e63946]/20 max-w-md overflow-hidden">
          {/* Animated Background Effects */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.15, 0.1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-20 -right-20 w-40 h-40 bg-[#e63946] rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.08, 0.12, 0.08],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
              className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#fcbf49] rounded-full blur-3xl"
            />
          </div>

          {/* Content */}
          <div className="relative z-10">
            <AlertDialogHeader className="space-y-4">
              {/* Animated Warning Icon */}
              <motion.div 
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ 
                  type: "spring",
                  stiffness: 200,
                  damping: 15
                }}
                className="flex justify-center"
              >
                <div className="relative">
                  {/* Pulsing rings */}
                  <motion.div
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeOut"
                    }}
                    className="absolute inset-0 rounded-full bg-[#e63946] blur-md"
                  />
                  <motion.div
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.3, 0, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeOut",
                      delay: 0.3
                    }}
                    className="absolute inset-0 rounded-full bg-[#fcbf49] blur-md"
                  />
                  
                  {/* Icon Container */}
                  <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-[#e63946] to-[#c52a36] flex items-center justify-center shadow-lg shadow-[#e63946]/50">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white/20 to-transparent backdrop-blur-sm flex items-center justify-center">
                      <motion.div
                        animate={{
                          rotate: [0, -10, 10, -10, 0],
                        }}
                        transition={{
                          duration: 0.5,
                          repeat: Infinity,
                          repeatDelay: 2
                        }}
                      >
                        <AlertTriangle className="w-10 h-10 text-white drop-shadow-lg" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Title with gradient */}
              <AlertDialogTitle className="text-center text-2xl bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent pt-2">
                Discard Selection?
              </AlertDialogTitle>

              {/* Description */}
              <AlertDialogDescription className="text-center text-white/80 px-2">
                Are you sure you want to exit? Your leadership selection will be lost.
              </AlertDialogDescription>
            </AlertDialogHeader>

            {/* Selection Status - Outside of AlertDialogDescription */}
            <motion.div
              initial={{ scale: 0, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="space-y-2 mx-6"
            >
              {captain && (
                <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-[#fcbf49]/20 to-[#f77f00]/20 backdrop-blur-sm border border-[#fcbf49]/30">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#fcbf49] to-[#f77f00] flex items-center justify-center shadow-lg shadow-[#fcbf49]/30">
                    <Crown className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left flex-1">
                    <div className="text-sm text-[#fcbf49]">Captain</div>
                    <div className="text-xs text-white/80">{captain.name}</div>
                  </div>
                </div>
              )}
              {viceCaptain && (
                <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-500/30">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                    <Star className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left flex-1">
                    <div className="text-sm text-purple-300">Vice Captain</div>
                    <div className="text-xs text-white/80">{viceCaptain.name}</div>
                  </div>
                </div>
              )}
            </motion.div>

            <AlertDialogFooter className="gap-3 mt-6">
              {/* Cancel Button */}
              <AlertDialogCancel className="flex-1 bg-white/10 text-white border-white/20 hover:bg-white/20 hover:border-white/30 transition-all h-12 rounded-xl backdrop-blur-sm group">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center gap-2"
                >
                  <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                  <span>Cancel</span>
                </motion.div>
              </AlertDialogCancel>

              {/* Discard Button */}
              <AlertDialogAction 
                onClick={handleConfirmExit}
                className="flex-1 bg-gradient-to-r from-[#e63946] to-[#c52a36] text-white hover:from-[#c52a36] hover:to-[#a01f2a] h-12 rounded-xl shadow-lg shadow-[#e63946]/30 hover:shadow-xl hover:shadow-[#e63946]/50 transition-all relative overflow-hidden group"
              >
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center gap-2 relative z-10"
                >
                  <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>Discard</span>
                </motion.div>
                {/* Shine effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.5 }}
                />
              </AlertDialogAction>
            </AlertDialogFooter>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}