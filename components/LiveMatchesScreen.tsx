import { useState, useEffect } from 'react';
import { ArrowLeft, Trophy, Zap, TrendingUp, Search, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MatchCard, Match } from './MatchCard';
import type { Screen } from '../App';
import { useMatchList } from '../src/services/match.service';

interface LiveMatchesScreenProps {
  onNavigate: (screen: Screen, data?: any) => void;
}

export function LiveMatchesScreen({ onNavigate }: LiveMatchesScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const { data: matchData, isLoading: matchLoading, isError: matchError } = useMatchList();
  const [matches, setMatches] = useState<Match[]>([]);

  useEffect(() => {
    if (matchData && Array.isArray(matchData)) {
      const formattedMatches: Match[] = matchData.map((m: any) => ({
        id: m.id,
        tournament: m.seriesname || 'Unknown Tournament',
        team1: {
          name: m.team1name?.toUpperCase() || '',
          fullName: m.team1name || '',
          flag: m.team1logo || '',
        },
        team2: {
          name: m.team2name?.toUpperCase() || '',
          fullName: m.team2name || '',
          flag: m.team2logo || '',
        },
        timeRemaining: formatTimeDifference(m.timedifference),
        startTime: formatDateTime(m.time_start),
        prizePool: m.totalWinAmount ? `${m.totalWinAmount.toLocaleString()} USDT` : '0 USDT',
        hasGiveaway: m.totalWinAmount > 0,
        status: m.matchopenstatus === 'closed' ? 'live' : 'upcoming',
        lineupsAnnounced: m.playingstatus === 1,
        league: m.seriesname || '',
        time: m.locktime || '',
      }));

      setMatches(formattedMatches);
    }
  }, [matchData]);

  const liveMatches = matches.filter(m => m.status === 'live');

  function formatTimeDifference(seconds: number): string {
    if (!seconds || isNaN(seconds)) return '';
    if (seconds <= 0) return 'Match Started';

    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  }

  function formatDateTime(dateString: string): string {
    if (!dateString) return '';

    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '';

    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    };

    return new Intl.DateTimeFormat('en-GB', options).format(date);
  }

  if (matchLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0f0f1e] text-white">
        <p>Loading matches...</p>
      </div>
    );
  }

  if (matchError) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0f0f1e] text-red-500">
        <p>Failed to load matches. Please try again later.</p>
      </div>
    );
  }

  const filters = [
    { id: 'all', label: 'All Matches', count: liveMatches.length },
    { id: 't20', label: 'T20', count: 3 },
    { id: 'odi', label: 'ODI', count: 2 },
    { id: 'test', label: 'Test', count: 1 }
  ];

  const filteredMatches = liveMatches.filter(match =>
    match.team1.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    match.team2.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    match.tournament.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] pb-20">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] backdrop-blur-xl border-b border-white/10">
        <div className="flex items-center gap-3 px-4 py-4">
          <button
            onClick={() => onNavigate('home')}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
              </div>
              <h1 className="text-lg text-white mb-0">Live Matches</h1>
            </div>
            <p className="text-sm text-gray-400 mb-0">{filteredMatches.length} matches in progress</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('myPredictionsResults')}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors relative"
            >
              <Target className="w-5 h-5 text-[#e63946]" />
              <div className="absolute top-1 right-1 w-2 h-2 bg-[#06d6a0] rounded-full animate-pulse"></div>
            </button>
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors relative">
              <Trophy className="w-5 h-5 text-[#fcbf49]" />
              <div className="absolute top-1 right-1 w-2 h-2 bg-[#e63946] rounded-full"></div>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-4 pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search matches, teams, leagues..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:border-[#e63946]/50 focus:bg-white/10 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Stats Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-4 mt-4 p-4 bg-gradient-to-r from-[#e63946]/20 via-[#f77f00]/20 to-[#fcbf49]/20 rounded-xl border border-white/10"
      >
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Zap className="w-4 h-4 text-[#fcbf49]" />
              <p className="text-xs text-gray-400 mb-0">Active Now</p>
            </div>
            <p className="text-xl text-white mb-0">{liveMatches.length}</p>
          </div>
          <div className="text-center border-l border-r border-white/10">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Trophy className="w-4 h-4 text-[#e63946]" />
              <p className="text-xs text-gray-400 mb-0">Contests</p>
            </div>
            <p className="text-xl text-white mb-0">24</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <TrendingUp className="w-4 h-4 text-[#06d6a0]" />
              <p className="text-xs text-gray-400 mb-0">Players</p>
            </div>
            <p className="text-xl text-white mb-0">12.5K</p>
          </div>
        </div>
      </motion.div>

      {/* Live Matches Grid */}
      <div className="px-4 mt-6 space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredMatches.map((match, idx) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
            >
              <MatchCard
                match={match}
                onSelect={(match) => onNavigate('prediction', { match })}
                isLive={true}
              />
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredMatches.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-600" />
            </div>
            <h3 className="text-white mb-2">No matches found</h3>
            <p className="text-gray-400 text-sm mb-0">Try adjusting your search or filters</p>
          </motion.div>
        )}
      </div>

      {/* Floating Action Info */}
      // ... remove this code ...
    </div>
  );
}