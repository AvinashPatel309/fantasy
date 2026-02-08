import { Clock, Trophy, Gift, Zap, Users, ChevronRight, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

export interface Match {
  id: number;
  tournament: string;
  team1: { name: string; fullName: string; flag: string };
  team2: { name: string; fullName: string; flag: string };
  timeRemaining: string;
  startTime: string;
  prizePool: string;
  hasGiveaway: boolean;
  status?: 'upcoming' | 'live';
  lineupsAnnounced?: boolean;
}

interface MatchCardProps {
  match: Match;
  onSelect: (match: Match) => void;
  isLive?: boolean;
}

export function MatchCard({ match, onSelect, isLive: isLiveProp }: MatchCardProps) {
  const isLive = isLiveProp || match.status === 'live';

  return (
    <motion.div
      onClick={() => onSelect(match)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.01,
        y: -2,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
      className="relative cursor-pointer group"
    >
      {/* Very Subtle Glow Effect on Hover */}
      <div className={`absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-10 blur-sm transition-all duration-500 ${isLive
          ? 'bg-gradient-to-r from-red-500/50 to-orange-500/50'
          : 'bg-gradient-to-r from-[#e63946]/40 to-[#f77f00]/40'
        }`}></div>

      <motion.div
        className="relative bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 group-hover:border-white/15 transition-colors duration-300"
        initial={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
        whileHover={{ borderColor: 'rgba(255, 255, 255, 0.15)' }}
      >
        {/* Compact Header */}
        <motion.div
          className="px-4 py-2 bg-white/5 border-b border-white/10"
          initial={{ opacity: 0.8 }}
          whileHover={{ opacity: 1 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Trophy className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              </motion.div>
              <span className="text-xs text-gray-400 truncate">{match.tournament}</span>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              {isLive && (
                <motion.div
                  className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full shadow-lg shadow-red-500/20"
                  animate={{
                    scale: [1, 1.05, 1],
                    boxShadow: [
                      '0 0 10px rgba(239, 68, 68, 0.2)',
                      '0 0 20px rgba(239, 68, 68, 0.4)',
                      '0 0 10px rgba(239, 68, 68, 0.2)'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="relative">
                    <motion.div
                      className="w-1.5 h-1.5 bg-white rounded-full"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                    <div className="absolute inset-0 w-1.5 h-1.5 bg-white rounded-full animate-ping"></div>
                  </div>
                  <span className="text-xs text-white">LIVE</span>
                </motion.div>
              )}
              {match.lineupsAnnounced && !isLive && (
                <motion.div
                  className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full border border-green-500/40"
                  whileHover={{ scale: 1.05 }}
                  animate={{
                    borderColor: ['rgba(34, 197, 94, 0.4)', 'rgba(34, 197, 94, 0.8)', 'rgba(34, 197, 94, 0.4)']
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="relative">
                    <motion.div
                      className="w-1.5 h-1.5 bg-green-400 rounded-full"
                      animate={{
                        opacity: [1, 0.3, 1],
                        boxShadow: ['0 0 0px rgba(34, 197, 94, 0.5)', '0 0 8px rgba(34, 197, 94, 0.8)', '0 0 0px rgba(34, 197, 94, 0.5)']
                      }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  </div>
                  <span className="text-xs text-green-400">Lineups</span>
                </motion.div>
              )}
              {match.hasGiveaway && !isLive && (
                <motion.div
                  className="flex items-center gap-1 px-2 py-1 bg-white/10 rounded-full border border-white/20"
                  whileHover={{ scale: 1.05 }}
                  animate={{
                    y: [0, -2, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                >
                  <Gift className="w-3 h-3 text-[#fcbf49]" />
                  <span className="text-xs text-gray-300">Bonus</span>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Teams Section - Compact with Animation */}
        <div className="px-4 py-3 relative overflow-hidden">
          {/* Subtle background animation */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
          />

          <div className="relative flex items-center justify-between gap-3">
            {/* Team 1 */}
            <motion.div
              className="flex items-center gap-2 flex-1"
              whileHover={{ x: 3 }}
              transition={{ duration: 0.2 }}
            >
              <div className="relative flex-shrink-0">
                <motion.div
                  className="w-12 h-12 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-xl flex items-center justify-center border border-white/10 group-hover:border-[#e63946]/40 transition-colors"
                  whileHover={{
                    scale: 1.1,
                    rotate: [0, -5, 5, 0],
                    transition: { duration: 0.3 }
                  }}
                >
                  <span className="text-white text-xs">{match.team1.name}</span>
                </motion.div>
                {isLive && (
                  <motion.div
                    className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center"
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 180, 360]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Flame className="w-2.5 h-2.5 text-white" />
                  </motion.div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-white mb-0">{match.team1.name}</p>
              </div>
            </motion.div>

            {/* VS Badge - Compact with Rotation */}
            <motion.div
              className="relative flex-shrink-0"
              whileHover={{
                scale: 1.1,
                rotate: 360,
                transition: { duration: 0.5 }
              }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#e63946] to-[#f77f00] rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-[#e63946]/30 transition-all">
                <span className="text-xs text-white">VS</span>
              </div>
            </motion.div>

            {/* Team 2 */}
            <motion.div
              className="flex items-center gap-2 flex-1 flex-row-reverse"
              whileHover={{ x: -3 }}
              transition={{ duration: 0.2 }}
            >
              <div className="relative flex-shrink-0">
                <motion.div
                  className="w-12 h-12 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-xl flex items-center justify-center border border-white/10 group-hover:border-[#e63946]/40 transition-colors"
                  whileHover={{
                    scale: 1.1,
                    rotate: [0, 5, -5, 0],
                    transition: { duration: 0.3 }
                  }}
                >
                  <span className="text-white text-xs">{match.team2.name}</span>
                </motion.div>
                {isLive && (
                  <motion.div
                    className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center"
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 180, 360]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Flame className="w-2.5 h-2.5 text-white" />
                  </motion.div>
                )}
              </div>
              <div className="text-right min-w-0 flex-1">
                <p className="text-sm text-white mb-0">{match.team2.name}</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Compact Info Bar */}
        <div className="px-4 py-2 bg-white/5 border-t border-white/10">
          <div className="flex items-center justify-between gap-3">
            {/* Time */}
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="w-7 h-7 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-lg flex items-center justify-center"
                animate={{
                  rotate: [0, 360]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Clock className="w-3.5 h-3.5 text-orange-400" />
              </motion.div>
              <div>
                <p className="text-xs text-gray-400 mb-0 leading-none">
                  {isLive ? 'Live' : 'Starts'}
                </p>
                <p className={`text-xs mb-0 leading-tight ${isLive ? 'text-red-400' : 'text-white'}`}>
                  {isLive ? match.startTime : match.timeRemaining}
                </p>
              </div>
            </motion.div>

            {/* Prize Pool */}
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="w-7 h-7 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-lg flex items-center justify-center"
                animate={{
                  y: [0, -2, 0]
                }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              >
                <Trophy className="w-3.5 h-3.5 text-green-400" />
              </motion.div>
              <div>
                <p className="text-xs text-gray-400 mb-0 leading-none">Prize</p>
                <p className="text-xs text-green-400 mb-0 leading-tight">{match.prizePool}</p>
              </div>
            </motion.div>

            {/* CTA Button - Only show for upcoming matches */}
            {!isLive && (
              <motion.div
                className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-[#e63946] to-[#f77f00] rounded-lg shadow-lg"
                whileHover={{
                  x: 2,
                  boxShadow: '0 8px 20px -5px rgba(230, 57, 70, 0.2)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Users className="w-3.5 h-3.5 text-white" />
                <span className="text-xs text-white">Join</span>
                <motion.div
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ChevronRight className="w-3.5 h-3.5 text-white" />
                </motion.div>
              </motion.div>
            )}

            {/* Predict Now Button - Only show for live matches */}
            {isLive && (
              <motion.div
                className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg shadow-lg shadow-green-500/30"
                whileHover={{
                  scale: 1.03,
                  boxShadow: '0 8px 20px -5px rgba(34, 197, 94, 0.3)'
                }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    '0 0 10px rgba(34, 197, 94, 0.2)',
                    '0 0 15px rgba(34, 197, 94, 0.3)',
                    '0 0 10px rgba(34, 197, 94, 0.2)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Zap className="w-3.5 h-3.5 text-white" />
                <span className="text-xs text-white">Predict Now</span>
                <motion.div
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ChevronRight className="w-3.5 h-3.5 text-white" />
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}