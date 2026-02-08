import { ArrowLeft, Edit2, Copy, Share2, Wallet } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SavedTeam {
  id: number;
  name: string;
  captain: {
    name: string;
    imageUrl: string;
  };
  viceCaptain: {
    name: string;
    imageUrl: string;
  };
  team1Count: number;
  team2Count: number;
  roleBreakdown: {
    wk: number;
    bat: number;
    ar: number;
    bowl: number;
  };
}

interface MyTeamsScreenProps {
  onBack: () => void;
  onCreateNewTeam: () => void;
  match: {
    team1: string;
    team2: string;
    timeRemaining: string;
  };
}

export function MyTeamsScreen({ onBack, onCreateNewTeam, match }: MyTeamsScreenProps) {
  // Mock saved teams
  const savedTeams: SavedTeam[] = [
    {
      id: 1,
      name: 'Cricmamafan (T1)',
      captain: {
        name: 'A Capsey',
        imageUrl:
          'https://images.unsplash.com/photo-1659081424412-a71e344a1144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNyaWNrZXQlMjBhdGhsZXRlfGVufDF8fHx8MTc1OTgyMzA3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      },
      viceCaptain: {
        name: 'E Lamb',
        imageUrl:
          'https://images.unsplash.com/photo-1757396392470-ecb7959cf8bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwcGxheWVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU5NzgwMjU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      },
      team1Count: 5,
      team2Count: 6,
      roleBreakdown: {
        wk: 1,
        bat: 4,
        ar: 4,
        bowl: 2,
      },
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-red-600 text-white px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-lg">
                {match.team1} vs {match.team2}
              </h1>
              <p className="text-sm text-white/80">{match.timeRemaining}</p>
            </div>
          </div>
          <button className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors">
            <Wallet className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pt-6 pb-24">
        {/* Saved Teams */}
        <div className="space-y-4">
          {savedTeams.map((team) => (
            <div
              key={team.id}
              className="bg-gradient-to-br from-green-700 to-green-600 rounded-2xl p-4 text-white shadow-lg"
            >
              {/* Team Name and Actions */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg">{team.name}</h3>
                <div className="flex items-center gap-2">
                  <button className="w-9 h-9 flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors">
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button className="w-9 h-9 flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors">
                    <Copy className="w-5 h-5" />
                  </button>
                  <button className="w-9 h-9 flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Captain and Vice Captain */}
              <div className="flex items-center justify-center gap-8 mb-4">
                <div className="text-center">
                  <div className="relative mb-2">
                    <ImageWithFallback
                      src={team.captain.imageUrl}
                      alt={team.captain.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-white"
                    />
                    <div className="absolute -top-1 -right-1 w-7 h-7 bg-red-600 rounded-full flex items-center justify-center text-sm border-2 border-white">
                      C
                    </div>
                  </div>
                  <p className="bg-gray-900 px-3 py-1 rounded text-sm">{team.captain.name}</p>
                </div>

                <div className="text-center">
                  <div className="relative mb-2">
                    <ImageWithFallback
                      src={team.viceCaptain.imageUrl}
                      alt={team.viceCaptain.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-white"
                    />
                    <div className="absolute -top-1 -right-1 w-7 h-7 bg-green-600 rounded-full flex items-center justify-center text-xs border-2 border-white">
                      VC
                    </div>
                  </div>
                  <p className="bg-gray-900 px-3 py-1 rounded text-sm">{team.viceCaptain.name}</p>
                </div>
              </div>

              {/* Team Distribution */}
              <div className="flex items-center justify-center gap-6 mb-3">
                <div className="text-center">
                  <p className="text-sm mb-1">{match.team1}</p>
                  <p className="text-3xl">{team.team1Count}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm mb-1">{match.team2}</p>
                  <p className="text-3xl">{team.team2Count}</p>
                </div>
              </div>

              {/* Role Breakdown */}
              <div className="flex items-center justify-center gap-6 text-sm">
                <div className="text-center">
                  <p className="text-white/70">WK</p>
                  <p className="">{team.roleBreakdown.wk}</p>
                </div>
                <div className="text-center">
                  <p className="text-white/70">BAT</p>
                  <p className="">{team.roleBreakdown.bat}</p>
                </div>
                <div className="text-center">
                  <p className="text-white/70">AR</p>
                  <p className="">{team.roleBreakdown.ar}</p>
                </div>
                <div className="text-center">
                  <p className="text-white/70">BOWL</p>
                  <p className="">{team.roleBreakdown.bowl}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Create Team 2 Button */}
        <div className="flex items-center justify-center mt-12">
          <button
            onClick={onCreateNewTeam}
            className="bg-red-600 text-white px-8 py-4 rounded-full hover:bg-red-700 transition-colors shadow-lg flex items-center gap-2"
          >
            <span className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center">
              <span className="text-xl leading-none">+</span>
            </span>
            <span className="">CREATE TEAM 2</span>
          </button>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3">
        <div className="flex items-center justify-around max-w-2xl mx-auto">
          <button className="flex flex-col items-center gap-1 px-4 py-2 text-gray-500">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path
                fillRule="evenodd"
                d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-xs">Contests</span>
          </button>

          <button className="flex flex-col items-center gap-1 px-4 py-2 text-gray-500">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-xs">My Contests</span>
          </button>

          <button className="flex flex-col items-center gap-1 px-4 py-2 text-red-600 relative">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
            </svg>
            <span className="text-xs">My Teams</span>
            <span className="absolute -top-1 right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {savedTeams.length}
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}
