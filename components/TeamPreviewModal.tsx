import { X, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TeamFieldPreview } from './TeamFieldPreview';

export interface Player {
  id: string | number;
  name: string;
  role: 'WK' | 'BAT' | 'AR' | 'BOWL';
  team: string;
  points: number;
  credits?: number; // ✅ made optional
  isCaptain?: boolean;
  isViceCaptain?: boolean;
  avatar?: string;
  image?: string;
}

// Sample player images for visual variety
const playerImages = [
  'https://images.unsplash.com/photo-1560800452-f2d475982b96?w=400&h=400&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&h=400&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop&crop=faces',
];

interface TeamPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  teamName: string;
  username: string;
  players: Player[];
  totalPoints: number;
  rank?: number;
}

export function TeamPreviewModal({
  isOpen,
  onClose,
  teamName,
  username,
  players,
  totalPoints,
  rank,
}: TeamPreviewModalProps) {
  if (!isOpen) return null;

  // Find captain and vice-captain
  const captain = players.find((p) => p.isCaptain);
  const viceCaptain = players.find((p) => p.isViceCaptain);

  // Ensure players have image and credits
  const playersWithImages = players.map((player, idx) => ({
    ...player,
    image: player.image || playerImages[idx % playerImages.length],
    credits: player.credits ?? 9,
  }));

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-auto bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] rounded-3xl border border-white/10 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 border-b border-white/10 backdrop-blur-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#e63946] to-[#f77f00] flex items-center justify-center shadow-lg">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white mb-0">{teamName}</h3>
                  <p className="text-sm text-gray-300 mb-0">{username}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-4">
              <div className="flex-1 px-3 py-2 bg-white/10 rounded-xl backdrop-blur-sm">
                <p className="text-xs text-gray-400 mb-0">Total Points</p>
                <p className="text-white mb-0">{totalPoints}</p>
              </div>
              {rank && (
                <div className="flex-1 px-3 py-2 bg-white/10 rounded-xl backdrop-blur-sm">
                  <p className="text-xs text-gray-400 mb-0">Rank</p>
                  <p className="text-white mb-0">#{rank}</p>
                </div>
              )}
              <div className="flex-1 px-3 py-2 bg-white/10 rounded-xl backdrop-blur-sm">
                <p className="text-xs text-gray-400 mb-0">Players</p>
                <p className="text-white mb-0">{players.length}</p>
              </div>
            </div>
          </div>

          {/* Team Field Preview */}
          <TeamFieldPreview
            players={playersWithImages}
            captain={captain}
            viceCaptain={viceCaptain}
            showCredits={false}
            showPoints={true}
            className="pb-4"
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}