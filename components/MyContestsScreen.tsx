import { useState, useMemo } from "react";
import {
  ArrowLeft,
  Trophy,
  Users,
  Eye,
  Crown,
  TrendingUp,
  ChevronRight,
  Target,
  DollarSign,
  TrendingDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { LiveScorecard } from "./LiveScorecard";
import type { Screen } from "../App";
import {
  useMyJoinedLeagues,
  useJoinLeague,
} from "../src/services/match.service";

interface MyContestsScreenProps {
  onNavigate: (screen: Screen, data?: any) => void;
  data?: any;
}

export function MyContestsScreen({ onNavigate, data }: MyContestsScreenProps) {
  const match = data?.match;
  const [activeTab, setActiveTab] = useState<"contests" | "scorecard">(
    "contests",
  );
  const { data: joinedContests = [], isLoading } = useMyJoinedLeagues(
    match?.matchkey,
  );
  const { mutate: joinLeague, isPending: isJoining } = useJoinLeague();
  const matchJoinedContests = joinedContests.filter(
    (jc: any) => jc.matchkey === match?.matchkey,
  );
  const handleJoinContest = (contest: any) => {
    if (!contest?.teamid) {
      alert("No team selected");
      return;
    }

    joinLeague(
      {
        matchkey: match.matchkey,
        challengeid: contest.challengeid,
        teamid: contest.teamid,
        type: contest.multi_entry ? "multiple" : "single",
        times: contest.multi_entry ? contest.times || 1 : 1,
      },
      {
        onSuccess: (res: any) => {
          if (res?.status === true) {
            alert(`Successfully joined ${contest.contest_name}`);
          } else {
            alert(res?.message);
          }
        },
        onError: (err: any) => {
          alert(err?.response?.data?.message);
        },
      },
    );
  };

  // Add demo leaderboard data to contests
  const contestsWithData = useMemo(() => {
    return matchJoinedContests.map((contest: any, index: number) => {
      let currentRank = contest.userrank || 0;
      let projectedWinnings = 0;

      if (match?.status === "live" || match?.status === "completed") {
        projectedWinnings =
          contest.userrank === 1 ? Number(contest.winamount || 0) : 0;
      }

      return {
        // IDs
        contestId: contest.joinid,
        challengeid: contest.challenge_id,

        // Names
        contestName: contest.name,
        teamName: `Team ${contest.userteamnumber}`,

        // Amounts
        entryFee: Number(contest.entryfee || 0),
        firstPrize: `${contest.winamount} USDT`,
        prizePool: `${contest.winamount * contest.totalwinners} USDT`,

        // Spots
        totalSpots: contest.maximum_user,
        spotsLeft: contest.maximum_user - contest.joinedusers,

        // Team
        teamid: contest.teamid,

        // Meta
        joinedAt: new Date().toISOString(),
        multi_entry: contest.multi_entry,

        // Live data
        currentRank,
        projectedWinnings,
      };
    });
  }, [matchJoinedContests, match?.status]);

  // Calculate totals
  const totalContests = contestsWithData.length;
  const totalInvestment = contestsWithData.reduce(
    (sum: number, c: any) => sum + Number(c.entryFee || 0),
    0,
  );

  const totalProfit =
    match?.status === "live" || match?.status === "completed"
      ? contestsWithData.reduce(
          (sum: number, c: any) => sum + (c.projectedWinnings || 0),
          0,
        ) - totalInvestment
      : 0;

  const handleContestClick = (contest: any) => {
    const origin = data?.origin || "myMatches";

    onNavigate("contestDetails", {
      match,
      contest,
      isLive: match?.status === "live",
      isCompleted: match?.status === "completed",
      origin,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] flex flex-col">
      {/* Premium Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-[#e63946]/20 via-[#f77f00]/15 to-transparent rounded-full blur-[100px] animate-pulse-soft"></div>
        <div
          className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-bl from-[#fcbf49]/20 via-purple-500/10 to-transparent rounded-full blur-[90px] animate-pulse-soft"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      {/* Premium Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-50 backdrop-blur-2xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] border-b border-white/10 shadow-2xl"
      >
        <div className="relative overflow-hidden">
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-700"></div>

          {/* Top Bar */}
          <div className="relative px-5 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    // Check where we came from and navigate back accordingly
                    const origin =
                      data?.origin || data?.returnTo || "myMatches";
                    if (origin === "contests" && match) {
                      // Return to contests screen with the original match data
                      onNavigate("contests", { match });
                    } else {
                      // Return to my matches (which will then go to home)
                      onNavigate("myMatches");
                    }
                  }}
                  className="w-11 h-11 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl flex items-center justify-center hover:from-white/20 hover:to-white/10 border border-white/20 transition-all shadow-lg"
                >
                  <ArrowLeft className="w-5 h-5 text-white" />
                </motion.button>

                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#fcbf49] to-[#f77f00] flex items-center justify-center shadow-lg">
                    <Trophy className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-white mb-0 text-lg">My Contests</h2>
                </div>
              </div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl rounded-xl border border-white/20 shadow-lg"
              >
                <span className="text-white">
                  {contestsWithData.length} Joined
                </span>
              </motion.div>
            </div>
          </div>

          {/* Compact Match Info Card */}
          <div className="relative px-5 pb-2.5">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative overflow-hidden rounded-xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-lg hover:shadow-[#e63946]/20 transition-all duration-300"
            >
              {/* Decorative top accent */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fcbf49]/40 to-transparent"></div>

              <div className="relative p-2.5">
                {/* Compact Header - Tournament and Status in one line */}
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <div className="w-1 h-1 rounded-full bg-[#fcbf49]/60"></div>
                    <span className="text-xs text-white/60 tracking-wide truncate max-w-[180px]">
                      {match?.tournament || "Tournament"}
                    </span>
                  </div>
                  {match?.status === "live" && (
                    <div className="flex items-center gap-1 px-1.5 py-0.5 bg-red-500/20 rounded-md border border-red-500/30">
                      <div className="w-1 h-1 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
                      <span className="text-xs text-red-400">LIVE</span>
                    </div>
                  )}
                </div>

                {/* Ultra Compact Teams Layout */}
                <div className="flex items-center gap-1.5">
                  {/* Team 1 - Minimalist */}
                  <div className="flex items-center gap-1.5 flex-1 min-w-0 px-2 py-1 bg-white/5 rounded-lg border border-white/10">
                    {/* <span className="text-base flex-shrink-0">{match?.team1?.flag}</span> */}
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs mb-0 truncate">
                        {match?.team1?.name || "T1"}
                      </p>
                      {match?.team1?.score && (
                        <p className="text-xs text-[#fcbf49] mb-0">
                          {match.team1.score}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Compact VS Badge */}
                  <div className="relative flex-shrink-0">
                    <div className="w-6 h-6 rotate-45 bg-gradient-to-br from-[#e63946] to-[#c52a36] rounded-md shadow-md shadow-[#e63946]/30 flex items-center justify-center">
                      <span className="text-xs text-white -rotate-45">vs</span>
                    </div>
                  </div>

                  {/* Team 2 - Minimalist */}
                  <div className="flex items-center gap-1.5 flex-1 min-w-0 px-2 py-1 bg-white/5 rounded-lg border border-white/10">
                    <div className="flex-1 min-w-0 text-right">
                      <p className="text-white text-xs mb-0 truncate">
                        {match?.team2?.name || "T2"}
                      </p>
                      {match?.team2?.score && (
                        <p className="text-xs text-[#fcbf49] mb-0">
                          {match.team2.score}
                        </p>
                      )}
                    </div>
                    {/* <span className="text-base flex-shrink-0">{match?.team2?.flag}</span> */}
                  </div>
                </div>

                {/* Compact Match Status & Over Info */}
                {(match?.matchStatus || match?.currentOver) && (
                  <div className="mt-1.5 flex items-center justify-center gap-2">
                    {match?.matchStatus && (
                      <p className="text-xs text-white/60 mb-0 truncate flex-1 text-center">
                        {match.matchStatus}
                      </p>
                    )}
                    {match?.currentOver && (
                      <span className="px-1.5 py-0.5 bg-white/10 rounded text-xs text-white/70 whitespace-nowrap border border-white/10">
                        {match.currentOver}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Contest Summary Card */}
          {contestsWithData.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="relative px-5 pb-4"
            >
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-r from-[#fcbf49]/10 via-transparent to-[#e63946]/10"></div>

                <div className="relative p-3">
                  <div
                    className={`grid ${match?.status === "upcoming" ? "grid-cols-2" : "grid-cols-3"} gap-3`}
                  >
                    {/* Total Contests */}
                    <div className="flex flex-col items-center">
                      <div className="flex items-center gap-1 mb-1">
                        <Trophy className="w-3.5 h-3.5 text-[#fcbf49]" />
                        <span className="text-xs text-white/60">Contests</span>
                      </div>
                      <span className="text-white">{totalContests}</span>
                    </div>

                    {/* Total Investment */}
                    <div
                      className={`flex flex-col items-center ${match?.status === "upcoming" ? "" : "border-x"} border-white/10`}
                    >
                      <div className="flex items-center gap-1 mb-1">
                        <DollarSign className="w-3.5 h-3.5 text-blue-400" />
                        <span className="text-xs text-white/60">Invested</span>
                      </div>
                      <span className="text-white">
                        {Math.floor(totalInvestment)} USDT
                      </span>
                    </div>

                    {/* Profit/Loss - Only for live/completed matches */}
                    {(match?.status === "live" ||
                      match?.status === "completed") && (
                      <div className="flex flex-col items-center">
                        <div className="flex items-center gap-1 mb-1">
                          {totalProfit >= 0 ? (
                            <TrendingUp className="w-3.5 h-3.5 text-green-400" />
                          ) : (
                            <TrendingDown className="w-3.5 h-3.5 text-red-400" />
                          )}
                          <span className="text-xs text-white/60">P/L</span>
                        </div>
                        <span
                          className={
                            totalProfit >= 0 ? "text-green-400" : "text-red-400"
                          }
                        >
                          {totalProfit >= 0 ? "+" : ""}
                          {Math.floor(totalProfit)} USDT
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Tabs Navigation */}
          <div className="relative px-5">
            <div className="flex gap-2 bg-white/5 backdrop-blur-xl rounded-xl p-1 border border-white/10">
              <button
                onClick={() => setActiveTab("contests")}
                className={`flex-1 py-2 rounded-lg transition-all text-center ${
                  activeTab === "contests"
                    ? "bg-gradient-to-r from-[#f77f00] to-[#fcbf49] text-white shadow-lg shadow-[#f77f00]/30"
                    : "text-white/60 hover:text-white/80"
                }`}
              >
                <span className="text-sm">My Contests</span>
              </button>
              <button
                onClick={() => setActiveTab("scorecard")}
                className={`flex-1 py-2 rounded-lg transition-all text-center ${
                  activeTab === "scorecard"
                    ? "bg-gradient-to-r from-[#f77f00] to-[#fcbf49] text-white shadow-lg shadow-[#f77f00]/30"
                    : "text-white/60 hover:text-white/80"
                }`}
              >
                <span className="text-sm">Scorecard</span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="relative flex-1 overflow-y-auto pb-6">
        <AnimatePresence mode="wait">
          {activeTab === "contests" ? (
            <motion.div
              key="contests"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              {contestsWithData.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-20 px-4"
                >
                  <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl flex items-center justify-center mb-6 border border-white/20">
                    <Trophy className="w-12 h-12 text-white/40" />
                  </div>
                  <h3 className="text-white mb-2">No Contests Joined Yet</h3>
                  <p className="text-white/60 text-center mb-6">
                    Join contests to see them here
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onNavigate("contests", { match })}
                    className="px-6 py-3 bg-gradient-to-r from-[#e63946] to-[#c52a36] text-white rounded-xl shadow-lg shadow-[#e63946]/30 hover:shadow-xl hover:shadow-[#e63946]/40 transition-all"
                  >
                    Browse Contests
                  </motion.button>
                </motion.div>
              ) : (
                <div className="p-5 space-y-4">
                  {contestsWithData.map((contest: any, idx: number) => (
                    <motion.div
                      key={`${contest.contestId}-${contest.joinedAt}-${idx}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      whileHover={{ scale: 1.02, y: -2 }}
                      onClick={() => handleContestClick(contest)}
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
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="text-white mb-0">
                                  {contest.contestName}
                                </h4>
                                {contest.entryFee === 0 && (
                                  <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                                    FREE
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <Users className="w-3.5 h-3.5 text-white/60" />
                                <p className="text-xs text-white/60 mb-0">
                                  Team: {contest.teamName}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-col items-end gap-1">
                              {contest.entryFee > 0 && (
                                <span className="px-3 py-1 bg-gradient-to-r from-[#06d6a0]/20 to-[#06d6a0]/10 text-[#06d6a0] rounded-full border border-[#06d6a0]/30 shadow-lg">
                                  {contest.entryFee} USDT
                                </span>
                              )}
                              <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-white/80 transition-colors" />
                            </div>
                          </div>

                          {/* Stats Grid */}
                          <div className="grid grid-cols-3 gap-3 mb-4">
                            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-2 border border-white/10">
                              <div className="flex items-center gap-1.5 mb-1">
                                <Trophy className="w-3.5 h-3.5 text-[#fcbf49]" />
                                <p className="text-xs text-white/60 mb-0">
                                  Prize Pool
                                </p>
                              </div>
                              <p className="text-white mb-0 whitespace-nowrap text-sm font-medium">
                                {contest.prizePool}
                              </p>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-2 border border-white/10">
                              <div className="flex items-center gap-1.5 mb-1">
                                <Crown className="w-3.5 h-3.5 text-[#e63946]" />
                                <p className="text-xs text-white/60 mb-0">
                                  1st Prize
                                </p>
                              </div>
                              <p className="text-white mb-0 whitespace-nowrap text-sm font-medium">
                                {contest.firstPrize}
                              </p>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-2 border border-white/10">
                              <div className="flex items-center gap-1.5 mb-1">
                                <Users className="w-3.5 h-3.5 text-white/60" />
                                <p className="text-xs text-white/60 mb-0">
                                  Spots
                                </p>
                              </div>
                              <p className="text-white mb-0 whitespace-nowrap text-sm font-medium">
                                {contest.totalSpots - contest.spotsLeft}/
                                {contest.totalSpots}
                              </p>
                            </div>
                          </div>

                          {/* Live Rank & Winnings (for live/completed matches) */}
                          {(match?.status === "live" ||
                            match?.status === "completed") && (
                            <div className="pt-4 border-t border-white/10">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div className="flex items-center gap-2">
                                    <Target className="w-4 h-4 text-[#fcbf49]" />
                                    <div>
                                      <p className="text-xs text-white/60 mb-0">
                                        Current Rank
                                      </p>
                                      <p className="text-white mb-0">
                                        #{contest.currentRank}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="w-px h-8 bg-white/10"></div>
                                  <div>
                                    <p className="text-xs text-white/60 mb-0">
                                      {match?.status === "completed"
                                        ? "Winnings"
                                        : "Projected"}
                                    </p>
                                    <p
                                      className={`mb-0 ${contest.projectedWinnings > 0 ? "text-green-400" : "text-white/80"}`}
                                    >
                                      {contest.projectedWinnings > 0
                                        ? `${Math.floor(contest.projectedWinnings)} USDT`
                                        : "0 USDT"}
                                    </p>
                                  </div>
                                </div>

                                <motion.div
                                  whileHover={{ scale: 1.1 }}
                                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#e63946] to-[#c52a36] flex items-center justify-center shadow-lg shadow-[#e63946]/30"
                                >
                                  <Eye className="w-5 h-5 text-white" />
                                </motion.div>
                              </div>
                            </div>
                          )}

                          {/* Upcoming contest footer */}
                          {match?.status === "upcoming" && (
                            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></div>
                                <span className="text-xs text-white/60">
                                  Active • Joined{" "}
                                  {new Date(
                                    contest.joinedAt,
                                  ).toLocaleDateString()}
                                </span>
                              </div>
                              <div className="flex items-center gap-1 text-white/60">
                                <span className="text-xs">View Details</span>
                                <ChevronRight className="w-4 h-4" />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Premium glow effect on hover */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#e63946]/0 via-[#fcbf49]/0 to-[#e63946]/0 group-hover:from-[#e63946]/20 group-hover:via-[#fcbf49]/20 group-hover:to-[#e63946]/20 blur-xl -z-10 transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="scorecard"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <LiveScorecard match={match} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
