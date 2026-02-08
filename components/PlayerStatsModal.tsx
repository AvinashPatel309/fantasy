import { X, TrendingUp, TrendingDown, Calendar, MapPin, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, AnimatePresence } from 'framer-motion';

interface MatchPerformance {
  matchId: string;
  opponent: string;
  date: string;
  venue: string;
  points: number;
  // Batting stats
  runs?: number;
  balls?: number;
  strikeRate?: number;
  fours?: number;
  sixes?: number;
  // Bowling stats
  wickets?: number;
  overs?: number;
  maidens?: number;
  economy?: number;
  runsConceded?: number;
  // Fielding stats
  catches?: number;
  runOuts?: number;
  stumpings?: number;
  isHome: boolean;
}

interface Player {
  id: number;
  name: string;
  team: string;
  role: 'WK' | 'BAT' | 'AR' | 'BOWL';
  image: string;
  credits: number;
  points: number;
  selectedBy: number;
  playedLastMatch: boolean;
  isAnnounced?: boolean;
  playerType?: string;
}

interface PlayerStatsModalProps {
  player: Player | null;
  isOpen: boolean;
  onClose: () => void;
}

// Generate mock match history for a player
const generateMatchHistory = (player: Player | null): MatchPerformance[] => {
  if (!player) return [];

  const opponents = ['AUS', 'IND', 'PAK', 'NZ', 'SA', 'WI', 'SL', 'AFG'];
  const venues = ['MCG', 'SCG', 'Lords', 'Eden Gardens', 'Wankhede', 'Oval', 'Headingley', 'Centurion'];

  return Array.from({ length: 10 }, (_, i) => {
    const basePoints = player.role === 'BAT' ? 45 : player.role === 'BOWL' ? 50 : player.role === 'AR' ? 55 : 30;
    const variance = Math.random() * 60 - 20; // -20 to +40
    const points = Math.max(0, Math.floor(basePoints + variance));

    // Batting stats
    let runs, balls, strikeRate, fours, sixes;
    if (player.role === 'BAT' || player.role === 'AR' || player.role === 'WK') {
      runs = Math.floor(Math.random() * 100);
      balls = Math.max(runs, Math.floor(runs + Math.random() * 30));
      strikeRate = balls > 0 ? parseFloat(((runs / balls) * 100).toFixed(2)) : 0;
      fours = Math.floor(runs / 15 + Math.random() * 4);
      sixes = Math.floor(runs / 25 + Math.random() * 3);
    }

    // Bowling stats
    let wickets, overs, maidens, economy, runsConceded;
    if (player.role === 'BOWL' || player.role === 'AR') {
      wickets = Math.floor(Math.random() * 5);
      overs = parseFloat((Math.random() * 10).toFixed(1));
      maidens = Math.floor(Math.random() * 2);
      runsConceded = Math.floor(overs * (3 + Math.random() * 7));
      economy = overs > 0 ? parseFloat((runsConceded / overs).toFixed(2)) : 0;
    }

    // Fielding stats
    const catches = Math.floor(Math.random() * 3);
    const runOuts = Math.random() > 0.85 ? 1 : 0;
    const stumpings = (player.role === 'WK' && Math.random() > 0.7) ? 1 : 0;

    return {
      matchId: `M${10 - i}`,
      opponent: opponents[Math.floor(Math.random() * opponents.length)],
      date: new Date(Date.now() - (i + 1) * 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      }),
      venue: venues[Math.floor(Math.random() * venues.length)],
      points,
      runs,
      balls,
      strikeRate,
      fours,
      sixes,
      wickets,
      overs,
      maidens,
      economy,
      runsConceded,
      catches,
      runOuts,
      stumpings,
      isHome: Math.random() > 0.5,
    };
  });
};

export function PlayerStatsModal({ player, isOpen, onClose }: PlayerStatsModalProps) {
  if (!player) return null;

  const matches = generateMatchHistory(player);
  const avgPoints = matches.reduce((sum, m) => sum + m.points, 0) / matches.length;
  const maxPoints = Math.max(...matches.map(m => m.points));
  const recentForm = matches.slice(0, 5).reduce((sum, m) => sum + m.points, 0) / 5;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-md mx-auto bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] rounded-3xl border border-white/10 z-50 max-h-[85vh] overflow-hidden"
          >
            {/* Header */}
            <div className="relative bg-gradient-to-r from-[#e63946]/20 to-[#f77f00]/20 p-4 border-b border-white/10">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-white/20">
                  <ImageWithFallback
                    src={player.image}
                    alt={player.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h2 className="text-lg mb-1">{player.name}</h2>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 rounded-lg bg-white/10">
                      {player.role}
                    </span>
                    <span className="text-xs text-gray-400">{player.team}</span>
                    <span className="text-xs text-[#fcbf49]">{player.credits} Cr</span>
                  </div>
                </div>
              </div>

              {/* Stats Summary */}
              <div className="grid grid-cols-3 gap-2 mt-3">
                <div className="text-center p-2 rounded-lg bg-white/5">
                  <div className="text-xs text-gray-400 mb-0.5">Avg</div>
                  <div className="text-sm">{avgPoints.toFixed(1)}</div>
                </div>
                <div className="text-center p-2 rounded-lg bg-white/5">
                  <div className="text-xs text-gray-400 mb-0.5">Best</div>
                  <div className="text-sm text-[#06d6a0]">{maxPoints}</div>
                </div>
                <div className="text-center p-2 rounded-lg bg-white/5">
                  <div className="text-xs text-gray-400 mb-0.5">Form</div>
                  <div className={`text-sm flex items-center justify-center gap-1 ${recentForm > avgPoints ? 'text-[#06d6a0]' : 'text-[#e63946]'
                    }`}>
                    {recentForm.toFixed(1)}
                    {recentForm > avgPoints ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Match History */}
            <div className="p-4 overflow-y-auto max-h-[calc(85vh-280px)] scrollbar-hide">
              <h3 className="text-xs uppercase tracking-wider text-gray-400 mb-3">Last 10 Matches</h3>

              <div className="space-y-2">
                {matches.map((match, index) => (
                  <motion.div
                    key={match.matchId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm p-3 border border-white/5 hover:border-white/10 transition-all group"
                  >
                    {/* Points badge */}
                    <div className={`absolute top-2 right-2 px-2 py-1 rounded-lg text-sm ${match.points >= 50
                        ? 'bg-[#06d6a0]/20 text-[#06d6a0] border border-[#06d6a0]/30'
                        : match.points >= 30
                          ? 'bg-[#fcbf49]/20 text-[#fcbf49] border border-[#fcbf49]/30'
                          : 'bg-white/10 text-gray-400 border border-white/10'
                      }`}>
                      {match.points} pts
                    </div>

                    <div className="pr-16">
                      {/* Match info */}
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center gap-1.5">
                          <Users className="w-3 h-3 text-gray-400" />
                          <span className="text-sm">vs {match.opponent}</span>
                        </div>
                        <div className="w-1 h-1 rounded-full bg-white/20"></div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-gray-400" />
                          <span className="text-sm text-gray-400">{match.date}</span>
                        </div>
                      </div>

                      {/* Venue */}
                      <div className="flex items-center gap-1.5 mb-3">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-400">{match.venue}</span>
                        {match.isHome && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400">
                            HOME
                          </span>
                        )}
                      </div>

                      {/* Batting Stats */}
                      {match.runs !== undefined && (
                        <div className="mb-2 p-2 rounded-lg bg-gradient-to-r from-[#fcbf49]/10 to-transparent border-l-2 border-[#fcbf49]">
                          <div className="text-[10px] uppercase tracking-wider text-[#fcbf49] mb-1">Batting</div>
                          <div className="grid grid-cols-3 gap-2">
                            <div className="text-xs">
                              <span className="text-gray-400">Runs: </span>
                              <span className="text-white">{match.runs}</span>
                              {match.balls !== undefined && (
                                <span className="text-gray-500"> ({match.balls})</span>
                              )}
                            </div>
                            {match.strikeRate !== undefined && match.strikeRate > 0 && (
                              <div className="text-xs">
                                <span className="text-gray-400">SR: </span>
                                <span className={`${match.strikeRate >= 150 ? 'text-[#06d6a0]' :
                                    match.strikeRate >= 100 ? 'text-white' : 'text-gray-400'
                                  }`}>{match.strikeRate}</span>
                              </div>
                            )}
                            <div className="text-xs">
                              <span className="text-gray-400">4s/6s: </span>
                              <span className="text-white">{match.fours}/{match.sixes}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Bowling Stats */}
                      {match.wickets !== undefined && (
                        <div className="mb-2 p-2 rounded-lg bg-gradient-to-r from-[#e63946]/10 to-transparent border-l-2 border-[#e63946]">
                          <div className="text-[10px] uppercase tracking-wider text-[#e63946] mb-1">Bowling</div>
                          <div className="grid grid-cols-3 gap-2">
                            <div className="text-xs">
                              <span className="text-gray-400">Wkts: </span>
                              <span className={`${match.wickets >= 3 ? 'text-[#06d6a0]' : 'text-white'}`}>
                                {match.wickets}
                              </span>
                            </div>
                            {match.overs !== undefined && (
                              <div className="text-xs">
                                <span className="text-gray-400">Overs: </span>
                                <span className="text-white">{match.overs}</span>
                              </div>
                            )}
                            {match.economy !== undefined && match.economy > 0 && (
                              <div className="text-xs">
                                <span className="text-gray-400">Eco: </span>
                                <span className={`${match.economy <= 6 ? 'text-[#06d6a0]' :
                                    match.economy <= 8 ? 'text-white' : 'text-[#e63946]'
                                  }`}>{match.economy}</span>
                              </div>
                            )}
                          </div>
                          {match.runsConceded !== undefined && (
                            <div className="text-xs mt-1">
                              <span className="text-gray-400">Runs: </span>
                              <span className="text-white">{match.runsConceded}</span>
                              {match.maidens !== undefined && match.maidens > 0 && (
                                <>
                                  <span className="text-gray-500"> • </span>
                                  <span className="text-gray-400">Maidens: </span>
                                  <span className="text-[#06d6a0]">{match.maidens}</span>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Fielding Stats */}
                      {/* Fielding Stats */}
                      {((match.catches ?? 0) > 0 || (match.runOuts ?? 0) > 0 || (match.stumpings ?? 0) > 0) && (
                        <div className="mb-1 p-2 rounded-lg bg-gradient-to-r from-[#06d6a0]/10 to-transparent border-l-2 border-[#06d6a0]">
                          <div className="text-[10px] uppercase tracking-wider text-[#06d6a0] mb-1">Fielding</div>
                          <div className="flex items-center gap-3 flex-wrap">
                            {(match.catches ?? 0) > 0 && (
                              <div className="text-xs">
                                <span className="text-gray-400">Catches: </span>
                                <span className="text-white">{match.catches}</span>
                              </div>
                            )}
                            {(match.runOuts ?? 0) > 0 && (
                              <div className="text-xs">
                                <span className="text-gray-400">Run Outs: </span>
                                <span className="text-white">{match.runOuts}</span>
                              </div>
                            )}
                            {(match.stumpings ?? 0) > 0 && (
                              <div className="text-xs">
                                <span className="text-gray-400">Stumpings: </span>
                                <span className="text-white">{match.stumpings}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Progress bar */}
                    <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((match.points / 100) * 100, 100)}%` }}
                        transition={{ delay: index * 0.05 + 0.2, duration: 0.5 }}
                        className={`h-full rounded-full ${match.points >= 50
                            ? 'bg-gradient-to-r from-[#06d6a0] to-[#06d6a0]/60'
                            : match.points >= 30
                              ? 'bg-gradient-to-r from-[#fcbf49] to-[#f77f00]'
                              : 'bg-gradient-to-r from-gray-500 to-gray-600'
                          }`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Footer note */}
            <div className="p-3 bg-white/5 border-t border-white/10">
              <p className="text-[10px] text-center text-gray-400">
                * Points based on last 10 matches in all formats
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}