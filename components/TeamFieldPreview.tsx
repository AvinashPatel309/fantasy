import { motion } from 'framer-motion';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Crown, Star } from 'lucide-react';
import type { Player } from './TeamPreviewModal';

interface TeamFieldPreviewProps {
  players: Player[];
  captain?: Player;
  viceCaptain?: Player;
  showCredits?: boolean;
  showPoints?: boolean;
  className?: string;
}

export function TeamFieldPreview({
  players,
  captain,
  viceCaptain,
  showCredits = true,
  showPoints = false,
  className = '',
}: TeamFieldPreviewProps) {
  // Group players by role
  const wicketKeepers = players.filter((p) => p.role === 'WK');
  const batsmen = players.filter((p) => p.role === 'BAT');
  const allRounders = players.filter((p) => p.role === 'AR');
  const bowlers = players.filter((p) => p.role === 'BOWL');

  // Get team name for the first player to determine team colors
  const firstTeamName = players[0]?.team || '';

  const PlayerCard = ({ player }: { player: Player }) => {
    const isCaptain = captain?.id === player.id;
    const isViceCaptain = viceCaptain?.id === player.id;
    const isFirstTeam = player.team === firstTeamName;

    return (
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="relative"
      >
        <div className="flex flex-col items-center gap-2">
          {/* Avatar */}
          <div className="relative w-20 h-20 rounded-full overflow-hidden shadow-xl">
            <ImageWithFallback
              src={player.image}
              alt={player.name}
              className="w-full h-full object-cover"
            />
            {/* Captain/Vice-Captain Badge */}
            {(isCaptain || isViceCaptain) && (
              <div
                className={`absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center shadow-lg ${isCaptain
                    ? 'bg-gradient-to-br from-yellow-400 to-yellow-600'
                    : 'bg-gradient-to-br from-gray-300 to-gray-500'
                  }`}
              >
                {isCaptain ? (
                  <Crown className="w-3.5 h-3.5 text-white" />
                ) : (
                  <Star className="w-3.5 h-3.5 text-white" />
                )}
              </div>
            )}
          </div>

          {/* Player name */}
          <div
            className={`px-3 py-1.5 rounded shadow-md ${isFirstTeam ? 'bg-white' : 'bg-gray-800'
              }`}
          >
            <p
              className={`text-xs text-center truncate mb-0 max-w-[80px] font-semibold ${isFirstTeam ? 'text-black' : 'text-white'
                }`}
            >
              {player.name.split(' ').pop()}
            </p>
          </div>

          {/* Credits / Points */}
          {showPoints && player.points !== undefined ? (
            <p className="text-white text-xs mb-0">{player.points} pts</p>
          ) : showCredits && player.credits !== undefined ? (
            <p className="text-white text-xs mb-0">{player.credits} Cr</p>
          ) : null}
        </div>
      </motion.div>
    );
  };

  const RoleSection = ({
    title,
    players,
    delay,
  }: {
    title: string;
    players: Player[];
    delay: number;
  }) => {
    if (players.length === 0) return null;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="space-y-4"
      >
        <div className="flex items-center justify-center">
          <h4 className="text-white text-sm uppercase tracking-wider mb-0 px-0 py-0">
            {title}
          </h4>
        </div>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          {players.map((player) => (
            <PlayerCard key={player.id} player={player} />
          ))}
        </div>
      </motion.div>
    );
  };

  return (
    <div className={`px-6 py-8 max-w-7xl mx-auto ${className}`}>
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse at center, #1a4d2e 0%, #0f2818 100%)',
          minHeight: '70vh',
        }}
      >
        {/* Field Design */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
          {/* Pitch */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-80 bg-amber-900/20 rounded-lg border border-amber-800/30"></div>
          {/* Boundary Circle */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] h-[95%] rounded-full border-2 border-white/10"></div>
          {/* Inner Circle */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border-2 border-white/10"></div>
          {/* 30-yard circle */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full border border-dashed border-white/5"></div>
        </div>

        {/* Players by role */}
        <div className="relative py-8">
          <div className="space-y-10 px-6">
            <RoleSection title="Wicket-Keepers" players={wicketKeepers} delay={0.1} />
            <RoleSection title="Batters" players={batsmen} delay={0.2} />
            <RoleSection title="All-Rounders" players={allRounders} delay={0.3} />
            <RoleSection title="Bowlers" players={bowlers} delay={0.4} />
          </div>
        </div>
      </div>
    </div>
  );
}