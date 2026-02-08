import { Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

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
  isAnnounced?: boolean;
}

interface LineupTabProps {
  players: Player[];
  match: { team1: string; team2: string };
  selectedPlayers: Player[];
  isPlayerSelected: (id: number) => boolean;
  togglePlayer: (player: Player) => void;
}

export function LineupTab({
  players,
  match,
  selectedPlayers,
  isPlayerSelected,
  togglePlayer,
}: LineupTabProps) {
  const formatPlayerName = (name: string) => {
    const parts = name.split(' ');
    if (parts.length === 1) return name;
    const firstName = parts[0];
    const initials = parts.slice(1).map(n => n[0]).join('');
    return `${firstName} ${initials}`;
  };

  const renderPlayerRow = (player: Player, index: number, showRowNumber: boolean = true) => {
    const selected = isPlayerSelected(player.id);
    const shortName = formatPlayerName(player.name);

    return (
      <div
        key={player.id}
        onClick={() => togglePlayer(player)}
        className={`px-2 py-2 flex items-center border-b border-gray-800 cursor-pointer transition-colors ${
          selected ? 'bg-green-900/20' : 'hover:bg-gray-800/30'
        } ${!player.isAnnounced ? 'opacity-40' : ''}`}
      >
        {/* Row Number */}
        <div className="w-6 flex items-center justify-center">
          {showRowNumber && <span className="text-xs text-gray-500">{index + 5}</span>}
        </div>

        {/* Player Info */}
        <div className="flex-1 flex items-center gap-2 min-w-0">
          <ImageWithFallback
            src={player.imageUrl}
            alt={player.name}
            className="w-8 h-8 rounded-full object-cover flex-shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <p className="text-xs text-white truncate max-w-[70px]">{shortName}</p>
              {!player.isAnnounced && (
                <svg className="w-3 h-3 text-gray-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                  <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                </svg>
              )}
            </div>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="px-1 py-0.5 bg-gray-700 text-white text-[8px] rounded">
                {player.role}
              </span>
              <span className="text-[9px] text-gray-400">{player.selectedBy.toFixed(2)}%</span>
            </div>
          </div>
        </div>

        {/* % Selected By */}
        <div className="w-14 text-center">
          <p className="text-[10px] text-gray-400">{player.selectedBy.toFixed(2)}%</p>
        </div>

        {/* Points */}
        <div className="w-12 text-center">
          <p className="text-xs text-white">{player.points}</p>
        </div>

        {/* Add/Remove Button */}
        <div className="w-8 flex items-center justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              togglePlayer(player);
            }}
            className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
              selected
                ? 'bg-green-600 text-white'
                : 'border border-green-600 text-green-600'
            }`}
          >
            {selected ? (
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            ) : (
              <Plus className="w-3 h-3" />
            )}
          </button>
        </div>
      </div>
    );
  };

  const team1Players = players.filter((p) => p.team === match.team1.toUpperCase());
  const team2Players = players.filter((p) => p.team === match.team2.toUpperCase());

  return (
    <main className="flex-1 overflow-y-auto pb-24 bg-[#0f1419]">
      {/* Two-Column Layout */}
      <div className="grid grid-cols-2 divide-x divide-gray-700">
        {/* Left Column - Team 1 */}
        <div className="bg-[#0f1419]">
          {/* Team 1 Header */}
          <div className="sticky top-0 z-20 bg-[#0f1419] px-3 py-2.5 flex items-center justify-between border-b border-gray-700">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-xs">
                🇦🇺
              </div>
              <span className="text-sm text-white">{match.team1.toUpperCase()}</span>
            </div>
            <button className="text-xs text-gray-400 flex items-center gap-1 bg-[#1a1f26] px-2 py-1 rounded">
              Points
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {/* Column Headers - Team 1 */}
          <div className="sticky top-[45px] z-10 bg-[#0f1419] px-2 py-2 flex items-center text-[10px] text-gray-400 border-b border-gray-700">
            <div className="w-6"></div>
            <div className="flex-1"></div>
            <div className="w-14 text-center">% Sel by</div>
            <div className="w-12 text-center">Points</div>
            <div className="w-8"></div>
          </div>

          {/* Blue Badge - Played Last Match */}
          <div className="sticky top-[73px] z-10 bg-[#1e5a8e] px-2 py-1 text-center">
            <span className="text-[10px] text-white">Played Last Match</span>
          </div>

          {/* Team 1 Players - Main */}
          <div>
            {team1Players.slice(0, 7).map((player, index) => renderPlayerRow(player, index, true))}
          </div>

          {/* Others Section - Team 1 */}
          {team1Players.length > 7 && (
            <>
              <div className="bg-[#1a1f26] px-2 py-1.5 border-y border-gray-700">
                <p className="text-xs text-white text-center">Others</p>
              </div>
              <div>
                {team1Players.slice(7).map((player, index) => renderPlayerRow(player, index, false))}
              </div>
            </>
          )}
        </div>

        {/* Right Column - Team 2 */}
        <div className="bg-[#0f1419]">
          {/* Team 2 Header */}
          <div className="sticky top-0 z-20 bg-[#0f1419] px-3 py-2.5 flex items-center justify-between border-b border-gray-700">
            <div className="flex items-center gap-2">
              <span className="text-sm text-white">{match.team2.toUpperCase()}</span>
              <div className="w-5 h-5 rounded-full bg-green-600 flex items-center justify-center text-xs">
                🇵🇰
              </div>
            </div>
            <button className="text-xs text-gray-400 flex items-center gap-1 bg-[#1a1f26] px-2 py-1 rounded">
              Points
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {/* Column Headers - Team 2 */}
          <div className="sticky top-[45px] z-10 bg-[#0f1419] px-2 py-2 flex items-center text-[10px] text-gray-400 border-b border-gray-700">
            <div className="w-6"></div>
            <div className="flex-1"></div>
            <div className="w-14 text-center">% Sel by</div>
            <div className="w-12 text-center">Points</div>
            <div className="w-8"></div>
          </div>

          {/* Blue Badge - Played Last Match */}
          <div className="sticky top-[73px] z-10 bg-[#1e5a8e] px-2 py-1 text-center">
            <span className="text-[10px] text-white">Played Last Match</span>
          </div>

          {/* Team 2 Players - Main */}
          <div>
            {team2Players.slice(0, 7).map((player, index) => renderPlayerRow(player, index, true))}
          </div>

          {/* Others Section - Team 2 */}
          {team2Players.length > 7 && (
            <>
              <div className="bg-[#1a1f26] px-2 py-1.5 border-y border-gray-700">
                <p className="text-xs text-white text-center">Others</p>
              </div>
              <div>
                {team2Players.slice(7).map((player, index) => renderPlayerRow(player, index, false))}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
