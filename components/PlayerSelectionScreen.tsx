import { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, Star, TrendingUp, Zap, Check, X, ChevronRight, Users, Info, Wallet, AlertTriangle, Trash2, Edit, Maximize2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayerStatsModal } from './PlayerStatsModal';
import { Screen } from "../App";
import { useApp } from './AppContext';
import { useAllPlayers, useViewJoinedTeam, useJoinedTeamPlayers } from '../src/services/match.service';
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

type Role = "WK" | "BAT" | "AR" | "BOWL";

interface Player {
  id: number;
  name: string;
  team: string;
  role: Role;
  points: number;
  credits: number;
  selectedBy: number;
  playedLastMatch: boolean;
  image: string;
  isAnnounced?: boolean;
  playerType?: string;
}

interface PlayerSelectionScreenProps {
  onBack: () => void;
  onContinue: (selectedPlayers: Player[]) => void;
  onNavigate?: (screen: Screen, data?: any) => void;
  data?: any;
  match: {
    matchkey: string;
    challengeid: string;
    team1: string | { name: string; fullName: string; flag: string };
    team2: string | { name: string; fullName: string; flag: string };
    timeRemaining: string;
    lineupsAnnounced?: boolean;
  };
  preSelectedPlayers?: Player[];
  isEditing?: boolean;
}

const mapApiRoleToUIRole = (role: string): Role => {
  switch (role?.toLowerCase()) {
    case "keeper":
      return "WK";
    case "batsman":
      return "BAT";
    case "allrounder":
      return "AR";
    case "bowler":
      return "BOWL";
    default:
      return "BAT";
  }
};

export function PlayerSelectionScreen({
  onBack,
  onContinue,
  onNavigate,
  match,
  data,
  preSelectedPlayers = [],
  isEditing = false,
}: PlayerSelectionScreenProps) {
  const matchkey = data?.matchkey || data?.match?.matchkey || match?.matchkey;
  const { data: apiPlayers = [], isLoading } = useAllPlayers(matchkey);
  const allPlayers: Player[] = useMemo(() => {
    return apiPlayers.map((p: any) => ({
      id: p.id,
      name: p.name,
      team: p.teamname,
      role: mapApiRoleToUIRole(p.role),
      points: Number(p.totalpoints || 0),
      credits: Number(p.credit),
      selectedBy: Number(p.selectper || 0),
      playedLastMatch: p.playingstatus === 1,
      isAnnounced: p.playingstatus === 1,
      image: p.image || "/player-placeholder.png",
    }));
  }, [apiPlayers]);
  const challengeid = data?.challengeid || data?.match?.challengeid || match?.challengeid;
  const { data: teams = [] } = useViewJoinedTeam(matchkey, challengeid);
  const { data: joinedTeams = [] } = useViewJoinedTeam(
    matchkey,
    challengeid
  );
  const teamid = joinedTeams?.[0]?.teamid;
  const { data: joinedTeamPlayers = [] } = useJoinedTeamPlayers(
    teamid
  );
  useEffect(() => {
    if (isEditing && joinedTeamPlayers?.length) {
      const mappedPlayers = joinedTeamPlayers.map((p: any) => ({
        id: p.playerid,
        name: p.name,
        team: p.team,
        role: mapApiRoleToUIRole(p.role),
        points: Number(p.points || 0),
        credits: Number(p.credit),
        selectedBy: Number(p.selectedby || 0),
        playedLastMatch: p.playingstatus === 1,
        image: p.image,
        isAnnounced: p.playingstatus === 1,
      }));

      setSelectedPlayers(mappedPlayers);
    }
  }, [isEditing, joinedTeamPlayers]);
  const { userBalance } = useApp();
  const [selectedPlayers, setSelectedPlayers] = useState<Player[]>(preSelectedPlayers);
  const [activeRole, setActiveRole] = useState<'WK' | 'BAT' | 'AR' | 'BOWL'>('WK');
  const [showTeamPreview, setShowTeamPreview] = useState(false);
  const [statsModalPlayer, setStatsModalPlayer] = useState<Player | null>(null);
  const [isStatsModalOpen, setIsStatsModalOpen] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [isFullscreenPreview, setIsFullscreenPreview] = useState(false);

  const creditsLeft = 100 - selectedPlayers.reduce((sum, p) => sum + p.credits, 0);
  const playersCount = selectedPlayers.length;

  // Handler for back button
  const handleBackClick = () => {
    // If there are selected players, show confirmation dialog
    if (selectedPlayers.length > 0) {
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

  // Helper functions to handle both string and object team types
  const getTeamName = (team: string | { name: string; fullName: string; flag: string }): string => {
    if (!team) return '';
    return typeof team === 'string' ? team : team.name;
  };

  const team1Name = getTeamName(match.team1);
  const team2Name = getTeamName(match.team2);

  // Helper function to get team colors
  const getTeamColors = (playerTeam: string) => {
    // Check if player is from team1 or team2
    const isTeam1 = playerTeam === team1Name || playerTeam.toUpperCase() === team1Name.toUpperCase();

    if (isTeam1) {
      // Team 1 - Blue colors
      return {
        border: 'border-blue-400',
        gradient: 'from-blue-500 to-blue-600',
        bg: 'bg-blue-500/80',
      };
    } else {
      // Team 2 - Yellow/Gold colors
      return {
        border: 'border-yellow-400',
        gradient: 'from-yellow-500 to-amber-500',
        bg: 'bg-yellow-500/80',
      };
    }
  };

  // Calculate team counts
  const team1Count = selectedPlayers.filter(p => {
    return p.team === team1Name || p.team.toUpperCase() === team1Name.toUpperCase();
  }).length;
  const team2Count = selectedPlayers.filter(p => {
    return p.team === team2Name || p.team.toUpperCase() === team2Name.toUpperCase();
  }).length;

  const getRoleLimits = (role: 'WK' | 'BAT' | 'AR' | 'BOWL') => {
    const limits = {
      WK: { min: 1, max: 4 },
      BAT: { min: 2, max: 7 },
      AR: { min: 1, max: 6 },
      BOWL: { min: 2, max: 7 },
    };
    return limits[role];
  };

  const getRoleCount = (role: 'WK' | 'BAT' | 'AR' | 'BOWL') => {
    return selectedPlayers.filter((p) => p.role === role).length;
  };

  const isPlayerSelected = (playerId: number) => {
    return selectedPlayers.some((p) => p.id === playerId);
  };

  // This ensures minimum requirements for ALL roles can be met
  const canSelectRole = (role: 'WK' | 'BAT' | 'AR' | 'BOWL') => {
    const wkCount = getRoleCount('WK');
    const batCount = getRoleCount('BAT');
    const arCount = getRoleCount('AR');
    const bowlCount = getRoleCount('BOWL');
    const currentTotal = wkCount + batCount + arCount + bowlCount;

    // Calculate remaining spots
    const remainingSpots = 11 - currentTotal;

    // Get minimum requirements for all roles
    const minWK = getRoleLimits('WK').min;
    const minBAT = getRoleLimits('BAT').min;
    const minAR = getRoleLimits('AR').min;
    const minBOWL = getRoleLimits('BOWL').min;

    // For each role, check if selecting from this role would prevent
    // meeting minimum requirements for other roles

    // Calculate how many more spots we need to reserve for each role's minimum
    const wkNeeded = Math.max(0, minWK - wkCount);
    const batNeeded = Math.max(0, minBAT - batCount);
    const arNeeded = Math.max(0, minAR - arCount);
    const bowlNeeded = Math.max(0, minBOWL - bowlCount);

    // When selecting from a role, check if other roles have enough space left
    switch (role) {
      case 'WK':
        // If selecting WK, ensure we can still fit min BAT + min AR + min BOWL
        const othersNeededForWK = batNeeded + arNeeded + bowlNeeded;
        if (remainingSpots <= othersNeededForWK) {
          return false;
        }
        break;

      case 'BAT':
        // If selecting BAT, ensure we can still fit min WK + min AR + min BOWL
        const othersNeededForBAT = wkNeeded + arNeeded + bowlNeeded;
        if (remainingSpots <= othersNeededForBAT) {
          return false;
        }
        break;

      case 'AR':
        // If selecting AR, ensure we can still fit min WK + min BAT + min BOWL
        const othersNeededForAR = wkNeeded + batNeeded + bowlNeeded;
        if (remainingSpots <= othersNeededForAR) {
          return false;
        }
        break;

      case 'BOWL':
        // If selecting BOWL, ensure we can still fit min WK + min BAT + min AR
        const othersNeededForBOWL = wkNeeded + batNeeded + arNeeded;
        if (remainingSpots <= othersNeededForBOWL) {
          return false;
        }
        break;
    }

    return true;
  };

  const togglePlayer = (player: Player) => {
    if (isPlayerSelected(player.id)) {
      setSelectedPlayers(selectedPlayers.filter((p) => p.id !== player.id));
    } else {
      if (playersCount >= 11) {
        toast.error('Maximum 11 players allowed');
        return;
      }

      if (creditsLeft < player.credits) {
        toast.error(`Not enough credits! Need ${player.credits}, have ${creditsLeft.toFixed(1)}`);
        return;
      }

      const roleCount = getRoleCount(player.role);
      const limits = getRoleLimits(player.role);
      if (roleCount >= limits.max) {
        const roleNames = { WK: 'Wicket-Keepers', BAT: 'Batsmen', AR: 'All-Rounders', BOWL: 'Bowlers' };
        toast.error(`Maximum ${limits.max} ${roleNames[player.role]} allowed`);
        return;
      }

      // Check if we can select from this role (minimum requirement protection)
      if (!canSelectRole(player.role)) {
        // Determine which role minimums are not met
        const wkCount = getRoleCount('WK');
        const batCount = getRoleCount('BAT');
        const arCount = getRoleCount('AR');
        const bowlCount = getRoleCount('BOWL');

        const minWK = getRoleLimits('WK').min;
        const minBAT = getRoleLimits('BAT').min;
        const minAR = getRoleLimits('AR').min;
        const minBOWL = getRoleLimits('BOWL').min;

        const missingRoles = [];
        if (wkCount < minWK) missingRoles.push(`${minWK - wkCount} WK`);
        if (batCount < minBAT) missingRoles.push(`${minBAT - batCount} BAT`);
        if (arCount < minAR) missingRoles.push(`${minAR - arCount} AR`);
        if (bowlCount < minBOWL) missingRoles.push(`${minBOWL - bowlCount} BOWL`);

        toast.error(`Reserve spots for: ${missingRoles.join(', ')}. Deselect another player first.`);
        return;
      }

      const playerTeamCount = selectedPlayers.filter((p) => p.team === player.team).length;
      if (playerTeamCount >= 7) {
        toast.error(`Maximum 7 players from ${player.team} allowed`);
        return;
      }

      setSelectedPlayers([...selectedPlayers, player]);
    }
  };

  const canContinue = () => {
    // Check if exactly 11 players are selected
    if (playersCount !== 11) return false;

    // Check minimum requirements for each role
    const wkCount = getRoleCount('WK');
    const batCount = getRoleCount('BAT');
    const arCount = getRoleCount('AR');
    const bowlCount = getRoleCount('BOWL');

    const limits = {
      WK: getRoleLimits('WK'),
      BAT: getRoleLimits('BAT'),
      AR: getRoleLimits('AR'),
      BOWL: getRoleLimits('BOWL'),
    };

    // Validate minimum requirements
    return (
      wkCount >= limits.WK.min &&
      batCount >= limits.BAT.min &&
      arCount >= limits.AR.min &&
      bowlCount >= limits.BOWL.min
    );
  };

  const filteredPlayers = useMemo(
    () => allPlayers.filter(p => p.role === activeRole),
    [allPlayers, activeRole]
  );

  const roleGradients = {
    WK: 'from-purple-500 to-pink-500',
    BAT: 'from-blue-500 to-cyan-500',
    AR: 'from-orange-500 to-red-500',
    BOWL: 'from-green-500 to-emerald-500',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] text-white">
      {/* Header with Glass Effect */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] border-b border-white/10"
      >
        {/* Top Bar */}
        <div className="px-4 py-4 flex items-center justify-between gap-3">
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
              <div className="flex items-center gap-2">
                <h1 className="text-lg">{isEditing ? 'Edit Team' : 'Create Team'}</h1>
                {/* Editing Indicator */}
                {isEditing && (
                  <motion.div
                    className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-[#fcbf49]/20 to-[#f77f00]/20 rounded-full border border-[#fcbf49]/40"
                    animate={{
                      borderColor: ['rgba(252, 191, 73, 0.4)', 'rgba(252, 191, 73, 0.8)', 'rgba(252, 191, 73, 0.4)']
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Edit className="w-3 h-3 text-[#fcbf49]" />
                    <span className="text-[10px] text-[#fcbf49]">Editing</span>
                  </motion.div>
                )}
                {/* Lineups Announced Indicator */}
                {match.lineupsAnnounced && (
                  <motion.div
                    className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full border border-green-500/40"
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
                    <span className="text-[10px] text-green-400">Lineups</span>
                  </motion.div>
                )}
              </div>
              <p className="text-xs text-gray-400">{match.timeRemaining} left</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Time Remaining */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="px-3 py-2 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl rounded-xl border border-white/20 shadow-lg flex-shrink-0"
            >
              <motion.p
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-[#fcbf49] mb-0 text-sm"
              >
                {match.timeRemaining}
              </motion.p>
            </motion.div>

            {/* Wallet */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate?.('myAssets')}
              className="flex items-center gap-2 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl px-3 py-2 rounded-xl border border-white/20 shadow-lg flex-shrink-0 hover:from-white/20 hover:to-white/10 transition-all"
            >
              <Wallet className="w-4 h-4 text-white" />
              <div className="text-left">
                <p className="text-sm text-white mb-0 leading-tight">{Math.floor(userBalance)} USD</p>
              </div>
            </motion.button>
          </div>
        </div>

        {/* Stats Dashboard */}
        <div className="px-4 pb-4">
          <div className="grid grid-cols-2 gap-2">
            {/* Team Distribution */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="relative rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm p-1.5 border border-white/5 overflow-hidden group hover:border-white/10 transition-all duration-300"
            >
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-2.5">
                  <div className="text-center flex-1">
                    <motion.div
                      key={team1Count}
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-base mb-0.5"
                    >
                      {team1Count}
                    </motion.div>
                    <div className="text-[9px] text-gray-400 truncate">{team1Name}</div>
                  </div>
                  <div className="w-px h-4 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
                  <div className="text-center flex-1">
                    <motion.div
                      key={team2Count}
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-base mb-0.5"
                    >
                      {team2Count}
                    </motion.div>
                    <div className="text-[9px] text-gray-400 truncate">{team2Name}</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Credits & Players */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm p-1.5 border border-white/5 overflow-hidden group hover:border-white/10 transition-all duration-300"
            >
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#fcbf49]/5 to-[#f77f00]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-2.5">
                  <div className="text-center flex-1">
                    <motion.div
                      key={creditsLeft}
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-base mb-0.5 bg-gradient-to-r from-[#fcbf49] to-[#f77f00] bg-clip-text text-transparent"
                    >
                      {creditsLeft.toFixed(1)}
                    </motion.div>
                    <div className="text-[9px] text-gray-400">Credits</div>
                  </div>
                  <div className="w-px h-4 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
                  <div className="text-center flex-1">
                    <motion.div
                      key={playersCount}
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-base mb-0.5"
                    >
                      {playersCount}/11
                    </motion.div>
                    <div className="text-[9px] text-gray-400">Players</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Progress Bar */}
          <div className="mt-3 flex gap-1">
            {[...Array(11)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: i * 0.05 }}
                className={`flex-1 h-3 rounded-full transition-all duration-300 ${i < playersCount
                  ? 'bg-gradient-to-r from-[#e63946] to-[#f77f00]'
                  : 'bg-white/10'
                  }`}
              />
            ))}
          </div>
        </div>
      </motion.header>

      {/* Role Filter Pills */}
      <div className="sticky top-[180px] z-40 px-4 py-4 backdrop-blur-xl bg-[#1a1a2e]/80 border-b border-white/5">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {(['WK', 'BAT', 'AR', 'BOWL'] as const).map((role) => {
            const count = getRoleCount(role);
            const limits = getRoleLimits(role);
            const isActive = activeRole === role;
            const isRoleBlocked = !canSelectRole(role) && count < limits.max;
            const needsMore = count < limits.min;
            const isTeamComplete = canContinue();

            return (
              <motion.button
                key={role}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveRole(role)}
                className={`px-4 py-2 rounded-xl border-2 transition-all whitespace-nowrap relative ${isActive
                  ? 'bg-gradient-to-r from-[#e63946] to-[#f77f00] border-transparent shadow-lg shadow-[#e63946]/30'
                  : isTeamComplete
                    ? 'bg-[#009C1A]/10 border-[#009C1A]/40'
                    : isRoleBlocked
                      ? 'bg-red-500/10 border-red-500/30'
                      : needsMore
                        ? 'bg-yellow-500/10 border-yellow-500/30'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-xs">
                    {role}
                  </span>
                  {count > 0 ? (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white/20' : 'bg-white/10'
                      }`}>
                      {count}/{limits.max}
                    </span>
                  ) : needsMore && !isTeamComplete && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400">
                      {limits.min} min
                    </span>
                  )}
                  {isTeamComplete ? (
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -top-1 -right-1 w-3 h-3 bg-[#009C1A] rounded-full border-2 border-[#1a1a2e]"
                    />
                  ) : isRoleBlocked ? (
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-[#1a1a2e]"
                    />
                  ) : null}
                </div>
              </motion.button>
            );
          })}

          {/* Quick Pick Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              // Quick Pick logic will be implemented
              toast.success('Quick Pick feature coming soon!');
            }}
            className="px-4 py-2 rounded-xl border-2 border-[#009C1A] bg-gradient-to-r from-[#009C1A]/20 to-[#009C1A]/10 hover:from-[#009C1A]/30 hover:to-[#009C1A]/20 transition-all whitespace-nowrap ml-auto flex-shrink-0"
          >
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#009C1A]" />
              <span className="text-xs text-[#009C1A]">Quick Pick</span>
            </div>
          </motion.button>
        </div>
      </div>

      {/* Players Grid */}
      <main className="px-4 py-6 pb-32">
        <motion.div
          layout
          className="grid grid-cols-1 gap-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredPlayers.map((player, index) => {
              const selected = isPlayerSelected(player.id);
              const gradient = roleGradients[player.role];

              // Check if this player can be selected
              const roleCount = getRoleCount(player.role);
              const limits = getRoleLimits(player.role);
              const isRoleFull = roleCount >= limits.max;
              const canSelectThisRole = canSelectRole(player.role);
              const hasEnoughCredits = creditsLeft >= player.credits;
              const playerTeamCount = selectedPlayers.filter((p) => p.team === player.team).length;
              const isTeamFull = playerTeamCount >= 7;
              const isTeamFull11 = playersCount >= 11;

              // Player is disabled if not selected AND any condition fails
              const isDisabled = !selected && (
                isRoleFull ||
                !canSelectThisRole ||
                !hasEnoughCredits ||
                isTeamFull ||
                isTeamFull11
              );

              return (
                <motion.div
                  key={player.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.03 }}
                  whileHover={{ scale: isDisabled ? 1 : 1.02 }}
                  whileTap={{ scale: isDisabled ? 1 : 0.98 }}
                  onClick={() => togglePlayer(player)}
                  className={`relative rounded-2xl overflow-hidden transition-all ${isDisabled
                    ? 'cursor-not-allowed opacity-70'
                    : 'cursor-pointer'
                    } ${selected
                      ? 'ring-2 ring-[#06d6a0] shadow-lg shadow-[#06d6a0]/30'
                      : isDisabled
                        ? ''
                        : 'hover:shadow-xl'
                    }`}
                >
                  {/* Card Background with Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-10`}></div>

                  {/* Blue Tint Overlay for Disabled Players */}
                  {isDisabled && (
                    <div className="absolute inset-0 bg-blue-500/15 backdrop-blur-[2px] pointer-events-none"></div>
                  )}

                  {/* Glass Effect Background */}
                  <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 p-2">
                    <div className="flex items-center gap-2">
                      {/* Player Avatar */}
                      <div className="relative flex-shrink-0">
                        <div
                          className={`w-14 h-14 rounded-xl overflow-hidden ring-2 cursor-pointer group/avatar transition-all duration-300 ${selected ? 'ring-[#06d6a0] ring-offset-1 ring-offset-[#1a1a2e]' : 'ring-white/20'
                            }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setStatsModalPlayer(player);
                            setIsStatsModalOpen(true);
                          }}
                        >
                          <ImageWithFallback
                            src={player.image}
                            alt={player.name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover/avatar:scale-110"
                          />
                          {/* Info icon overlay */}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <Info className="w-5 h-5 text-white" />
                          </div>
                        </div>

                        {/* Team Badge */}
                        <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded flex items-center justify-center text-[10px] shadow-md border border-white/20 ${player.team === 'ENG' ? 'bg-red-500' : 'bg-green-600'
                          }`}>
                          {player.team}
                        </div>

                        {/* Selection Indicator */}
                        {selected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute -top-1 -left-1 w-5.5 h-5.5 rounded-full bg-[#06d6a0] flex items-center justify-center shadow-lg border-2 border-[#1a1a2e]"
                          >
                            <Check className="w-3 h-3 text-white" />
                          </motion.div>
                        )}
                      </div>

                      {/* Player Info - Left-aligned Section */}
                      <div className="flex-1 min-w-0 flex flex-col justify-center items-start">
                        {/* Name and Badges */}
                        <div className="mb-1 flex flex-col items-start gap-1">
                          <h3 className="text-sm mb-0.5 truncate text-left max-w-full">{player.name}</h3>

                          {/* Stats Row */}
                          <div className="flex items-center justify-center gap-3">
                            <div className="flex items-center gap-1">
                              <TrendingUp className="w-4 h-4 text-gray-400" />
                              <span className="text-sm text-gray-400">{player.selectedBy.toFixed(1)}%</span>
                            </div>
                            <div className="w-px h-3 bg-white/20"></div>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-[#fcbf49] fill-[#fcbf49]" />
                              <span className="text-sm">{player.points} pts</span>
                            </div>
                          </div>

                          {/* Playing Status */}
                          {player.playedLastMatch && (
                            <span className={`text-[9px] px-1.5 py-0.5 rounded flex items-center gap-1 border ${match.lineupsAnnounced || player.isAnnounced
                              ? 'bg-green-500/20 text-green-300 border-green-500/30'
                              : 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                              }`}>
                              <motion.div
                                className={`w-1 h-1 rounded-full ${match.lineupsAnnounced || player.isAnnounced
                                  ? 'bg-green-400'
                                  : 'bg-blue-400'
                                  }`}
                                animate={
                                  match.lineupsAnnounced || player.isAnnounced
                                    ? {
                                      opacity: [1, 0.3, 1],
                                      boxShadow: [
                                        '0 0 0px rgba(34, 197, 94, 0.5)',
                                        '0 0 8px rgba(34, 197, 94, 0.8)',
                                        '0 0 0px rgba(34, 197, 94, 0.5)'
                                      ]
                                    }
                                    : {}
                                }
                                transition={
                                  match.lineupsAnnounced || player.isAnnounced
                                    ? { duration: 1.5, repeat: Infinity }
                                    : {}
                                }
                              />
                              {match.lineupsAnnounced || player.isAnnounced ? 'Playing' : 'Played'}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Credits & Action - Right Section */}
                      <div className="flex flex-col items-end justify-center gap-1.5 flex-shrink-0">
                        <div className="text-right">
                          <div className="text-sm text-[#fcbf49]">{player.credits}</div>
                          <div className="text-[9px] text-gray-400 -mt-0.5">Credits</div>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePlayer(player);
                          }}
                          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all shadow-md ${selected
                            ? 'bg-gradient-to-r from-red-500 to-pink-500 shadow-red-500/30'
                            : 'bg-gradient-to-r from-emerald-600 to-green-600 shadow-emerald-600/30'
                            }`}
                        >
                          {selected ? <X className="w-3.5 h-3.5" /> : <span className="text-sm">+</span>}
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

      {/* Floating Action Buttons */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed bottom-0 left-0 right-0 z-50 p-4"
      >
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsFullscreenPreview(true)}
            className="flex-1 py-4 rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span>Preview ({playersCount})</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: canContinue() ? 1.02 : 1 }}
            whileTap={{ scale: canContinue() ? 0.98 : 1 }}
            onClick={() => canContinue() && onContinue(selectedPlayers)}
            disabled={!canContinue()}
            className={`flex-1 py-4 rounded-2xl transition-all flex items-center justify-center gap-2 backdrop-blur-sm ${canContinue()
              ? 'bg-gradient-to-r from-[#009C1A] to-[#007A15] border border-[#009C1A]/30 shadow-lg shadow-[#009C1A]/20 hover:shadow-xl'
              : 'bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] border border-white/10 text-gray-500 cursor-not-allowed'
              }`}
          >
            <span>Continue</span>
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Helper Text */}
        {!canContinue() && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-3"
          >
            {playersCount < 11 ? (
              <p className="text-xs text-gray-400">
                Select {11 - playersCount} more player{11 - playersCount !== 1 ? 's' : ''} to continue
              </p>
            ) : (
              <div className="space-y-1">
                <p className="text-xs text-red-400">Team requirements not met</p>
                <div className="flex items-center justify-center gap-3 text-[10px]">
                  {getRoleCount('WK') < getRoleLimits('WK').min && (
                    <span className="text-gray-400">Need {getRoleLimits('WK').min - getRoleCount('WK')} more WK</span>
                  )}
                  {getRoleCount('BAT') < getRoleLimits('BAT').min && (
                    <span className="text-gray-400">Need {getRoleLimits('BAT').min - getRoleCount('BAT')} more BAT</span>
                  )}
                  {getRoleCount('AR') < getRoleLimits('AR').min && (
                    <span className="text-gray-400">Need {getRoleLimits('AR').min - getRoleCount('AR')} more AR</span>
                  )}
                  {getRoleCount('BOWL') < getRoleLimits('BOWL').min && (
                    <span className="text-gray-400">Need {getRoleLimits('BOWL').min - getRoleCount('BOWL')} more BOWL</span>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </motion.div>

      {/* Team Preview Modal - Cricket Field Layout */}
      <AnimatePresence>
        {showTeamPreview && selectedPlayers.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowTeamPreview(false)}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] rounded-3xl overflow-hidden"
            >
              {/* Header */}
              <div className="relative p-6 pb-4 bg-gradient-to-r from-[#e63946]/20 to-[#f77f00]/20 border-b border-white/10">
                <button
                  onClick={() => setShowTeamPreview(false)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
                >
                  <X className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setShowTeamPreview(false);
                    setIsFullscreenPreview(true);
                  }}
                  className="absolute top-4 right-14 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  title="Fullscreen Preview"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <h2 className="text-xl mb-1">Team Preview</h2>
                <p className="text-sm text-gray-400">{playersCount}/11 Players • {creditsLeft.toFixed(1)} Credits Left</p>

                {/* Team Count Display */}
                <div className="flex items-center justify-center gap-4 mt-1">
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-400">{team1Count} selected</span>
                  </div>
                  <div className="w-px h-3 bg-white/20"></div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-[#fcbf49] fill-[#fcbf49]" />
                    <span className="text-sm">{team1Name}</span>
                  </div>
                </div>
              </div>

              {/* Cricket Field */}
              <div className="p-6">
                <div className="relative rounded-2xl overflow-hidden"
                  style={{
                    background: 'radial-gradient(ellipse at center, #1a4d2e 0%, #0f2818 100%)',
                  }}
                >
                  {/* Field Lines - Background Layer */}
                  <div className="absolute inset-0 pointer-events-none opacity-30">
                    {/* Pitch */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-64 bg-amber-900/20 rounded-lg border border-amber-800/30"></div>
                    {/* Boundary Circle */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] h-[95%] rounded-full border-2 border-white/10"></div>
                    {/* Inner Circle */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border-2 border-white/10"></div>
                    {/* 30-yard circle */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full border border-dashed border-white/5"></div>
                  </div>

                  {/* Players by Role - Sectioned Layout */}
                  <div className="relative max-h-[500px] overflow-y-auto scrollbar-hide py-4">
                    <div className="space-y-6 px-4">
                      {/* Wicket Keeper Section */}
                      {selectedPlayers.filter(p => p.role === 'WK').length > 0 && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-center">
                            <h4 className="text-white text-xs uppercase tracking-wider mb-0 px-0 py-0">
                              Wicket-Keepers
                            </h4>
                          </div>
                          <div className="flex items-center justify-center gap-6 flex-wrap">
                            {selectedPlayers.filter(p => p.role === 'WK').map((player, idx) => {
                              return (
                                <motion.div
                                  key={player.id}
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{
                                    delay: idx * 0.1,
                                    type: "spring",
                                    stiffness: 200,
                                    damping: 15
                                  }}
                                  className="relative"
                                >
                                  <div className="flex flex-col items-center gap-1.5">
                                    {/* Player Avatar */}
                                    <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg relative">
                                      <ImageWithFallback
                                        src={player.image}
                                        alt={player.name}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>

                                    {/* Player Name */}
                                    <div className={`px-2.5 py-1 rounded shadow-md ${player.team === selectedPlayers[0]?.team
                                      ? 'bg-white'
                                      : 'bg-gray-800'
                                      }`}>
                                      <p className={`text-[10px] text-center truncate mb-0 max-w-[80px] font-semibold ${player.team === selectedPlayers[0]?.team
                                        ? 'text-black'
                                        : 'text-white'
                                        }`}>
                                        {player.name.split(' ').pop()}
                                      </p>
                                    </div>

                                    {/* Credits */}
                                    <p className="text-white text-[10px] mb-0">
                                      {player.credits} Cr
                                    </p>
                                  </div>
                                </motion.div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Batsmen Section */}
                      {selectedPlayers.filter(p => p.role === 'BAT').length > 0 && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-center">
                            <h4 className="text-white text-xs uppercase tracking-wider mb-0 px-0 py-0">
                              Batters
                            </h4>
                          </div>
                          <div className="flex items-center justify-center gap-6 flex-wrap">
                            {selectedPlayers.filter(p => p.role === 'BAT').map((player, idx) => {
                              return (
                                <motion.div
                                  key={player.id}
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{
                                    delay: idx * 0.1 + 0.2,
                                    type: "spring",
                                    stiffness: 200,
                                    damping: 15
                                  }}
                                  className="relative"
                                >
                                  <div className="flex flex-col items-center gap-1.5">
                                    {/* Player Avatar */}
                                    <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg relative">
                                      <ImageWithFallback
                                        src={player.image}
                                        alt={player.name}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>

                                    {/* Player Name */}
                                    <div className={`px-2.5 py-1 rounded shadow-md ${player.team === selectedPlayers[0]?.team
                                      ? 'bg-white'
                                      : 'bg-gray-800'
                                      }`}>
                                      <p className={`text-[10px] text-center truncate mb-0 max-w-[80px] font-semibold ${player.team === selectedPlayers[0]?.team
                                        ? 'text-black'
                                        : 'text-white'
                                        }`}>
                                        {player.name.split(' ').pop()}
                                      </p>
                                    </div>

                                    {/* Credits */}
                                    <p className="text-white text-[10px] mb-0">
                                      {player.credits} Cr
                                    </p>
                                  </div>
                                </motion.div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* All Rounder Section */}
                      {selectedPlayers.filter(p => p.role === 'AR').length > 0 && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-center">
                            <h4 className="text-white text-xs uppercase tracking-wider mb-0 px-0 py-0">
                              All-Rounders
                            </h4>
                          </div>
                          <div className="flex items-center justify-center gap-6 flex-wrap">
                            {selectedPlayers.filter(p => p.role === 'AR').map((player, idx) => {
                              return (
                                <motion.div
                                  key={player.id}
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{
                                    delay: idx * 0.1 + 0.4,
                                    type: "spring",
                                    stiffness: 200,
                                    damping: 15
                                  }}
                                  className="relative"
                                >
                                  <div className="flex flex-col items-center gap-1.5">
                                    {/* Player Avatar */}
                                    <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg relative">
                                      <ImageWithFallback
                                        src={player.image}
                                        alt={player.name}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>

                                    {/* Player Name */}
                                    <div className={`px-2.5 py-1 rounded shadow-md ${player.team === selectedPlayers[0]?.team
                                      ? 'bg-white'
                                      : 'bg-gray-800'
                                      }`}>
                                      <p className={`text-[10px] text-center truncate mb-0 max-w-[80px] font-semibold ${player.team === selectedPlayers[0]?.team
                                        ? 'text-black'
                                        : 'text-white'
                                        }`}>
                                        {player.name.split(' ').pop()}
                                      </p>
                                    </div>

                                    {/* Credits */}
                                    <p className="text-white text-[10px] mb-0">
                                      {player.credits} Cr
                                    </p>
                                  </div>
                                </motion.div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Bowler Section */}
                      {selectedPlayers.filter(p => p.role === 'BOWL').length > 0 && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-center">
                            <h4 className="text-white text-xs uppercase tracking-wider mb-0 px-0 py-0">
                              Bowlers
                            </h4>
                          </div>
                          <div className="flex items-center justify-center gap-6 flex-wrap">
                            {selectedPlayers.filter(p => p.role === 'BOWL').map((player, idx) => {
                              return (
                                <motion.div
                                  key={player.id}
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{
                                    delay: idx * 0.1 + 0.6,
                                    type: "spring",
                                    stiffness: 200,
                                    damping: 15
                                  }}
                                  className="relative"
                                >
                                  <div className="flex flex-col items-center gap-1.5">
                                    {/* Player Avatar */}
                                    <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg relative">
                                      <ImageWithFallback
                                        src={player.image}
                                        alt={player.name}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>

                                    {/* Player Name */}
                                    <div className={`px-2.5 py-1 rounded shadow-md ${player.team === selectedPlayers[0]?.team
                                      ? 'bg-white'
                                      : 'bg-gray-800'
                                      }`}>
                                      <p className={`text-[10px] text-center truncate mb-0 max-w-[80px] font-semibold ${player.team === selectedPlayers[0]?.team
                                        ? 'text-black'
                                        : 'text-white'
                                        }`}>
                                        {player.name.split(' ').pop()}
                                      </p>
                                    </div>

                                    {/* Credits */}
                                    <p className="text-white text-[10px] mb-0">
                                      {player.credits} Cr
                                    </p>
                                  </div>
                                </motion.div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Inline Stats */}
      <div className="space-y-2">
      </div>

      {/* Player Stats Modal */}
      <PlayerStatsModal
        player={statsModalPlayer}
        isOpen={isStatsModalOpen}
        onClose={() => {
          setIsStatsModalOpen(false);
          setStatsModalPlayer(null);
        }}
      />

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
              className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#f77f00] rounded-full blur-3xl"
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
                    className="absolute inset-0 rounded-full bg-[#f77f00] blur-md"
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
                Discard Changes?
              </AlertDialogTitle>

              {/* Description */}
              <AlertDialogDescription className="text-center text-white/80 px-2">
                Are you sure you want to exit? All your progress will be lost.
              </AlertDialogDescription>
            </AlertDialogHeader>

            {/* Player Count Badge - Outside of AlertDialogDescription */}
            <motion.div
              initial={{ scale: 0, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="flex items-center justify-center gap-2 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 mx-6"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#fcbf49] to-[#f77f00] flex items-center justify-center shadow-lg shadow-[#fcbf49]/30">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-2xl text-white">
                  {selectedPlayers.length} Player{selectedPlayers.length !== 1 ? 's' : ''}
                </div>
                <div className="text-xs text-white/60">Will be removed</div>
              </div>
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

      {/* Fullscreen Preview Modal */}
      <AnimatePresence>
        {isFullscreenPreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#0f0f1e] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 z-50 bg-gradient-to-b from-[#1a1a2e] to-[#1a1a2e]/95 backdrop-blur-xl border-b border-white/10">
              <div className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-lg">Team Preview</h1>
                    <p className="text-sm text-gray-400 mt-1">
                      {playersCount}/11 Players • {creditsLeft.toFixed(1)} Credits Left
                    </p>
                  </div>
                  <button
                    onClick={() => setIsFullscreenPreview(false)}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Team Count Display */}
                <div className="flex items-center justify-center gap-6 mt-4">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                    <TrendingUp className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-400">{team1Count} from {team1Name}</span>
                  </div>
                  <div className="w-px h-4 bg-white/20"></div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                    <Star className="w-4 h-4 text-[#fcbf49] fill-[#fcbf49]" />
                    <span className="text-sm">{team2Count} from {team2Name}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Cricket Field - Full Screen */}
            <div className="px-6 py-8 max-w-6xl mx-auto">
              <div className="relative rounded-3xl overflow-hidden"
                style={{
                  background: 'radial-gradient(ellipse at center, #1a4d2e 0%, #0f2818 100%)',
                  minHeight: '70vh'
                }}
              >
                {/* Field Lines - Background Layer */}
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

                {/* Players by Role - Sectioned Layout */}
                <div className="relative py-8">
                  <div className="space-y-10 px-8">
                    {/* Wicket Keeper Section */}
                    {selectedPlayers.filter(p => p.role === 'WK').length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-center">
                          <h4 className="text-white text-sm uppercase tracking-wider mb-0 px-0 py-0">
                            Wicket-Keepers
                          </h4>
                        </div>
                        <div className="flex items-center justify-center gap-8">
                          {selectedPlayers.filter(p => p.role === 'WK').map((player, idx) => (
                            <motion.div
                              key={player.id}
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                delay: idx * 0.1,
                                type: "spring",
                                stiffness: 200,
                                damping: 15
                              }}
                              className="relative"
                            >
                              <div className="flex flex-col items-center gap-2">
                                {/* Player Avatar */}
                                <div className="w-20 h-20 rounded-full overflow-hidden shadow-xl relative">
                                  <ImageWithFallback
                                    src={player.image}
                                    alt={player.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>

                                {/* Player Name */}
                                <div className={`px-3 py-1.5 rounded shadow-md ${player.team === selectedPlayers[0]?.team
                                  ? 'bg-white'
                                  : 'bg-gray-800'
                                  }`}>
                                  <p className={`text-black text-xs text-center truncate mb-0 max-w-[80px] font-semibold ${player.team === selectedPlayers[0]?.team
                                    ? 'text-black'
                                    : 'text-white'
                                    }`}>
                                    {player.name.split(' ').pop()}
                                  </p>
                                </div>

                                {/* Credits */}
                                <p className="text-white text-xs mb-0">
                                  {player.credits} Cr
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Batsmen Section */}
                    {selectedPlayers.filter(p => p.role === 'BAT').length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-center">
                          <h4 className="text-white text-sm uppercase tracking-wider mb-0 px-0 py-0">
                            Batters
                          </h4>
                        </div>
                        <div className="flex items-center justify-center gap-8 flex-wrap">
                          {selectedPlayers.filter(p => p.role === 'BAT').map((player, idx) => (
                            <motion.div
                              key={player.id}
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                delay: idx * 0.1 + 0.2,
                                type: "spring",
                                stiffness: 200,
                                damping: 15
                              }}
                              className="relative"
                            >
                              <div className="flex flex-col items-center gap-2">
                                {/* Player Avatar */}
                                <div className="w-20 h-20 rounded-full overflow-hidden shadow-xl relative">
                                  <ImageWithFallback
                                    src={player.image}
                                    alt={player.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>

                                {/* Player Name */}
                                <div className={`px-3 py-1.5 rounded shadow-md ${player.team === selectedPlayers[0]?.team
                                  ? 'bg-white'
                                  : 'bg-gray-800'
                                  }`}>
                                  <p className={`text-black text-xs text-center truncate mb-0 max-w-[80px] font-semibold ${player.team === selectedPlayers[0]?.team
                                    ? 'text-black'
                                    : 'text-white'
                                    }`}>
                                    {player.name.split(' ').pop()}
                                  </p>
                                </div>

                                {/* Credits */}
                                <p className="text-white text-xs mb-0">
                                  {player.credits} Cr
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* All Rounder Section */}
                    {selectedPlayers.filter(p => p.role === 'AR').length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-center">
                          <h4 className="text-white text-sm uppercase tracking-wider mb-0 px-0 py-0">
                            All-Rounders
                          </h4>
                        </div>
                        <div className="flex items-center justify-center gap-8 flex-wrap">
                          {selectedPlayers.filter(p => p.role === 'AR').map((player, idx) => (
                            <motion.div
                              key={player.id}
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                delay: idx * 0.1 + 0.4,
                                type: "spring",
                                stiffness: 200,
                                damping: 15
                              }}
                              className="relative"
                            >
                              <div className="flex flex-col items-center gap-2">
                                {/* Player Avatar */}
                                <div className="w-20 h-20 rounded-full overflow-hidden shadow-xl relative">
                                  <ImageWithFallback
                                    src={player.image}
                                    alt={player.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>

                                {/* Player Name */}
                                <div className={`px-3 py-1.5 rounded shadow-md ${player.team === selectedPlayers[0]?.team
                                  ? 'bg-white'
                                  : 'bg-gray-800'
                                  }`}>
                                  <p className={`text-black text-xs text-center truncate mb-0 max-w-[80px] font-semibold ${player.team === selectedPlayers[0]?.team
                                    ? 'text-black'
                                    : 'text-white'
                                    }`}>
                                    {player.name.split(' ').pop()}
                                  </p>
                                </div>

                                {/* Credits */}
                                <p className="text-white text-xs mb-0">
                                  {player.credits} Cr
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Bowler Section */}
                    {selectedPlayers.filter(p => p.role === 'BOWL').length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-center">
                          <h4 className="text-white text-sm uppercase tracking-wider mb-0 px-0 py-0">
                            Bowlers
                          </h4>
                        </div>
                        <div className="flex items-center justify-center gap-8 flex-wrap">
                          {selectedPlayers.filter(p => p.role === 'BOWL').map((player, idx) => (
                            <motion.div
                              key={player.id}
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                delay: idx * 0.1 + 0.6,
                                type: "spring",
                                stiffness: 200,
                                damping: 15
                              }}
                              className="relative"
                            >
                              <div className="flex flex-col items-center gap-2">
                                {/* Player Avatar */}
                                <div className="w-20 h-20 rounded-full overflow-hidden shadow-xl relative">
                                  <ImageWithFallback
                                    src={player.image}
                                    alt={player.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>

                                {/* Player Name */}
                                <div className={`px-3 py-1.5 rounded shadow-md ${player.team === selectedPlayers[0]?.team
                                  ? 'bg-white'
                                  : 'bg-gray-800'
                                  }`}>
                                  <p className={`text-black text-xs text-center truncate mb-0 max-w-[80px] font-semibold ${player.team === selectedPlayers[0]?.team
                                    ? 'text-black'
                                    : 'text-white'
                                    }`}>
                                    {player.name.split(' ').pop()}
                                  </p>
                                </div>

                                {/* Credits */}
                                <p className="text-white text-xs mb-0">
                                  {player.credits} Cr
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}