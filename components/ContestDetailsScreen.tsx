import React, { useState, useEffect } from 'react';
import { ArrowLeft, Trophy, Users, Crown, Award, Medal, Target, Sparkles, Eye, Edit, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { TeamFieldPreview } from './TeamFieldPreview';
import { TeamPreviewModal } from './TeamPreviewModal';
import type { Screen } from '../App';
import { useLeaguesDetails, useMyTeam } from '../src/services/match.service';

interface ContestDetailsScreenProps {
  onNavigate: (screen: Screen, data?: any) => void;
  data?: any;
}

interface LeaderboardEntry {
  rank: number;
  username: string;
  teamName: string;
  points: number;
  winnings: number;
  avatar?: string;
  isCurrentUser?: boolean;
}

interface PrizeBreakup {
  rankRange: string;
  prize: number;
  winners: number;
}

interface TeamPlayer {
  id: string;
  name: string;
  role: 'WK' | 'BAT' | 'AR' | 'BOWL';
  team: string;
  points: number;
  isCaptain: boolean;
  isViceCaptain: boolean;
  avatar: string;
}

export function ContestDetailsScreen({ onNavigate, data }: ContestDetailsScreenProps) {

const match = data?.match;
  const matchkey = match?.matchkey || match?.key;

  const {
    data: myTeamsRaw = [],
  } = useMyTeam(matchkey);

  const myTeams =
    myTeamsRaw.length === 1 && myTeamsRaw[0]?.status === '0'
      ? []
      : myTeamsRaw;

  const validTeams = Array.isArray(myTeams)
    ? myTeams.filter(
      (t: any) =>
        t &&
        t.teamid &&
        Array.isArray(t.player)
    )
    : [];

  const formattedTeams = validTeams.map((team: any) => {
    const players = team.player || [];

    const captain =
      players.find((p: any) => p.captain === 1) || null;

    const viceCaptain =
      players.find((p: any) => p.vicecaptain === 1) || null;

    return {
      id: team.teamid,
      teamName: `Team ${team.teamnumber}`,
      teamnumber: team.teamnumber,
      createdAt: new Date().toISOString(),
      match,
      players: players.map((p: any) => ({
        ...p,
        role:
          p.role === 'keeper'
            ? 'WK'
            : p.role === 'batsman'
              ? 'BAT'
              : p.role === 'allrounder'
                ? 'AR'
                : 'BOWL',
      })),

      captain: captain
        ? {
          ...captain,
          role:
            captain.role === 'keeper'
              ? 'WK'
              : captain.role === 'batsman'
                ? 'BAT'
                : captain.role === 'allrounder'
                  ? 'AR'
                  : 'BOWL',
        }
        : null,

      viceCaptain: viceCaptain
        ? {
          ...viceCaptain,
          role:
            viceCaptain.role === 'keeper'
              ? 'WK'
              : viceCaptain.role === 'batsman'
                ? 'BAT'
                : viceCaptain.role === 'allrounder'
                  ? 'AR'
                  : 'BOWL',
        }
        : null,
    };
  });

  console.log("formattedTeams", formattedTeams)

  const [selectedTeam, setSelectedTeam] = useState<any>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleTeamClick = (team: any) => {
    setSelectedTeam(team);
    setIsPreviewOpen(true);
  };

  const handleEditTeam = (team: any, index?: number) => {
    console.log("team", team)
    setIsPreviewOpen(false);
    onNavigate('createTeam', {
      match: team.match,
      editTeam: team,
      isEditing: true,
      preSelectedPlayers: team.players,
      captain: team.captain,
      viceCaptain: team.viceCaptain,
      teamnumber: team.teamnumber || (index !== undefined ? index + 1 : 1)
    });
  };

  const { contest, isLive, isCompleted } = data || {};
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'prizes'>('leaderboard');
  const [selectedTeamPreview, setSelectedTeamPreview] = useState<LeaderboardEntry | null>(null);

  // State for enriched contest data with API details
  const [enrichedContest, setEnrichedContest] = useState<any>(contest);

  // Fetch league details for the contest
  const { data: leaguesDetailsData, isLoading: leaguesLoading, refetch: refetchLeaguesDetails } = useLeaguesDetails(
    contest?.challengeid?.toString() || contest?.id?.toString() || ""
  );

  // Update contest with detailed league information
  useEffect(() => {
    if (leaguesDetailsData && Array.isArray(leaguesDetailsData)) {
      const details = leaguesDetailsData[0];
      if (details) {
        setEnrichedContest((prev: any) => ({
          ...prev,
          entryFee: details.entryfee,
          prizePool: `${details.win_amount} USDT`,
          totalSpots: details.maximum_user,
          spotsLeft: Math.max(details.maximum_user - details.joinedusers, 0),
          joinedUsers: details.joinedusers,
          joinedPercentage: details.getjoinedpercentage,
          isBonus: details.is_bonus === 1,
          bonusPercentage: details.bonus_percentage || 0,
          multiEntry: details.multi_entry === 1,
          confirmed: details.confirmed_challenge === 1,
          priceCard: details.price_card || [],
          joinTeams: details.jointeams || [],
        }));
      }
    }
  }, [leaguesDetailsData]);

  // Generate team players for preview
  const generateTeamPlayers = (teamName: string, points: number) => {
    const playerNames = [
      'Smith', 'Warner', 'Kohli', 'Sharma', 'Root', 'Williamson', 'Babar', 'Stokes',
      'Bumrah', 'Rashid', 'Starc', 'Rabada', 'Boult', 'Patel', 'Jadeja', 'Maxwell',
      'De Villiers', 'Butler', 'Dhoni', 'Morgan', 'Kane', 'Archer', 'Southee', 'Nabi'
    ];

    const teams = [match?.team1?.name || 'IND', match?.team2?.name || 'AUS'];
    const avatars = ['👤', '🏏', '⚡', '🌟', '💫', '🔥', '💎', '✨', '🎯', '⭐', '🏆'];

    const players: TeamPlayer[] = [];
    const totalPoints = points;
    let remainingPoints = totalPoints;

    // Generate 11 players
    const roles: Array<'WK' | 'BAT' | 'AR' | 'BOWL'> = [
      'WK', 'BAT', 'BAT', 'BAT', 'BAT', 'AR', 'AR', 'BOWL', 'BOWL', 'BOWL', 'BOWL'
    ];

    roles.forEach((role, idx) => {
      const isCaptain = idx === 3; // 4th player is captain
      const isViceCaptain = idx === 5; // 6th player is vice-captain
      const basePoints = Math.floor(remainingPoints / (11 - idx));
      const playerPoints = basePoints + Math.floor(Math.random() * 20) - 10;
      remainingPoints -= playerPoints;

      players.push({
        id: `${teamName}-${idx}`,
        name: playerNames[(playerNames.length - 1 - idx) % playerNames.length],
        role,
        team: teams[idx % 2],
        points: Math.max(0, playerPoints),
        isCaptain,
        isViceCaptain,
        avatar: avatars[idx % avatars.length]
      });
    });

    return players;
  };

  // Real leaderboard data from API (joinTeams)
  const leaderboardData: LeaderboardEntry[] = enrichedContest?.joinTeams?.length
    ? enrichedContest.joinTeams.map((team: any, index: number) => ({
      rank: team.rank || index + 1,
      username: team.team || team.teamname || team.username || team.user?.name || 'Unknown Player',
      teamName: `Team ${index + 1}`,
      points: team.points || team.totalpoints || 0,
      winnings: 0, // Calculate from priceCard if needed
      avatar: team.avatar || '🏏',
      isCurrentUser: team.rank === (enrichedContest?.currentRank || contest?.currentRank),
    }))
    : [];

  // Real prize breakup data from API (priceCard)
  const prizeBreakup: PrizeBreakup[] = enrichedContest?.priceCard?.length
    ? enrichedContest.priceCard.map((p: any, idx: number) => ({
      rankRange: `${p.start_position}${p.winners > 1 ? ` - ${parseInt(p.start_position) + p.winners - 1}` : ''}`,
      prize: parseFloat(p.price) || 0,
      winners: p.winners || 1,
    }))
    : [
      // Fallback to basic prize structure if no API data
      { rankRange: '1st', prize: parseFloat(enrichedContest?.firstPrize?.replace(/[^0-9.]/g, '') || '0'), winners: 1 },
      { rankRange: '2nd', prize: parseFloat(enrichedContest?.firstPrize?.replace(/[^0-9.]/g, '') || '0') * 0.5, winners: 1 },
      { rankRange: '3rd', prize: parseFloat(enrichedContest?.firstPrize?.replace(/[^0-9.]/g, '') || '0') * 0.3, winners: 1 },
    ];

  const allEntries = leaderboardData;
  const currentUserEntry = allEntries.find(entry => entry.isCurrentUser);

  // Sort leaderboard to show current user first, then others
  const leaderboard = currentUserEntry
    ? [currentUserEntry, ...allEntries.filter(entry => !entry.isCurrentUser)]
    : allEntries;

  const spotsFilledPercentage = ((enrichedContest?.totalSpots - enrichedContest?.spotsLeft) / enrichedContest?.totalSpots) * 100 || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] text-white">
      {/* Premium Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-[#e63946]/20 via-[#f77f00]/15 to-transparent rounded-full blur-[100px] animate-pulse-soft"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-bl from-[#fcbf49]/20 via-purple-500/10 to-transparent rounded-full blur-[90px] animate-pulse-soft" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Premium Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-50 backdrop-blur-2xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] shadow-2xl"
      >
        <div className="relative overflow-hidden">
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

          {/* Top Bar */}
          <div className="relative px-5 py-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    // Always go back to MyContests first, then MyContests will handle going back to the origin screen
                    const origin = data?.origin || 'contests'; // Default to contests if not specified
                    onNavigate('myContests', {
                      match,
                      returnTo: origin // Pass origin so MyContests knows where to go (contests or myMatches)
                    });
                  }}
                  className="w-11 h-11 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl flex items-center justify-center hover:from-white/20 hover:to-white/10 border border-white/20 transition-all shadow-lg"
                >
                  <ArrowLeft className="w-5 h-5 text-white" />
                </motion.button>

                <div>
                  <h1 className="text-lg text-white mb-0">{match?.team1?.name} vs {match?.team2?.name}</h1>
                  <p className="text-sm text-white/60 mb-0">{match?.tournament}</p>
                </div>
              </div>

              {isLive && (
                <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/20 rounded-xl border border-red-500/30">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
                  <span className="text-xs text-red-400">LIVE</span>
                </div>
              )}
            </div>

            {/* Contest Name */}
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-[#fcbf49]" />
              <h2 className="text-white mb-0 text-lg">{enrichedContest?.contestName || contest?.contestName}</h2>
            </div>

            {/* Prize Pool Card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#e63946]/20 to-[#c52a36]/20 backdrop-blur-xl border border-[#e63946]/30 shadow-2xl p-5"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#fcbf49]/20 to-transparent rounded-bl-full"></div>

              <div className="relative">
                <p className="text-sm text-white/60 mb-1">Total Prize Pool</p>
                <h2 className="text-4xl mb-3 bg-gradient-to-r from-white via-[#fcbf49] to-white bg-clip-text text-transparent">{enrichedContest?.prizePool || contest?.prizePool}</h2>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-white/80">{enrichedContest?.spotsLeft || contest?.spotsLeft || 0} spots left</span>
                    <span className="text-white/60">{enrichedContest?.totalSpots || contest?.totalSpots || 0} total</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${spotsFilledPercentage}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-[#fcbf49] to-[#f77f00] rounded-full shadow-lg"
                    ></motion.div>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <Crown className="w-4 h-4 text-[#fcbf49]" />
                    <span className="text-white/80 text-sm">1st Prize: {enrichedContest?.firstPrize || contest?.firstPrize}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-white/60" />
                    <span className="text-white/80 text-sm">Entry: {enrichedContest?.entryFee > 0 ? `${enrichedContest?.entryFee} USDT` : 'FREE'}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Your Rank Card (if live or completed) */}
      {(isLive || isCompleted) && currentUserEntry && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative mx-5 -mt-3 mb-5 z-40"
        >
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#009C1A]/20 to-[#009C1A]/10 backdrop-blur-xl border border-[#009C1A]/30 shadow-2xl p-4">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#fcbf49]/20 to-transparent rounded-bl-full"></div>

            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#009C1A] to-[#009C1A]/80 flex items-center justify-center shadow-lg">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs text-white/60 mb-0">Your Current Rank</p>
                  <h3 className="text-white mb-0">#{currentUserEntry.rank}</h3>
                </div>
              </div>

              <div className="text-right">
                <p className="text-xs text-white/60 mb-0">{isCompleted ? 'Won' : 'Projected'}</p>
                <p className={`mb-0 ${currentUserEntry.winnings > 0 ? 'text-green-400' : 'text-white/80'}`}>
                  {currentUserEntry.winnings > 0 ? `${Math.floor(currentUserEntry.winnings)} USDT` : '0 USDT'}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Tabs */}
      <div className="sticky top-0 z-30 backdrop-blur-xl bg-[#1a1a2e]/80 border-b border-white/10 mx-5 rounded-t-2xl">
        <div className="flex relative">
          {/* Animated indicator */}
          <motion.div
            layoutId="activeTab"
            className="absolute bottom-0 h-0.5 bg-gradient-to-r from-[#e63946] to-[#fcbf49]"
            initial={false}
            animate={{
              left: activeTab === 'leaderboard' ? '0%' : '50%',
              width: '50%'
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />

          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`flex-1 py-4 px-4 transition-colors relative ${activeTab === 'leaderboard'
              ? 'text-white'
              : 'text-white/50'
              }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Trophy className="w-4 h-4" />
              <span>Leaderboard</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('prizes')}
            className={`flex-1 py-4 px-4 transition-colors relative ${activeTab === 'prizes'
              ? 'text-white'
              : 'text-white/50'
              }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Award className="w-4 h-4" />
              <span>Prizes</span>
            </div>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative px-5 pb-6">
        <AnimatePresence mode="wait">
          {activeTab === 'leaderboard' && (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Leaderboard Header */}
              <div className="flex items-center justify-between mb-4 mt-5">
                <p className="text-white/60">Showing top 50 teams</p>
                <div className="flex items-center gap-2 text-white/60">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm">{isLive ? 'Live Rankings' : isCompleted ? 'Final Results' : 'Expected Rankings'}</span>
                </div>
              </div>

              {/* Leaderboard List */}
              <div className="p-5 space-y-4">
            {formattedTeams.map((team: any, index: number) => (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02, y: -2 }}
                onClick={() => handleTeamClick(team)}
                className="relative group cursor-pointer"
              >
                {/* Premium Card */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 group-hover:animate-shimmer"></div>

                  {/* Gradient accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#fcbf49]/20 to-transparent rounded-bl-full"></div>

                  <div className="relative p-5">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-white mb-1">{team.teamName}</h3>
                        <p className="text-xs text-white/60 mb-0">
                          Created {new Date(team.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <p className="text-white/80 mb-0">{team.players.length} Players</p>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditTeam(team, index);
                          }}
                          className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#fcbf49] to-[#f77f00] flex items-center justify-center shadow-lg shadow-[#fcbf49]/30"
                        >
                          <Edit className="w-4 h-4 text-white" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTeamClick(team);
                          }}
                          className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#e63946] to-[#c52a36] flex items-center justify-center shadow-lg shadow-[#e63946]/30"
                        >
                          <Eye className="w-5 h-5 text-white" />
                        </motion.button>
                      </div>
                    </div>

                    {/* Captain and Vice-Captain */}
                    <div className="flex gap-3 mb-4">
                      <div className="flex-1 bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 backdrop-blur-sm rounded-xl p-3 border border-yellow-500/30 shadow-lg">
                        <div className="flex items-center gap-1.5 mb-1">
                          <Crown className="w-4 h-4 text-yellow-400" />
                          <span className="text-xs text-yellow-400">Captain</span>
                        </div>
                        <p className="text-white text-sm mb-0 truncate">{team.captain.name}</p>
                      </div>
                      <div className="flex-1 bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-sm rounded-xl p-3 border border-blue-500/30 shadow-lg">
                        <div className="flex items-center gap-1.5 mb-1">
                          <Star className="w-4 h-4 text-blue-400" />
                          <span className="text-xs text-blue-400">Vice-Captain</span>
                        </div>
                        <p className="text-white text-sm mb-0 truncate">{team.viceCaptain.name}</p>
                      </div>
                    </div>

                    {/* Team composition */}
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-3 py-1.5 bg-gradient-to-br from-purple-500/20 to-purple-600/10 backdrop-blur-sm rounded-lg border border-purple-500/30 text-purple-300">
                        WK: {team.players.filter((p: any) => p.role === 'WK').length}
                      </span>
                      <span className="px-3 py-1.5 bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-sm rounded-lg border border-blue-500/30 text-blue-300">
                        BAT: {team.players.filter((p: any) => p.role === 'BAT').length}
                      </span>
                      <span className="px-3 py-1.5 bg-gradient-to-br from-orange-500/20 to-orange-600/10 backdrop-blur-sm rounded-lg border border-orange-500/30 text-orange-300">
                        AR: {team.players.filter((p: any) => p.role === 'AR').length}
                      </span>
                      <span className="px-3 py-1.5 bg-gradient-to-br from-green-500/20 to-green-600/10 backdrop-blur-sm rounded-lg border border-green-500/30 text-green-300">
                        BOWL: {team.players.filter((p: any) => p.role === 'BOWL').length}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Premium glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#e63946]/0 via-[#fcbf49]/0 to-[#e63946]/0 group-hover:from-[#e63946]/20 group-hover:via-[#fcbf49]/20 group-hover:to-[#e63946]/20 blur-xl -z-10 transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              </motion.div>
            ))}
          </div>
            </motion.div>
          )}

          {activeTab === 'prizes' && (
            <motion.div
              key="prizes"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="mt-5"
            >
              {/* Prize Header */}
              <div className="mb-5 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 mb-3">
                  <Award className="w-4 h-4 text-[#fcbf49]" />
                  <span className="text-white/80">Total {prizeBreakup.reduce((sum, p) => sum + p.winners, 0)} Winners</span>
                </div>
                <p className="text-white/60">Prize Distribution</p>
              </div>

              {/* Prize List */}
              <div className="space-y-3">
                {prizeBreakup.map((prize, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all"
                  >
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${idx === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-lg shadow-yellow-500/50' :
                            idx === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500 shadow-lg shadow-gray-400/50' :
                              idx === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600 shadow-lg shadow-orange-500/50' :
                                'bg-white/10'
                            }`}>
                            <Medal className="w-5 h-5 text-white" />
                          </div>

                          <div>
                            <p className="text-white mb-0">{prize.rankRange}</p>
                            <p className="text-white/60 text-sm mb-0">{prize.winners} {prize.winners === 1 ? 'winner' : 'winners'}</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-green-400 mb-0">{Math.floor(prize.prize)} USDT</p>
                          <p className="text-white/60 text-sm mb-0">each</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Total calculation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-5 p-5 rounded-2xl bg-gradient-to-br from-[#e63946]/20 to-[#c52a36]/20 backdrop-blur-xl border border-[#e63946]/30"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-[#fcbf49]" />
                    <span className="text-white">Total Prize Pool</span>
                  </div>
                  <span className="text-2xl text-white">{enrichedContest?.prizePool || contest?.prizePool}</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Team Preview Modal */}
      {selectedTeamPreview && (
        <TeamPreviewModal
          isOpen={!!selectedTeamPreview}
          onClose={() => setSelectedTeamPreview(null)}
          teamName={selectedTeamPreview.teamName}
          username={selectedTeamPreview.username}
          players={generateTeamPlayers(selectedTeamPreview.teamName, selectedTeamPreview.points)}
          totalPoints={selectedTeamPreview.points}
          rank={selectedTeamPreview.rank}
        />
      )}

       {/* Team Preview Sheet */}
      <Sheet open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <SheetContent
          side="bottom"
          className="h-[90vh] bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] border-t border-white/10"
        >
          {selectedTeam && (
            <div className="h-full flex flex-col">
              {/* Header */}
              <SheetHeader className="border-b border-white/10 pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <SheetTitle className="text-white text-xl mb-1">{selectedTeam.teamName}</SheetTitle>
                    <SheetDescription className="text-sm text-white/60">
                      {selectedTeam.match?.team1?.name || 'Team 1'} vs {selectedTeam.match?.team2?.name || 'Team 2'}
                    </SheetDescription>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleEditTeam(selectedTeam)}
                    className="px-4 py-2 bg-gradient-to-r from-[#fcbf49] to-[#f77f00] text-white rounded-xl flex items-center gap-2 shadow-lg shadow-[#fcbf49]/30"
                  >
                    <Edit className="w-4 h-4" />
                    <span>Edit Team</span>
                  </motion.button>
                </div>
              </SheetHeader>

              {/* Team Stats */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-xl p-3 border border-white/20">
                  <p className="text-xs text-white/60 mb-1">Players</p>
                  <p className="text-white text-lg mb-0">{selectedTeam.players.length}</p>
                </div>
                <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 backdrop-blur-xl rounded-xl p-3 border border-yellow-500/30">
                  <p className="text-xs text-yellow-400 mb-1">Captain</p>
                  <p className="text-white text-sm mb-0 truncate">{selectedTeam.captain.name}</p>
                </div>
                <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-xl rounded-xl p-3 border border-blue-500/30">
                  <p className="text-xs text-blue-400 mb-1">Vice-Captain</p>
                  <p className="text-white text-sm mb-0 truncate">{selectedTeam.viceCaptain.name}</p>
                </div>
              </div>

              {/* Cricket Field Preview */}
              <div className="flex-1 overflow-y-auto mt-4">
                <TeamFieldPreview
                  players={selectedTeam.players}
                  captain={selectedTeam.captain}
                  viceCaptain={selectedTeam.viceCaptain}
                  showCredits={true}
                />
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}