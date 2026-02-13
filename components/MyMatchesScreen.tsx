import { useState, useEffect, useMemo } from "react";
import {
  ArrowLeft,
  Trophy,
  Clock,
  ChevronRight,
  Zap,
  TrendingUp,
  TrendingDown,
  Target,
  Activity,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Screen } from "../App";
import {
  useJoinedmatches,
  useMatchList,
  useMyJoinedLeagues,
} from "../src/services/match.service";

/* TYPES */

interface JoinedContest {
  matchkey: string;
  team1display: string;
  team2display: string;
  team1fullname: string;
  team2fullname: string;
  start_date: string;
  timeRmg: number;
  status: string; // "opened" | "closed"
  launch_status: string; // "launched"
  final_status: string; // "pending"
  series_name: string;
  team1logo: string;
  team2logo: string;
  available_status: number;
  totalJoinedContest: number;
  totalJoinedTeams: number;
}

interface Match {
  id: number;
  tournament: string; // "seriesname" in new JSON
  matchkey: string;
  team1?: { name: string; fullName: string; flag: string; score?: string };
  team2?: { name: string; fullName: string; flag: string; score?: string };
  timeRemaining?: string;
  startTime: string; // "time_start"
  prizePool?: string;
  hasGiveaway?: boolean;
  status: "upcoming" | "live" | "completed";
  currentOver?: string;
  matchStatus?: string;
  investment?: number;
  currentProfit?: number;
  finalProfit?: number;
  matchopenstatus?: string; // "opened" | "live" | "closed"

  // New fields from JSON
  name?: string;
  seriesname?: string;
  team1name?: string;
  team2name?: string;
  team1logo?: string;
  team2logo?: string;
  totalWinAmount?: number;
  time_start?: string;
  timedifference?: number;
}

interface MyMatchesScreenProps {
  onNavigate: (screen: Screen, data?: any) => void;
}

type TabType = "upcoming" | "live" | "completed";

/* COMPONENT */

export function MyMatchesScreen({ onNavigate }: MyMatchesScreenProps) {
  const [activeTab, setActiveTab] = useState<TabType>("upcoming");

  const [selectedMatch, setSelectedMatch] = useState<number | null>(null);

  /* DATA */

  const { data: allMatches = [] } = useMatchList() as {
    data: Match[];
  };

  const matchKeyString = useMemo<string | undefined>(() => {
    if (!allMatches.length) return undefined;
    return allMatches.map((m: Match) => m.matchkey).join(",");
  }, [allMatches]);

  const { data: myJoinedLeagues = [] } = useJoinedmatches(matchKeyString);

  /* DERIVED DATA */

  /* DERIVED DATA */

  const contestsByMatch = useMemo(() => {
    // Create a map of matchKey -> matchId for grouping
    const matchKeyToId = new Map<string, number>();
    allMatches.forEach((m: Match) => {
      matchKeyToId.set(m.matchkey, m.id);
    });

    return (myJoinedLeagues as JoinedContest[]).reduce<
      Record<number, JoinedContest[]>
    >((acc, contest) => {
      const matchId = matchKeyToId.get(contest.matchkey);
      if (matchId) {
        acc[matchId] ??= [];
        acc[matchId].push(contest);
      }
      return acc;
    }, {});
  }, [myJoinedLeagues, allMatches]);

  console.log("contestsByMatch", contestsByMatch);

  const myMatches = useMemo(() => {
    const matchIds = new Set<number>(Object.keys(contestsByMatch).map(Number));
    return allMatches.filter((m: Match) => matchIds.has(m.id));
  }, [allMatches, contestsByMatch]);

  const filteredMatches = useMemo(
    () =>
      myMatches.filter(
        (m: Match) =>
          m.matchopenstatus ===
          (activeTab == "upcoming"
            ? "opened"
            : activeTab == "live"
              ? "closed"
              : activeTab == "completed"
                ? "closed"
                : "closed"),
      ),
    [myMatches, activeTab],
  );

  /* STATS */

  const upcomingInvestment = useMemo(() => {
    return myMatches
      .filter((m: Match) => m.matchopenstatus === "opened")
      .reduce((sum: number, m: Match) => sum + (m.investment ?? 0), 0);
  }, [myMatches]);

  const liveStats = useMemo(() => {
    return myMatches
      .filter((m: Match) => m.matchopenstatus === "closed")
      .reduce(
        (acc: { investment: number; profit: number }, m: Match) => ({
          investment: acc.investment + (m.investment ?? 0),
          profit: acc.profit + (m.currentProfit ?? 0),
        }),
        { investment: 0, profit: 0 },
      );
  }, [myMatches]);

  const completedStats = useMemo(() => {
    return myMatches
      .filter((m: Match) => m.matchopenstatus === "closed")
      .reduce(
        (acc: { investment: number; profit: number }, m: Match) => ({
          investment: acc.investment + (m.investment ?? 0),
          profit: acc.profit + (m.finalProfit ?? 0),
        }),
        { investment: 0, profit: 0 },
      );
  }, [myMatches]);

  console.log("myMatches", myMatches);

  const tabs = useMemo(
    () => [
      {
        id: "upcoming" as TabType,
        label: "Upcoming",
        count: myMatches.filter((m: Match) => m.matchopenstatus === "opened")
          .length,
      },
      {
        id: "live" as TabType,
        label: "Live",
        count: myMatches.filter((m: Match) => m.matchopenstatus === "closed")
          .length,
      },
      {
        id: "completed" as TabType,
        label: "Results",
        count: myMatches.filter((m: Match) => m.matchopenstatus === "closed")
          .length,
      },
    ],
    [myMatches],
  );

  /* HANDLERS */

  const handleMatchClick = (match: Match) => {
    onNavigate("myContests", { match, origin: "myMatches" });
    setSelectedMatch(match.id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] text-white">
      {/* Premium Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-[#e63946]/30 via-[#f77f00]/20 to-transparent rounded-full blur-[120px] animate-pulse-soft"></div>
        <div
          className="absolute top-40 right-10 w-80 h-80 bg-gradient-to-bl from-[#fcbf49]/25 via-[#f77f00]/15 to-transparent rounded-full blur-[100px] animate-pulse-soft"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/2 w-72 h-72 bg-gradient-to-tr from-blue-500/20 via-purple-500/15 to-transparent rounded-full blur-[90px] animate-pulse-soft"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Premium Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 backdrop-blur-2xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] border-b border-white/10 shadow-2xl"
      >
        <div className="relative overflow-hidden px-5 py-5">
          {/* Shimmering gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer"></div>

          <div className="relative flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onNavigate("home")}
              className="w-11 h-11 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl flex items-center justify-center hover:from-white/20 hover:to-white/10 border border-white/20 transition-all shadow-lg"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-lg bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text text-transparent">
                  My Matches
                </h1>
                <Sparkles className="w-5 h-5 text-[#fcbf49] animate-pulse" />
              </div>
              <p className="text-xs text-white/50 mt-0.5">
                Track your contests & earnings
              </p>
            </div>
            <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#e63946]/20 to-[#f77f00]/20 border border-[#e63946]/30 backdrop-blur-xl shadow-lg">
              <span className="text-sm bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                {myMatches.length} Matches
              </span>
            </div>
          </div>
        </div>

        {/* Premium Tabs */}
        <div className="px-5 pb-4">
          <div className="flex gap-2 bg-gradient-to-r from-white/5 to-white/10   p-1.5 rounded-2xl border border-white/10 shadow-inner backdrop-blur-xl">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex-1 px-4 py-3 rounded-xl transition-all relative overflow-hidden ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white shadow-xl shadow-[#e63946]/30"
                    : "text-gray-400 hover:text-white hover:bg-white/10"
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="  activeTab"
                    className="absolute inse  t-0 bg-gradient-to-r from-[#e63946] to-[#f77f00]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <div className="relative flex items-center justify-center gap-2">
                  <span className="text-sm font-semibold">{tab.label}</span>
                  {tab.count > 0 && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        activeTab === tab.id
                          ? "bg-white/30 backdrop-blur-sm"
                          : "bg-white/10"
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </div>
                {tab.id === "live" && tab.count > 0 && (
                  <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Premium Stats Summary */}
        <AnimatePresence mode="wait">
          {activeTab === "upcoming" && upcomingInvestment > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="px-5 pb-4"
            >
              <div className="bg-gradient-to-r from-blue-500/20 via-cyan-500/15 to-blue-500/20 border border-blue-500/30 rounded-2xl p-4 backdrop-blur-xl shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center backdrop-blur-sm">
                      <Target className="w-5 h-5 text-blue-400" />
                    </div>
                    <span className="text-sm text-blue-300 font-medium">
                      Total Investment
                    </span>
                  </div>
                  <span className="text-lg font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                    {Math.floor(upcomingInvestment)} USDT
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "live" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="px-5 pb-4"
            >
              <div className="bg-gradient-to-r from-white/10 to-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-xl shadow-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-sm">
                      <Target className="w-5 h-5 text-gray-300" />
                    </div>
                    <span className="text-sm text-gray-300 font-medium">
                      Investment
                    </span>
                  </div>
                  <span className="text-lg font-bold text-white">
                    {Math.floor(liveStats.investment)} USDT
                  </span>
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-sm ${
                        liveStats.profit >= 0
                          ? "bg-green-500/20"
                          : "bg-red-500/20"
                      }`}
                    >
                      {liveStats.profit >= 0 ? (
                        <TrendingUp className="w-5 h-5 text-green-400" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-red-400" />
                      )}
                    </div>
                    <span
                      className={`text-sm font-medium ${liveStats.profit >= 0 ? "text-green-300" : "text-red-300"}`}
                    >
                      Live {liveStats.profit >= 0 ? "Profit" : "Loss"}
                    </span>
                  </div>
                  <span
                    className={`text-lg font-bold ${liveStats.profit >= 0 ? "text-green-400" : "text-red-400"}`}
                  >
                    {liveStats.profit >= 0 ? "+" : ""}
                    {Math.floor(Math.abs(liveStats.profit))} USDT
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "completed" && completedStats.investment > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="px-5 pb-4"
            >
              <div className="bg-gradient-to-r from-white/10 to-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-xl shadow-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-sm">
                      <Target className="w-5 h-5 text-gray-300" />
                    </div>
                    <span className="text-sm text-gray-300 font-medium">
                      Investment
                    </span>
                  </div>
                  <span className="text-lg font-bold text-white">
                    {Math.floor(completedStats.investment)} USDT
                  </span>
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-sm ${
                        completedStats.profit >= 0
                          ? "bg-green-500/20"
                          : "bg-red-500/20"
                      }`}
                    >
                      {completedStats.profit >= 0 ? (
                        <TrendingUp className="w-5 h-5 text-green-400" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-red-400" />
                      )}
                    </div>
                    <span
                      className={`text-sm font-medium ${completedStats.profit >= 0 ? "text-green-300" : "text-red-300"}`}
                    >
                      Total {completedStats.profit >= 0 ? "Profit" : "Loss"}
                    </span>
                  </div>
                  <span
                    className={`text-lg font-bold ${completedStats.profit >= 0 ? "text-green-400" : "text-red-400"}`}
                  >
                    {completedStats.profit >= 0 ? "+" : ""}
                    {Math.floor(Math.abs(completedStats.profit))} USDT
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Main Content */}
      <main className="p-5 pb-24">
        {filteredMatches.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 px-4"
          >
            <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center mb-6 border border-white/10 backdrop-blur-xl shadow-2xl">
              {activeTab === "upcoming" && (
                <Clock className="w-14 h-14 text-gray-400" />
              )}
              {activeTab === "live" && (
                <Activity className="w-14 h-14 text-gray-400" />
              )}
              {activeTab === "completed" && (
                <Trophy className="w-14 h-14 text-gray-400" />
              )}
            </div>
            <h3 className="mb-2 text-center text-xl">
              {activeTab === "upcoming" && "No Upcoming Matches"}
              {activeTab === "live" && "No Live Matches"}
              {activeTab === "completed" && "No Completed Matches"}
            </h3>
            <p className="text-gray-400 text-center text-sm mb-8 max-w-sm">
              {activeTab === "upcoming" &&
                "Join contests in upcoming matches to see them here."}
              {activeTab === "live" &&
                "Your live matches will appear here once they start."}
              {activeTab === "completed" &&
                "Your match results will appear here after completion."}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("home")}
              className="px-8 py-4 bg-gradient-to-r from-[#e63946] to-[#f77f00] rounded-2xl hover:shadow-2xl hover:shadow-[#e63946]/40 transition-all shadow-xl"
            >
              <span className="font-semibold">Explore Matches</span>
            </motion.button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filteredMatches.map((match, idx) => {
              const matchContests = contestsByMatch[match.id] || [];
              const isExpanded = selectedMatch === match.id;

              console.log("match", match);

              return (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group"
                >
                  {/* Premium Match Card */}
                  <motion.div
                    whileHover={{ scale: 1.01, y: -2 }}
                    onClick={() => handleMatchClick(match)}
                    className="relative rounded-3xl bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-2xl border border-white/10 overflow-hidden cursor-pointer transition-all hover:border-[#e63946]/50 hover:shadow-2xl hover:shadow-[#e63946]/20"
                  >
                    {/* Shine effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                    {/* Gradient border glow */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#e63946]/0 via-[#e63946]/20 to-[#f77f00]/0 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>

                    <div className="relative p-4">
                      {/* Status Badge & Tournament */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          {match.status === "live" && (
                            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-red-500/30 to-red-600/30 rounded-full border border-red-500/50 backdrop-blur-sm shadow-lg shadow-red-500/20">
                              <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
                              <span className="text-xs text-red-300 font-bold">
                                LIVE
                              </span>
                            </div>
                          )}
                          {match.status === "upcoming" && (
                            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-full border border-blue-500/50 backdrop-blur-sm shadow-lg shadow-blue-500/20">
                              <Clock className="w-3 h-3 text-blue-300" />
                              <span className="text-xs text-blue-300 font-bold">
                                {match.timeRemaining}
                              </span>
                            </div>
                          )}
                          {match.status === "completed" && (
                            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-green-500/30 to-emerald-500/30 rounded-full border border-green-500/50 backdrop-blur-sm shadow-lg shadow-green-500/20">
                              <Trophy className="w-3 h-3 text-green-300" />
                              <span className="text-xs text-green-300 font-bold">
                                COMPLETED
                              </span>
                            </div>
                          )}
                          {match.currentOver && (
                            <span className="text-xs text-gray-400 px-2 py-0.5 bg-white/5 rounded-lg backdrop-blur-sm">
                              Over {match.currentOver}
                            </span>
                          )}
                        </div>
                        {match.hasGiveaway && (
                          <div className="px-1.5 py-1 bg-gradient-to-r from-[#fcbf49]/20 to-[#f77f00]/20 rounded-lg border border-[#fcbf49]/30">
                            <Zap className="w-3 h-3 text-[#fcbf49]" />
                          </div>
                        )}
                      </div>

                      {/* Tournament Name */}
                      <p className="text-xs text-gray-400 mb-3 font-medium">
                        {match.seriesname || match.tournament}
                      </p>

                      {/* Premium Teams Display */}
                      <div className="flex items-center justify-between mb-3">
                        {/* Team 1 */}
                        <div className="flex items-center gap-2 flex-1">
                          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center text-2xl border border-white/10 shadow-lg backdrop-blur-sm">
                            <img
                              src={matchContests[idx]?.team1logo}
                              alt={matchContests[idx]?.team1fullname[0]}
                              className="w-8 h-8 object-contain"
                            />
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-white mb-0.5 text-sm">
                              {matchContests[idx]?.team1fullname ||
                                match.team1?.fullName ||
                                match.team1name}
                            </p>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-mono text-gray-400 px-1.5 py-0.5 bg-white/5 rounded backdrop-blur-sm">
                                {match.team1name || match.team1?.name}
                              </span>
                              {match.team1?.score && (
                                <span className="text-xs font-bold text-white">
                                  {match.team1?.score}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* VS Divider */}
                        <div className="px-3 py-1 mx-2">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 flex items-center justify-center border border-[#e63946]/30 backdrop-blur-sm shadow-lg">
                            <span className="text-xs font-bold bg-gradient-to-r from-[#e63946] to-[#f77f00] bg-clip-text text-transparent">
                              VS
                            </span>
                          </div>
                        </div>

                        {/* Team 2 */}
                        <div className="flex items-center gap-2 flex-1 justify-end">
                          <div className="flex-1 text-right">
                            <p className="font-bold text-white mb-0.5 text-sm">
                              {matchContests[idx]?.team2fullname ||
                                match.team2?.fullName ||
                                match.team2name}
                            </p>
                            <div className="flex items-center gap-1.5 justify-end">
                              {match.team2?.score && (
                                <span className="text-xs font-bold text-white">
                                  {match.team2?.score}
                                </span>
                              )}
                              <span className="text-xs font-mono text-gray-400 px-1.5 py-0.5 bg-white/5 rounded backdrop-blur-sm">
                                {match.team2name || match.team2?.name}
                              </span>
                            </div>
                          </div>
                          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center text-2xl border border-white/10 shadow-lg backdrop-blur-sm">
                            <img
                              src={match.team2logo}
                              alt={match.team2name}
                              className="w-8 h-8 object-contain"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Match Status for Live */}
                      {match.status === "live" && match.matchStatus && (
                        <div className="mb-3 px-3 py-2 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/40 rounded-xl backdrop-blur-sm shadow-lg">
                          <p className="text-xs text-blue-200 text-center font-medium mb-0">
                            {match.matchStatus}
                          </p>
                        </div>
                      )}

                      {/* Investment & Profit/Loss Card */}
                      {/* {match.investment && ( */}
                      <div className="mb-3 p-3 bg-gradient-to-r from-white/10 to-white/5 border border-white/10 rounded-xl backdrop-blur-sm shadow-lg space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400 font-medium">
                            Investment
                          </span>
                          <span className="text-sm text-white font-bold">
                            {Math.floor(match.investment ?? 0) || "00"} USDT
                          </span>
                        </div>
                        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                        {match.status === "live" &&
                          match.currentProfit !== undefined && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1.5">
                                <div
                                  className={`w-5 h-5 rounded-lg flex items-center justify-center ${
                                    match.currentProfit >= 0
                                      ? "bg-green-500/20"
                                      : "bg-red-500/20"
                                  }`}
                                >
                                  {match.currentProfit >= 0 ? (
                                    <TrendingUp className="w-3 h-3 text-green-400" />
                                  ) : (
                                    <TrendingDown className="w-3 h-3 text-red-400" />
                                  )}
                                </div>
                                <span
                                  className={`text-xs font-semibold ${match.currentProfit >= 0 ? "text-green-400" : "text-red-400"}`}
                                >
                                  Live{" "}
                                  {match.currentProfit >= 0 ? "Profit" : "Loss"}
                                </span>
                              </div>
                              <span
                                className={`text-sm font-bold ${match.currentProfit >= 0 ? "text-green-400" : "text-red-400"}`}
                              >
                                {match.currentProfit >= 0 ? "+" : ""}
                                {Math.floor(Math.abs(match.currentProfit))} USDT
                              </span>
                            </div>
                          )}
                        {match.status === "completed" &&
                          match.finalProfit !== undefined && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1.5">
                                <div
                                  className={`w-5 h-5 rounded-lg flex items-center justify-center ${
                                    match.finalProfit >= 0
                                      ? "bg-green-500/20"
                                      : "bg-red-500/20"
                                  }`}
                                >
                                  {match.finalProfit >= 0 ? (
                                    <TrendingUp className="w-3 h-3 text-green-400" />
                                  ) : (
                                    <TrendingDown className="w-3 h-3 text-red-400" />
                                  )}
                                </div>
                                <span
                                  className={`text-xs font-semibold ${match.finalProfit >= 0 ? "text-green-400" : "text-red-400"}`}
                                >
                                  Final{" "}
                                  {match.finalProfit >= 0 ? "Profit" : "Loss"}
                                </span>
                              </div>
                              <span
                                className={`text-sm font-bold ${match.finalProfit >= 0 ? "text-green-400" : "text-red-400"}`}
                              >
                                {match.finalProfit >= 0 ? "+" : ""}
                                {Math.floor(Math.abs(match.finalProfit))} USDT
                              </span>
                            </div>
                          )}
                      </div>
                      {/* )} */}

                      {/* Footer Info */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 px-2.5 py-1 bg-gradient-to-r from-[#fcbf49]/20 to-[#f77f00]/20 rounded-xl border border-[#fcbf49]/30 backdrop-blur-sm">
                            <Trophy className="w-3 h-3 text-[#fcbf49]" />
                            <span className="text-xs text-[#fcbf49] font-semibold">
                              {matchContests[idx]?.totalJoinedContest} Contest
                              {matchContests.length !== 1 ? "s" : ""}
                            </span>
                          </div>
                          {match.status === "live" && (
                            <div className="flex items-center gap-1 px-2.5 py-1 bg-red-500/20 rounded-xl border border-red-500/30 backdrop-blur-sm">
                              <Activity className="w-3 h-3 text-red-400 animate-pulse" />
                              <span className="text-xs text-red-400 font-semibold">
                                Updating...
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 group-hover:text-[#e63946] transition-colors">
                          <span className="font-medium">View Details</span>
                          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
