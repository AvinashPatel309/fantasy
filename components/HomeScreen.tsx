import { useState, useEffect } from "react";
import { MatchCard } from "./MatchCard";
import { ProfileDrawer } from "./ProfileDrawer";
import {
  Trophy,
  Wallet,
  Bell,
  Gift,
  TrendingUp,
  Menu,
  ChevronRight,
  Home,
  Star,
  LayoutGrid,
  Share2,
} from "lucide-react";
import { motion } from "framer-motion";
import { useWalletDetails } from "../src/services/payment.service";
import { useNotificationData } from "../src/services/user.service";
import { useMatchList } from "../src/services/match.service";
import type { Screen } from "../App";

interface Match {
  id: number;
  tournament: string;
  team1: {
    name: string;
    fullName: string;
    flag: string;
    score?: string;
    overs?: string;
  };
  team2: {
    name: string;
    fullName: string;
    flag: string;
    score?: string;
    overs?: string;
  };
  timeRemaining: string;
  startTime: string;
  prizePool: string;
  hasGiveaway: boolean;
  status: "upcoming" | "live";
  lineupsAnnounced?: boolean;
  time?: string;
  league?: string;
  matchkey?: string;
}

interface HomeScreenProps {
  onNavigate: (screen: Screen, data?: any) => void;
  onLogout?: () => void;
}

export function HomeScreen({ onNavigate, onLogout }: HomeScreenProps) {
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const [selectedSport, setSelectedSport] = useState("cricket");
  const { data, isLoading, isError } = useWalletDetails();
  const [totalAssets, setTotalAssets] = useState(0);
  const [notificationCount, setNotificationCount] = useState(0);
  const { mutate: getNotifications, isPending } = useNotificationData();
  const {
    data: matchData,
    isLoading: matchLoading,
    isError: matchError,
  } = useMatchList();
  const [matches, setMatches] = useState<Match[]>([]);

  useEffect(() => {
    if (data && data.length > 0) {
      const wallet = data[0];
      setTotalAssets(wallet.totalamount);
    }
  }, [data]);

  useEffect(() => {
    getNotifications(
      {},
      {
        onSuccess: (data) => {
          if (Array.isArray(data)) {
            setNotificationCount(data.length);
          }
        },
        onError: (error) => {
          console.error("Failed to load notifications:", error);
        },
      },
    );
  }, []);

  useEffect(() => {
    if (matchData && Array.isArray(matchData)) {
      const formattedMatches: Match[] = matchData.map((m: any) => ({
        id: m.id,
        tournament: m.seriesname || "Unknown Tournament",
        team1: {
          name: m.team1name?.toUpperCase() || "",
          fullName: m.team1name || "",
          flag: m.team1logo || "",
        },
        team2: {
          name: m.team2name?.toUpperCase() || "",
          fullName: m.team2name || "",
          flag: m.team2logo || "",
        },
        timeRemaining: formatTimeDifference(m.timedifference),
        startTime: formatDateTime(m.time_start),
        prizePool: m.totalWinAmount
          ? `${m.totalWinAmount.toLocaleString()} USDT`
          : "0 USDT",
        hasGiveaway: m.totalWinAmount > 0,
        status: m.matchopenstatus === "closed" ? "live" : "upcoming",
        lineupsAnnounced: m.playingstatus === 1,
        league: m.seriesname || "",
        time: m.locktime || "",
        matchkey: m.matchkey || "",
      }));

      setMatches(formattedMatches);
    }
  }, [matchData]);

  console.log("Matches===>", matchData);
  console.log("Data===>", useMatchList().data);
  const liveMatches = matches.filter((m) => m.status === "live");
  console.log("Live Matches===>", liveMatches);
  const upcomingMatches = matches.filter((m) => m.status === "upcoming");
  console.log("Upcoming Matches===>", upcomingMatches);

  function formatTimeDifference(seconds: number): string {
    if (!seconds || isNaN(seconds)) return "";
    if (seconds <= 0) return "Match Started";

    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  }

  function formatDateTime(dateString: string): string {
    if (!dateString) return "";

    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "";

    const options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    };

    return new Intl.DateTimeFormat("en-GB", options).format(date);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] text-white">
      {/* Premium Header with Glass Effect */}
      <header className="relative overflow-hidden sticky top-0 z-50">
        <div className="relative px-4 py-4 backdrop-blur-xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] border-b border-white/10">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-4">
            <motion.div
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <button
                onClick={() => setShowProfileDrawer(true)}
                className="w-11 h-11 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center hover:bg-white/20 transition-all hover:scale-105 active:scale-95 border border-white/10"
              >
                <Menu className="w-5 h-5 text-white" />
              </button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-[#e63946] to-[#f77f00] rounded-2xl flex items-center justify-center shadow-lg">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg text-white mb-0">Fantasy11</h1>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <button
                onClick={() => onNavigate("messages")}
                className="w-11 h-11 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center hover:bg-white/20 transition-all hover:scale-105 active:scale-95 relative border border-white/10"
              >
                <Bell className="w-5 h-5 text-white" />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-[#e63946] to-[#f77f00] rounded-full flex items-center justify-center text-xs border-2 border-[#1a1a2e]">
                    {notificationCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => onNavigate("myAssets")}
                className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl hover:bg-white/20 transition-all hover:scale-105 active:scale-95 border border-white/10"
              >
                <Wallet className="w-5 h-5 text-white" />
                <p className="text-sm text-white mb-0 leading-tight">
                  {totalAssets.toLocaleString()} USDT
                </p>
              </button>
            </motion.div>
          </div>

          {/* Cricket Badge */}
          <motion.div
            className="flex gap-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#e63946] to-[#f77f00] shadow-lg mx-auto">
              <span className="text-lg">🏏</span>
              <span className="text-sm text-white">Cricket</span>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20 relative">
        {/* Premium Promotional Banner */}
        <div className="p-4 pt-6">
          <motion.div
            className="relative rounded-3xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
          >
            {/* Glass Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10">
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#e63946] rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#f77f00] rounded-full blur-3xl"></div>
              </div>
            </div>

            {/* Content */}
            <div className="relative px-4 py-3 overflow-hidden">
              {/* Animated Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#fcbf49]/20 via-[#f77f00]/20 to-[#e63946]/20"></div>
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#fcbf49]/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#e63946]/20 to-transparent rounded-full blur-2xl"></div>

              {/* Shimmer Effect */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_3s_infinite]"></div>
              </div>

              <div className="relative flex items-center gap-2.5">
                {/* Left - Animated Icon with Glow */}
                <div className="relative flex-shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#06d6a0] to-[#06d6a0]/70 rounded-xl blur-md opacity-60 animate-pulse"></div>
                  <div className="relative w-11 h-11 bg-gradient-to-br from-[#06d6a0] to-[#06d6a0]/80 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  {/* Pulsing Ring */}
                  <div className="absolute inset-0 rounded-xl border-2 border-[#06d6a0]/30 animate-[ripple_2s_infinite]"></div>
                </div>

                {/* Center - Content with Enhanced Typography */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-white mb-0.5 bg-gradient-to-r from-white to-white/80 bg-clip-text">
                    Lifetime Passive Income
                  </h4>
                  <p className="text-white/80 text-xs leading-tight mb-0">
                    Earn 20% of contest profit every time your referral plays -
                    forever!
                  </p>
                </div>

                {/* Right - Enhanced CTA Button */}
                <button
                  onClick={() => onNavigate("referEarn")}
                  className="relative px-3.5 py-2 bg-gradient-to-r from-[#06d6a0] to-[#06d6a0]/80 text-white rounded-xl shadow-lg shadow-[#06d6a0]/40 hover:shadow-xl hover:shadow-[#06d6a0]/50 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-1.5 text-sm shrink-0 overflow-hidden group"
                >
                  {/* Button Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <Share2 className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">Share</span>
                </button>
              </div>

              {/* Bottom Accent Line */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#fcbf49]/50 to-transparent"></div>
            </div>
          </motion.div>
        </div>

        {/* Live Matches with Premium Design */}
        {liveMatches.length > 0 && (
          <div className="px-4 mb-8">
            <motion.div
              className="flex items-center justify-between mb-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
                </div>
                <h2 className="text-xl mb-0 text-white">Live Now</h2>
                <div className="px-2.5 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                  {liveMatches.length}
                </div>
              </div>
              <button
                onClick={() => onNavigate("liveMatches")}
                className="flex items-center gap-1 text-sm text-green-500 hover:gap-2 transition-all"
              >
                <span>View All</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Horizontal Swipeable Carousel */}
            <motion.div
              className="relative -mx-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="overflow-x-auto scrollbar-hide px-4 pb-2">
                <div className="flex gap-4" style={{ width: "max-content" }}>
                  {liveMatches.map((match, idx) => (
                    <motion.div
                      key={match.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 }}
                      className="w-[340px] flex-shrink-0"
                    >
                      <MatchCard
                        match={match}
                        onSelect={(match) =>
                          onNavigate("prediction", { match })
                        }
                        isLive={true}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Scroll Indicators */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#0f0f1e] to-transparent pointer-events-none"></div>
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#0f0f1e] to-transparent pointer-events-none"></div>
            </motion.div>
          </div>
        )}

        {/* Upcoming Matches */}
        <div className="px-4">
          <motion.div
            className="flex items-center justify-between mb-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <div className="flex items-center gap-2">
              <h2 className="text-xl mb-0 text-white">Upcoming Matches</h2>
            </div>
          </motion.div>
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            {upcomingMatches.map((match, idx) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + idx * 0.1 }}
              >
                <MatchCard
                  match={match}
                  onSelect={(match) => onNavigate("contests", { match })}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Spacing */}
        <div className="h-8" />
      </main>

      {/* Innovative Bottom Navigation with Floating Center Button */}
      <nav className="fixed bottom-0 left-0 right-0 z-50">
        {/* Animated Gradient Border Top */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#e63946] to-transparent opacity-50">
          <motion.div
            className="h-full w-1/3 bg-gradient-to-r from-[#e63946] via-[#f77f00] to-[#fcbf49]"
            animate={{ x: ["-100%", "300%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        </div>

        {/* Premium Glass Background with Curved Top */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1e] via-[#1a1a2e]/95 to-[#1a1a2e]/80 backdrop-blur-2xl">
          {/* Ambient Glow Effects */}
          <div className="absolute top-0 left-1/4 w-32 h-32 bg-[#e63946]/20 rounded-full blur-3xl"></div>
          <div className="absolute top-0 right-1/4 w-32 h-32 bg-[#f77f00]/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-lg mx-auto px-4 pt-2 pb-6 bg-gradient-to-t from-[#1a1a2e] to-[#0f0f1e] border-t border-white/10">
          {/* Navigation Items Container */}
          <div className="flex items-end justify-between">
            {/* Left Items */}
            <div className="flex-1 flex justify-around">
              {[
                { icon: Home, label: "Home", active: true },
                {
                  icon: Star,
                  label: "Matches",
                  active: false,
                  onClick: () => onNavigate("myMatches"),
                },
              ].map((item, idx) => (
                <motion.button
                  key={item.label}
                  onClick={item.onClick}
                  whileHover={{ scale: 1.1, y: -4 }}
                  whileTap={{ scale: 0.9 }}
                  className={`relative flex flex-col items-center gap-1.5 px-3 transition-all ${
                    item.active ? "text-white" : "text-gray-400"
                  }`}
                >
                  <div className="relative">
                    <motion.div
                      className={`relative flex items-center justify-center w-11 h-11 rounded-2xl transition-all ${
                        item.active
                          ? "bg-gradient-to-br from-[#e63946] to-[#f77f00] shadow-2xl shadow-[#e63946]/50"
                          : "bg-white/5 hover:bg-white/10"
                      }`}
                      animate={
                        item.active
                          ? {
                              boxShadow: [
                                "0 10px 40px -5px rgba(230, 57, 70, 0.5)",
                                "0 15px 50px -5px rgba(230, 57, 70, 0.7)",
                                "0 10px 40px -5px rgba(230, 57, 70, 0.5)",
                              ],
                            }
                          : {}
                      }
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <item.icon className="w-5 h-5" strokeWidth={2.5} />

                      {/* Ripple effect on active */}
                      {item.active && (
                        <motion.div
                          className="absolute inset-0 rounded-2xl border-2 border-[#e63946]"
                          animate={{
                            scale: [1, 1.4],
                            opacity: [0.5, 0],
                          }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                      )}
                    </motion.div>

                    {/* Active indicator dot */}
                    {item.active && (
                      <motion.div
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#fcbf49] rounded-full"
                        animate={{
                          scale: [1, 1.5, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                  </div>

                  <span
                    className={`text-[10px] tracking-wide ${item.active ? "font-bold" : "font-medium"}`}
                  >
                    {item.label}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Center Floating Button - Refer & Earn */}
            <motion.button
              onClick={() => onNavigate("referEarn")}
              className="relative -mt-16 mx-4"
              whileHover={{ scale: 1.05, y: -6 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Outer Glow Ring */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#e63946]/40 to-[#f77f00]/40 blur-lg"
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {/* Rotating Border */}
              <motion.div
                className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-[#e63946]/60 to-[#f77f00]/60"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />

              {/* Main Button */}
              <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#e63946] to-[#f77f00] flex items-center justify-center shadow-xl shadow-[#e63946]/40">
                {/* Inner shine */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-white/5 to-transparent"
                  animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                ></motion.div>

                <Gift
                  className="w-7 h-7 text-white relative z-10"
                  strokeWidth={2.5}
                />

                {/* Sparkle particles */}
                <motion.div
                  className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-white/90 rounded-full shadow-md shadow-white/40"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.8, 0.4, 0.8],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <motion.div
                  className="absolute -bottom-0.5 -left-0.5 w-1.5 h-1.5 bg-white/80 rounded-full shadow-md shadow-white/30"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.8, 0.5, 0.8],
                  }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }}
                />
              </div>

              {/* Label */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <span className="text-[10px] font-bold text-white tracking-wide">
                  Refer & Earn
                </span>
              </div>
            </motion.button>

            {/* Right Items */}
            <div className="flex-1 flex justify-around">
              {[
                {
                  icon: Wallet,
                  label: "Assets",
                  active: false,
                  onClick: () => onNavigate("myAssets"),
                },
                {
                  icon: LayoutGrid,
                  label: "More",
                  active: false,
                  onClick: () => onNavigate("more"),
                },
              ].map((item, idx) => (
                <motion.button
                  key={item.label}
                  onClick={item.onClick}
                  whileHover={{ scale: 1.1, y: -4 }}
                  whileTap={{ scale: 0.9 }}
                  className="relative flex flex-col items-center gap-1.5 px-3 text-gray-400 transition-all"
                >
                  <div className="relative">
                    <motion.div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-white/5 hover:bg-white/10 transition-all">
                      <item.icon className="w-5 h-5" strokeWidth={2.5} />
                    </motion.div>
                  </div>

                  <span className="text-[10px] font-medium tracking-wide">
                    {item.label}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Bottom Safe Area */}
          <div className="h-1"></div>
        </div>
      </nav>

      {/* Profile Drawer */}
      {showProfileDrawer && (
        <ProfileDrawer
          isOpen={showProfileDrawer}
          onClose={() => setShowProfileDrawer(false)}
          onNavigateToProfile={() => {
            setShowProfileDrawer(false);
            onNavigate("profile");
          }}
          onNavigateToAssets={() => {
            setShowProfileDrawer(false);
            onNavigate("myAssets");
          }}
          onNavigateToSupport={() => {
            setShowProfileDrawer(false);
            onNavigate("helpSupport", { openSupportForm: true });
          }}
          onNavigateToSettings={() => {
            setShowProfileDrawer(false);
            onNavigate("settings");
          }}
          onNavigateToVerification={() => {
            setShowProfileDrawer(false);
            onNavigate("verification");
          }}
          onNavigateToDeposit={() => {
            setShowProfileDrawer(false);
            onNavigate("deposit");
          }}
          onLogout={() => {
            setShowProfileDrawer(false);
            if (onLogout) onLogout();
          }}
        />
      )}
    </div>
  );
}
