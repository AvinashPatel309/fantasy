import React, { useState } from "react";
import {
  ArrowLeft,
  Crown,
  Star,
  Check,
  Eye,
  Save,
  Sparkles,
  Trophy,
  Zap,
  TrendingUp,
  Shield,
  AlertTriangle,
  Trash2,
  X,
  Users,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet";
import {
  useCreateMyTeam,
  useMyTeam,
} from "../src/services/match.service";
import { Player } from "../src/types/player";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";

interface MatchTeam {
  name: string;
}

interface MatchInfo {
  matchkey: string;
  team1: string;
  team2: string;
  timeRemaining: string;
}

interface EditTeam {
  teamnumber: number;
}

interface SelectedPlayersTableScreenProps {
  selectedPlayers: Player[];
  onBack: () => void;
  onContinue: (captain: Player, viceCaptain: Player) => void;
  match: any;
  contest?: any;
  initialCaptain?: Player | null;
  initialViceCaptain?: Player | null;
  isEditing?: boolean;
  editTeam?: EditTeam | null;
}

export function SelectedPlayersTableScreen({
  selectedPlayers,
  onBack,
  onContinue,
  match,
  contest,
  initialCaptain = null,
  initialViceCaptain = null,
  isEditing = false,
  editTeam = null,
}: SelectedPlayersTableScreenProps) {
  const [captain, setCaptain] = useState<Player | null>(initialCaptain);
  const [viceCaptain, setViceCaptain] = useState<Player | null>(
    initialViceCaptain
  );
  const [showPreview, setShowPreview] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const { mutate: createTeam } = useCreateMyTeam();

  const { data: joinedTeams = [] } = useMyTeam(match?.matchkey!);

  const canContinue = Boolean(captain && viceCaptain);

  const handleBackClick = () => {
    if (captain || viceCaptain) setShowExitConfirm(true);
    else onBack();
  };

  const handleConfirmExit = () => {
    setShowExitConfirm(false);
    onBack();
  };

  // Extract team names from match object (handles both string and object formats)
  const team1Name =
    typeof match.team1 === "string"
      ? match.team1
      : (match.team1 as any)?.name || "Team 1";
  const team2Name =
    typeof match.team2 === "string"
      ? match.team2
      : (match.team2 as any)?.name || "Team 2";

  const handlePlayerClick = (player: Player) => {
    if (!captain) {
      setCaptain(player);
      toast.success(`${player.name} selected as Captain 👑`);
      return;
    }

    if (captain.id === player.id) {
      setCaptain(null);
      return;
    }

    if (!viceCaptain) {
      setViceCaptain(player);
      toast.success(`${player.name} selected as Vice-Captain ⭐`);
      return;
    }

    if (viceCaptain.id === player.id) {
      setViceCaptain(null);
      return;
    }

    setViceCaptain(player);
  };

  const handleSaveTeam = () => {
    if (!captain || !viceCaptain) {
      toast.error("Select Captain & Vice-Captain");
      return;
    }

    if (captain.id === viceCaptain.id) {
      toast.error("Captain and Vice-Captain must be different");
      return;
    }

    const getNextTeamNumber = () => {
      if (!Array.isArray(joinedTeams) || joinedTeams.length === 0) return 1;

      const nums = joinedTeams
        .map((t: any) => Number(t.teamnumber))
        .filter((n) => !isNaN(n));

      return nums.length ? Math.max(...nums) + 1 : 1;
    };
    console.log("editTeam", editTeam, isEditing)
    const teamnumber = isEditing
      ? Number(editTeam?.teamnumber)
      : getNextTeamNumber();

    const payload = {
      matchkey: match.matchkey,
      teamnumber: teamnumber,
      players: selectedPlayers.map((p) => p.id).join(","),
      captain: captain.id,
      vicecaptain: viceCaptain.id,
    };

    createTeam(payload, {
      onSuccess: (response: any) => {
        if (Array.isArray(response) && response[0]?.status === "match closed") {
          toast.error("Match is closed. You cannot create a team now");
          return;
        }
        toast.success(isEditing ? "Team updated" : "Team created");
        onContinue(captain!, viceCaptain!);
      },
      onError: (error: any) => {
        toast.error(
          error?.response?.data?.message || "Failed to save team"
        );
      },
    });
  };

  const getRoleBadgeColor = (role: string) => {
    const colors = {
      WK: "bg-purple-500/20 text-purple-300 border-purple-500/30",
      BAT: "bg-blue-500/20 text-blue-300 border-blue-500/30",
      AR: "bg-orange-500/20 text-orange-300 border-orange-500/30",
      BOWL: "bg-green-500/20 text-green-300 border-green-500/30",
    };
    return colors[role as keyof typeof colors] || colors.BAT;
  };

  const getRoleIcon = (role: string) => {
    const icons = {
      WK: Shield,
      BAT: Zap,
      AR: Sparkles,
      BOWL: TrendingUp,
    };
    return icons[role as keyof typeof icons] || Zap;
  };

  const getRoleGradient = (role: string) => {
    const gradients = {
      WK: "from-purple-500/20 to-purple-600/20",
      BAT: "from-blue-500/20 to-blue-600/20",
      AR: "from-orange-500/20 to-orange-600/20",
      BOWL: "from-green-500/20 to-green-600/20",
    };
    return gradients[role as keyof typeof gradients] || gradients.BAT;
  };

  const getTeamColors = (team: string) => {
    return team === team1Name ? "text-[#06d6a0]" : "text-[#fcbf49]";
  };

  // Group players by role
  const groupedPlayers = {
    WK: selectedPlayers.filter((p) => p.role === "WK"),
    BAT: selectedPlayers.filter((p) => p.role === "BAT"),
    AR: selectedPlayers.filter((p) => p.role === "AR"),
    BOWL: selectedPlayers.filter((p) => p.role === "BOWL"),
  };

  const totalCredits = selectedPlayers.reduce((sum, p) => sum + p.credits, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.03, 0.05, 0.03],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-[#e63946]/10 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
            opacity: [0.05, 0.03, 0.05],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-[#f77f00]/10 to-transparent rounded-full blur-3xl"
        />
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-40 backdrop-blur-xl bg-[#0f0f1e]/80 border-b border-white/10"
      >
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <motion.button
              whileHover={{ scale: 1.05, x: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBackClick}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm">Back</span>
            </motion.button>
            <div className="text-center flex-1">
              <h1 className="text-lg mb-1 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
                Choose Captain & Vice-Captain
              </h1>
              <p className="text-xs text-gray-400">
                {team1Name} vs {team2Name}
              </p>
            </div>
            <div className="w-20" /> {/* Spacer for alignment */}
          </div>

          {/* Progress Indicators */}
          <div className="flex gap-3 items-center justify-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${captain
                ? "bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border-yellow-500/50"
                : "bg-white/5 border-white/20"
                }`}
            >
              <Crown
                className={`w-4 h-4 ${captain ? "text-yellow-400" : "text-gray-500"}`}
              />
              <span className="text-xs">
                {captain ? "Captain Selected" : "Choose Captain"}
              </span>
              {captain && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-2 h-2 rounded-full bg-yellow-400"
                />
              )}
            </motion.div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${viceCaptain
                ? "bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-500/50"
                : "bg-white/5 border-white/20"
                }`}
            >
              <Star
                className={`w-4 h-4 ${viceCaptain ? "text-blue-400" : "text-gray-500"}`}
              />
              <span className="text-xs">
                {viceCaptain ? "Vice-Captain Selected" : "Choose VC"}
              </span>
              {viceCaptain && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-2 h-2 rounded-full bg-blue-400"
                />
              )}
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Instructions Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mx-4 mt-4 p-4 rounded-2xl bg-gradient-to-r from-[#e63946]/10 via-[#f77f00]/10 to-[#fcbf49]/10 border border-white/10 backdrop-blur-sm"
      >
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-[#e63946] to-[#f77f00] flex-shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm mb-1">Boost Your Points!</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Captain gets{" "}
              <span className="text-yellow-400 font-semibold">2x</span> points •
              Vice-Captain gets{" "}
              <span className="text-blue-400 font-semibold">1.5x</span> points
            </p>
          </div>
        </div>
      </motion.div>

      {/* Players List */}
      <div className="px-4 pt-4 pb-32 space-y-6">
        {(["WK", "BAT", "AR", "BOWL"] as const).map((role, roleIndex) => {
          const rolePlayers = groupedPlayers[role];
          if (rolePlayers.length === 0) return null;

          const roleNames = {
            WK: "Wicket-Keepers",
            BAT: "Batsmen",
            AR: "All-Rounders",
            BOWL: "Bowlers",
          };

          const RoleIcon = getRoleIcon(role);

          return (
            <motion.div
              key={role}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 + roleIndex * 0.1 }}
            >
              {/* Role Header */}
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`p-2 rounded-xl bg-gradient-to-br ${getRoleGradient(role)} border border-white/10`}
                >
                  <RoleIcon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm">{roleNames[role]}</h3>
                  <p className="text-xs text-gray-500">
                    {rolePlayers.length} Player
                    {rolePlayers.length > 1 ? "s" : ""}
                  </p>
                </div>
              </div>

              {/* Players */}
              <div className="space-y-2">
                {rolePlayers.map((player, playerIndex) => {
                  const isCaptain = captain?.id === player.id;
                  const isViceCaptain = viceCaptain?.id === player.id;
                  const isSelected = isCaptain || isViceCaptain;

                  return (
                    <motion.div
                      key={player.id}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{
                        delay: 0.4 + roleIndex * 0.1 + playerIndex * 0.05,
                      }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handlePlayerClick(player)}
                      className="relative cursor-pointer"
                    >
                      {/* Background Glow for Selected */}
                      {isSelected && (
                        <motion.div
                          layoutId={isCaptain ? "captain-glow" : "vc-glow"}
                          className={`absolute inset-0 rounded-2xl blur-xl ${isCaptain
                            ? "bg-gradient-to-r from-yellow-500/30 to-amber-500/30"
                            : "bg-gradient-to-r from-blue-500/30 to-cyan-500/30"
                            }`}
                        />
                      )}

                      {/* Player Card */}
                      <div
                        className={`relative rounded-2xl p-4 transition-all ${isSelected
                          ? isCaptain
                            ? "bg-gradient-to-r from-yellow-500/10 via-amber-500/10 to-yellow-500/10 border-2 border-yellow-500/50"
                            : "bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-blue-500/10 border-2 border-blue-500/50"
                          : "bg-white/5 border border-white/10 hover:bg-white/10"
                          }`}
                      >
                        <div className="flex items-center gap-4">
                          {/* Player Image with Badge */}
                          <div className="relative">
                            <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-white/10 to-white/5 border border-white/20">
                              <ImageWithFallback
                                src={player.image}
                                alt={player.name}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            {/* Captain/VC Badge */}
                            <AnimatePresence>
                              {isCaptain && (
                                <motion.div
                                  initial={{ scale: 0, rotate: -180 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  exit={{ scale: 0, rotate: 180 }}
                                  className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center border-2 border-[#0f0f1e] shadow-lg shadow-yellow-500/50"
                                >
                                  <Crown className="w-4 h-4 text-white" />
                                </motion.div>
                              )}
                              {isViceCaptain && (
                                <motion.div
                                  initial={{ scale: 0, rotate: -180 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  exit={{ scale: 0, rotate: 180 }}
                                  className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center border-2 border-[#0f0f1e] shadow-lg shadow-blue-500/50"
                                >
                                  <Star className="w-4 h-4 text-white" />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* Player Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div className="flex-1 min-w-0">
                                <h4 className="truncate mb-1">{player.name}</h4>
                                <div className="flex items-center gap-2 text-xs">
                                  <span
                                    className={`${getTeamColors(player.team)} font-semibold`}
                                  >
                                    {player.team}
                                  </span>
                                  <span className="text-gray-500">•</span>
                                  <span
                                    className={`px-2 py-0.5 rounded-full border text-xs ${getRoleBadgeColor(player.role)}`}
                                  >
                                    {player.role}
                                  </span>
                                </div>
                              </div>

                              {/* Points Multiplier */}
                              <AnimatePresence>
                                {isCaptain && (
                                  <motion.div
                                    initial={{ scale: 0, x: 20 }}
                                    animate={{ scale: 1, x: 0 }}
                                    exit={{ scale: 0, x: 20 }}
                                    className="px-3 py-1 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 text-white text-xs flex items-center gap-1"
                                  >
                                    <Zap className="w-3 h-3" />
                                    2x
                                  </motion.div>
                                )}
                                {isViceCaptain && (
                                  <motion.div
                                    initial={{ scale: 0, x: 20 }}
                                    animate={{ scale: 1, x: 0 }}
                                    exit={{ scale: 0, x: 20 }}
                                    className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-400 to-cyan-500 text-white text-xs flex items-center gap-1"
                                  >
                                    <Zap className="w-3 h-3" />
                                    1.5x
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>

                            {/* Stats */}
                            <div className="flex items-center gap-4 text-xs">
                              <div className="flex items-center gap-1">
                                <TrendingUp className="w-3.5 h-3.5 text-green-400" />
                                <span className="text-gray-400">
                                  {player.points} pts
                                </span>
                              </div>
                              <div className="flex items-center gap-1">
                                <span className="text-gray-400">
                                  {player.credits} Cr
                                </span>
                              </div>
                              <div className="flex items-center gap-1">
                                <span className="text-gray-500">
                                  {player.selectedBy}% sel
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Selection Indicator */}
                          <div className="flex-shrink-0">
                            <div
                              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${isSelected
                                ? isCaptain
                                  ? "border-yellow-400 bg-yellow-400"
                                  : "border-blue-400 bg-blue-400"
                                : "border-white/30 bg-transparent"
                                }`}
                            >
                              <AnimatePresence>
                                {isSelected && (
                                  <motion.div
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    exit={{ scale: 0, rotate: 180 }}
                                  >
                                    <Check className="w-5 h-5 text-white" />
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Fixed Bottom Buttons */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0f0f1e] via-[#0f0f1e] to-transparent backdrop-blur-xl border-t border-white/10"
      >
        <div className="flex gap-3">
          {/* Preview Button */}
          <motion.button
            whileHover={{ scale: canContinue ? 1.02 : 1 }}
            whileTap={{ scale: canContinue ? 0.98 : 1 }}
            onClick={() => canContinue && setShowPreview(true)}
            disabled={!canContinue}
            className={`flex-1 py-4 rounded-2xl transition-all flex items-center justify-center gap-2 ${canContinue
              ? "bg-white/10 border border-white/20 hover:bg-white/15 backdrop-blur-sm shadow-lg"
              : "bg-white/5 text-gray-500 cursor-not-allowed border border-white/10"
              }`}
          >
            <Eye className="w-5 h-5" />
            <span>Preview</span>
          </motion.button>

          {/* Save Button */}
          <motion.button
            whileHover={{ scale: canContinue ? 1.02 : 1 }}
            whileTap={{ scale: canContinue ? 0.98 : 1 }}
            onClick={handleSaveTeam}
            disabled={!canContinue}
            className={`flex-1 py-4 rounded-2xl transition-all flex items-center justify-center gap-2 relative overflow-hidden ${canContinue
              ? "bg-gradient-to-r from-[#009C1A] to-[#007A15] border border-[#009C1A]/30 shadow-lg shadow-[#009C1A]/20 hover:shadow-xl"
              : "bg-white/5 text-gray-500 cursor-not-allowed"
              }`}
          >
            {canContinue && (
              <motion.div
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
            )}
            <Save className="w-5 h-5 relative z-10" />
            <span className="relative z-10">
              {isEditing ? "Update Team" : "Save Team"}
            </span>
          </motion.button>
        </div>
        {!canContinue && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-xs text-gray-400 mt-2"
          >
            Select both Captain and Vice-Captain to continue
          </motion.p>
        )}
      </motion.div>

      {/* Preview Sheet */}
      <Sheet open={showPreview} onOpenChange={setShowPreview}>
        <SheetContent
          side="bottom"
          className="h-[90vh] bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] text-white border-t border-white/10"
        >
          <SheetHeader className="border-b border-white/10 pb-4">
            <SheetTitle className="text-white text-center flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-[#fcbf49]" />
              Team Preview
            </SheetTitle>
            <SheetDescription className="text-white/60 text-center">
              Review your team lineup and captain choices
            </SheetDescription>
          </SheetHeader>

          <div className="overflow-y-auto h-full pb-32 mt-4">
            {/* Team Summary Card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-gradient-to-br from-[#e63946]/20 via-[#f77f00]/20 to-[#fcbf49]/20 rounded-2xl p-5 border border-white/10 mb-4 relative overflow-hidden"
            >
              {/* Animated Background */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.2, 0.1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 bg-gradient-to-br from-[#e63946] to-[#f77f00] blur-3xl"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-[#e63946] to-[#f77f00]">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg">Team 1</h3>
                  </div>
                  <div className="text-sm text-gray-300 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
                    11 Players
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                    <p className="text-xs text-gray-400 mb-1">Total Credits</p>
                    <p className="text-xl bg-gradient-to-r from-[#06d6a0] to-[#00b894] bg-clip-text text-transparent">
                      {totalCredits} Cr
                    </p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                    <p className="text-xs text-gray-400 mb-1">Formation</p>
                    <p className="text-xs">
                      {groupedPlayers.WK.length}-{groupedPlayers.BAT.length}-
                      {groupedPlayers.AR.length}-{groupedPlayers.BOWL.length}
                    </p>
                  </div>
                </div>

                {/* Captain & Vice-Captain */}
                <div className="grid grid-cols-2 gap-3">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-gradient-to-br from-yellow-500/20 to-amber-500/20 border border-yellow-500/30 rounded-xl p-3 backdrop-blur-sm"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Crown className="w-4 h-4 text-yellow-400" />
                      <span className="text-xs text-yellow-400">
                        Captain (2x)
                      </span>
                    </div>
                    <p className="text-sm truncate">{captain?.name}</p>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-xl p-3 backdrop-blur-sm"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="w-4 h-4 text-blue-400" />
                      <span className="text-xs text-blue-400">
                        Vice-Captain (1.5x)
                      </span>
                    </div>
                    <p className="text-sm truncate">{viceCaptain?.name}</p>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Players List by Role */}
            <div className="space-y-4">
              {(["WK", "BAT", "AR", "BOWL"] as const).map((role, index) => {
                const rolePlayers = groupedPlayers[role];
                if (rolePlayers.length === 0) return null;

                const roleNames = {
                  WK: "Wicket-Keepers",
                  BAT: "Batsmen",
                  AR: "All-Rounders",
                  BOWL: "Bowlers",
                };

                const RoleIcon = getRoleIcon(role);

                return (
                  <motion.div
                    key={role}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center gap-2 mb-3 px-2">
                      <div
                        className={`p-1.5 rounded-lg bg-gradient-to-br ${getRoleGradient(role)}`}
                      >
                        <RoleIcon className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm text-gray-400">
                        {roleNames[role]} ({rolePlayers.length})
                      </h4>
                    </div>
                    <div className="space-y-2">
                      {rolePlayers.map((player, pIndex) => {
                        const isCaptain = captain?.id === player.id;
                        const isViceCaptain = viceCaptain?.id === player.id;

                        return (
                          <motion.div
                            key={player.id}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: index * 0.1 + pIndex * 0.05 }}
                            whileHover={{ x: 5 }}
                            className="bg-white/5 border border-white/10 rounded-xl p-3 backdrop-blur-sm hover:bg-white/10 transition-all"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-xl overflow-hidden bg-white/10 flex-shrink-0 relative">
                                <ImageWithFallback
                                  src={player.image}
                                  alt={player.name}
                                  className="w-full h-full object-cover"
                                />
                                {(isCaptain || isViceCaptain) && (
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <p className="truncate text-sm">
                                    {player.name}
                                  </p>
                                  {isCaptain && (
                                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-yellow-500/30 to-amber-500/30 border border-yellow-500/50 text-yellow-400 text-xs flex-shrink-0">
                                      <Crown className="w-3 h-3" />C
                                    </span>
                                  )}
                                  {isViceCaptain && (
                                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-blue-500/30 to-cyan-500/30 border border-blue-500/50 text-blue-400 text-xs flex-shrink-0">
                                      <Star className="w-3 h-3" />
                                      VC
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-2 text-xs text-gray-400">
                                  <span className={getTeamColors(player.team)}>
                                    {player.team}
                                  </span>
                                  <span>•</span>
                                  <span>{player.points} pts</span>
                                  <span>•</span>
                                  <span>{player.credits} Cr</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Fixed Bottom Save Button in Preview */}
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0f0f1e] via-[#0f0f1e] to-transparent backdrop-blur-xl border-t border-white/10">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setShowPreview(false);
                handleSaveTeam();
              }}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#009C1A] to-[#007A15] shadow-lg shadow-[#009C1A]/50 hover:shadow-xl transition-all flex items-center justify-center gap-2 relative overflow-hidden"
            >
              <motion.div
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <Save className="w-5 h-5 relative z-10" />
              <span className="relative z-10">
                {isEditing ? "Update Team" : "Save Team"}
              </span>
            </motion.button>
          </div>
        </SheetContent>
      </Sheet>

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
                ease: "easeInOut",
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
                delay: 0.5,
              }}
              className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#fcbf49] rounded-full blur-3xl"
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
                  damping: 15,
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
                      ease: "easeOut",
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
                      delay: 0.3,
                    }}
                    className="absolute inset-0 rounded-full bg-[#fcbf49] blur-md"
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
                          repeatDelay: 2,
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
                Discard Selection?
              </AlertDialogTitle>

              {/* Description */}
              <AlertDialogDescription className="text-center text-white/80 px-2">
                Are you sure you want to exit? Your leadership selection will be
                lost.
              </AlertDialogDescription>
            </AlertDialogHeader>

            {/* Selection Status - Outside of AlertDialogDescription */}
            <motion.div
              initial={{ scale: 0, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="space-y-2 mx-6"
            >
              {captain && (
                <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-[#fcbf49]/20 to-[#f77f00]/20 backdrop-blur-sm border border-[#fcbf49]/30">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#fcbf49] to-[#f77f00] flex items-center justify-center shadow-lg shadow-[#fcbf49]/30">
                    <Crown className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left flex-1">
                    <div className="text-sm text-[#fcbf49]">Captain</div>
                    <div className="text-xs text-white/80">{captain.name}</div>
                  </div>
                </div>
              )}
              {viceCaptain && (
                <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-500/30">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                    <Star className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left flex-1">
                    <div className="text-sm text-purple-300">Vice Captain</div>
                    <div className="text-xs text-white/80">
                      {viceCaptain.name}
                    </div>
                  </div>
                </div>
              )}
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
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </AlertDialogAction>
            </AlertDialogFooter>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}