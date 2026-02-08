import { X, Edit2, Share2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from './AppContext';
import { toast } from 'sonner';
import { Screen } from "../App";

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

interface TeamPreviewScreenProps {
  onBack: () => void;
  onNavigate: (screen: Screen, data?: any) => void;
  data?: any;
  onEditTeam: () => void;
  onTeamSaved?: () => void;
  selectedPlayers: Player[];
  captain: Player;
  viceCaptain: Player;
  teamName: string;
  match: {
    team1: string;
    team2: string;
    timeRemaining: string;
  };
  matchId?: number;
}

export function TeamPreviewScreen({
  onBack,
  onEditTeam,
  onTeamSaved,
  selectedPlayers,
  captain,
  viceCaptain,
  teamName,
  match,
  matchId = 1,
}: TeamPreviewScreenProps) {
  const { addTeam } = useApp();

  const handleSaveTeam = () => {
    addTeam({
      name: teamName,
      matchId,
      captain,
      viceCaptain,
      players: selectedPlayers,
    });
    toast.success('Team saved successfully!');
    onTeamSaved?.();
  };

  // Group players by role
  const wicketKeepers = selectedPlayers.filter((p) => p.role === 'WK');
  const batsmen = selectedPlayers.filter((p) => p.role === 'BAT');
  const allRounders = selectedPlayers.filter((p) => p.role === 'AR');
  const bowlers = selectedPlayers.filter((p) => p.role === 'BOWL');

  const totalCredits = selectedPlayers.reduce((sum, p) => sum + p.credits, 0);
  const creditsLeft = 100 - totalCredits;

  const PlayerCard = ({
    player,
    showBadge,
  }: {
    player: Player;
    showBadge?: 'C' | 'VC' | 'WK';
  }) => (
    <div className="flex flex-col items-center">
      <div className="relative mb-1">
        <ImageWithFallback
          src={player.imageUrl}
          alt={player.name}
          className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-lg"
        />
        {showBadge && (
          <div
            className={`absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs shadow-md ${
              showBadge === 'C'
                ? 'bg-red-600 text-white'
                : showBadge === 'VC'
                ? 'bg-green-600 text-white'
                : 'bg-red-600 text-white'
            }`}
          >
            {showBadge}
          </div>
        )}
      </div>
      <div className="bg-gray-900 text-white px-2 py-1 rounded text-xs text-center min-w-[80px]">
        <p className="truncate">{player.name}</p>
      </div>
      <p className="text-xs text-white mt-1">{player.credits} Cr</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-600 to-green-700 text-white flex flex-col relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 text-6xl text-white/20">VISION11</div>
        <div className="absolute bottom-1/4 right-1/4 text-6xl text-white/20">VISION11</div>
      </div>

      {/* Header */}
      <header className="bg-gray-900/90 backdrop-blur-sm px-4 py-3 relative z-10">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <h1 className="text-lg flex-1 text-center">{teamName}</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveTeam}
              className="flex items-center gap-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
            >
              <span className="text-sm">Save Team</span>
            </button>
            <button
              onClick={onEditTeam}
              className="w-10 h-10 flex items-center justify-center hover:bg-gray-800 rounded-lg transition-colors"
            >
              <Edit2 className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 flex items-center justify-center hover:bg-gray-800 rounded-lg transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Match Info Bar */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-400">{selectedPlayers.length}/11</span>
            <span className="text-gray-400">Players</span>
          </div>

          <div className="flex items-center gap-4 bg-gray-800 px-4 py-2 rounded-lg">
            <div className="flex items-center gap-2">
              <span className="text-lg">🏴󠁧󠁢󠁥󠁮󠁧󠁿</span>
              <span>{match.team1}</span>
            </div>
            <div className="text-xl">5 : 6</div>
            <div className="flex items-center gap-2">
              <span>{match.team2}</span>
              <span className="text-lg">🇧🇩</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-gray-400">Credits Left</span>
            <span className="text-green-400">{creditsLeft.toFixed(1)}</span>
          </div>
        </div>
      </header>

      {/* Cricket Field */}
      <main className="flex-1 relative z-10 px-4 py-8 flex flex-col justify-around">
        {/* Wicket Keeper Section */}
        <div className="flex justify-center items-center gap-4">
          <div className="text-center mb-4">
            <div className="bg-red-600/80 backdrop-blur-sm px-3 py-1 rounded-full inline-block mb-3">
              <p className="text-xs">WICKET-KEEPER</p>
            </div>
            <div className="flex justify-center gap-4">
              {wicketKeepers.map((player) => (
                <PlayerCard
                  key={player.id}
                  player={player}
                  showBadge={
                    player.id === captain.id ? 'C' : player.id === viceCaptain.id ? 'VC' : 'WK'
                  }
                />
              ))}
            </div>
          </div>
        </div>

        {/* Batters Section */}
        <div className="flex justify-center items-center gap-4">
          <div className="text-center mb-4">
            <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full inline-block mb-3">
              <p className="text-xs">BATTERS</p>
            </div>
            <div className="flex justify-center gap-4">
              {batsmen.map((player) => (
                <PlayerCard
                  key={player.id}
                  player={player}
                  showBadge={
                    player.id === captain.id ? 'C' : player.id === viceCaptain.id ? 'VC' : undefined
                  }
                />
              ))}
            </div>
          </div>
        </div>

        {/* All Rounders Section */}
        <div className="flex justify-center items-center gap-4">
          <div className="text-center mb-4">
            <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full inline-block mb-3">
              <p className="text-xs">ALL ROUNDERS</p>
            </div>
            <div className="flex justify-center gap-4">
              {allRounders.map((player) => (
                <PlayerCard
                  key={player.id}
                  player={player}
                  showBadge={
                    player.id === captain.id ? 'C' : player.id === viceCaptain.id ? 'VC' : undefined
                  }
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bowlers Section */}
        <div className="flex justify-center items-center gap-4">
          <div className="text-center">
            <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full inline-block mb-3">
              <p className="text-xs">BOWLERS</p>
            </div>
            <div className="flex justify-center gap-4">
              {bowlers.map((player) => (
                <PlayerCard
                  key={player.id}
                  player={player}
                  showBadge={
                    player.id === captain.id ? 'C' : player.id === viceCaptain.id ? 'VC' : undefined
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Legend */}
      <div className="relative z-10 px-4 pb-4 flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-xs">
            C
          </div>
          <span>Captain (2x)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-xs">
            VC
          </div>
          <span>Vice Captain (1.5x)</span>
        </div>
      </div>
    </div>
  );
}