import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Trophy,
  Users,
  Info,
  Crown,
  TrendingUp,
  Medal,
  Zap,
  Star,
  ChevronRight,
  Target,
  Swords,
  Gift,
  Users2,
  CheckCircle2,
  Wallet,
  Award,
  Lock,
  Clock,
  Sparkles,
  Eye,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "./AppContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet";
import { TeamFieldPreview } from "./TeamFieldPreview";
import { TeamPreviewModal } from "./TeamPreviewModal";
import { toast } from "sonner";
import type { Screen } from "../App";
import {
  useContests,
  useLeaguesDetails,
  useMyTeam,
  useJoinLeague,
  useMyJoinedLeagues,
} from "../src/services/match.service";

interface Contest {
  id: number;
  category: string;
  name: string;
  badge: string;
  entryFee: number;
  prizePool: string;
  totalSpots: number;
  spotsLeft: number;
  firstPrize: string;
  winners: string;
  guaranteed?: boolean;
  multiEntry?: boolean;
  hot?: boolean;
  joinedUsers?: number;
  joinedPercentage?: number;
  isBonus?: boolean;
  bonusPercentage?: number;
  confirmed?: boolean;
  priceCard?: any[];
  joinTeams?: any[];
}

interface ContestsScreenProps {
  onNavigate: (screen: Screen, data?: any) => void;
  data?: any;
}

export function ContestsScreen({ onNavigate, data }: ContestsScreenProps) {
  const match = data?.match;
  const matchkey = match?.matchkey || match?.key;

  const { data: myTeamsRaw = [] } = useMyTeam(matchkey);

  const myTeams =
    myTeamsRaw.length === 1 && myTeamsRaw[0]?.status === "0" ? [] : myTeamsRaw;

  const validTeams = Array.isArray(myTeams)
    ? myTeams.filter((t: any) => t && t.teamid && Array.isArray(t.player))
    : [];

  const formattedTeams = validTeams.map((team: any) => {
    const players = team.player || [];

    const captain = players.find((p: any) => p.captain === 1) || null;

    const viceCaptain = players.find((p: any) => p.vicecaptain === 1) || null;

    return {
      id: team.teamid,
      teamName: `Team ${team.teamnumber}`,
      teamnumber: team.teamnumber,
      createdAt: new Date().toISOString(),
      match,
      players: players.map((p: any) => ({
        ...p,
        role:
          p.role === "keeper"
            ? "WK"
            : p.role === "batsman"
              ? "BAT"
              : p.role === "allrounder"
                ? "AR"
                : "BOWL",
      })),

      captain: captain
        ? {
            ...captain,
            role:
              captain.role === "keeper"
                ? "WK"
                : captain.role === "batsman"
                  ? "BAT"
                  : captain.role === "allrounder"
                    ? "AR"
                    : "BOWL",
          }
        : null,

      viceCaptain: viceCaptain
        ? {
            ...viceCaptain,
            role:
              viceCaptain.role === "keeper"
                ? "WK"
                : viceCaptain.role === "batsman"
                  ? "BAT"
                  : viceCaptain.role === "allrounder"
                    ? "AR"
                    : "BOWL",
          }
        : null,
    };
  });

  console.log("formattedTeams", formattedTeams);

  const [selectedTeam, setSelectedTeam] = useState<any>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleTeamClick = (team: any) => {
    setSelectedTeam(team);
    setIsPreviewOpen(true);
  };

  const { userBalance, setUserBalance } = useApp();
  // const match = data?.match;
  // const matchkey = match?.matchkey || match?.key || '';
  const { data: myTeamsData = [], isLoading: myTeamsLoading } =
    useMyTeam(matchkey);

  // Filter out any potential invalid or empty team objects
  const validMyTeams = Array.isArray(myTeamsData)
    ? myTeamsData.filter((t: any) => t && (t.teamid || t.id))
    : [];

  // const [myTeams, setMyTeams] = useState<any[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [selectedTab, setSelectedTab] = useState<string>("contests");
  const [showTeamSelector, setShowTeamSelector] = useState(false);
  const [selectedContest, setSelectedContest] = useState<Contest | null>(null);
  const [showContestDetails, setShowContestDetails] = useState(false);
  const [detailsTab, setDetailsTab] = useState<"prizes" | "leaderboard">(
    "prizes",
  );

  const [expandedCategories, setExpandedCategories] = useState<{
    [key: string]: boolean;
  }>({
    "Head to Head": false,
    "Winner Takes All": false,
    "Practice Contests": false,
    "0% Platform Fee": false,
    Champions: false,
    "Safe Contests": false,
    Welcome: false,
    "Hot Contests": false,
    "IPL Special": false,
    "Bonus Contests": false,
    "Unique Contests": false,
  });

  const {
    data: contestsData,
    isLoading,
    isError,
    refetch: refetchuseContests,
  } = useContests(matchkey);

  const [categories, setCategories] = useState<
    { name: string; count: number }[]
  >([]);
  const [contests, setContests] = useState<Contest[]>([]);

  // Format contests when fetched
  useEffect(() => {
    if (contestsData && Array.isArray(contestsData)) {
      const formatted = contestsData.flatMap((category: any) => {
        const catname = category.catname?.trim() || "General";
        return (category.contest || []).map((c: any) => ({
          id: c.id,
          category: catname,
          name: c.name,
          badge: getCategoryBadge(catname),
          entryFee: c.entryfee,
          prizePool: `USDT ${c.win_amount}`,
          totalSpots: c.maximum_user,
          spotsLeft: Math.max(c.maximum_user - c.joinedusers, 0),
          firstPrize: c.price_card?.[0]?.price || "N/A",
          winners: c.totalwinners?.toString() || "0",
          joinTeams: c.joinedusers,
          joinedPercentage: c.getjoinedpercentage,
          isBonus: c.is_bonus === 1,
          bonusPercentage: c.bonus_percentage || 0,
          multiEntry: c.multi_entry === 1,
          confirmed: c.confirmed_challenge === 1,
          priceCard: c.price_card || [],
        }));
      });
      setContests(formatted);
    }
  }, [contestsData]);

  const {
    data: leaguesDetailsData,
    isLoading: leaguesLoading,
    refetch: refetchLeaguesDetails,
  } = useLeaguesDetails(selectedContest?.id?.toString() || "");

  useEffect(() => {
    if (leaguesDetailsData && Array.isArray(leaguesDetailsData)) {
      const details = leaguesDetailsData[0];
      if (details) {
        setSelectedContest((prev) => ({
          ...prev!,
          entryFee: details.entryfee,
          prizePool: `USDT ${details.win_amount}`,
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
  }, [leaguesDetailsData, showContestDetails, detailsTab]);

  // Extract categories with counts
  useEffect(() => {
    const categoryCounts: { [key: string]: number } = {};
    contests.forEach((contest) => {
      categoryCounts[contest.category] =
        (categoryCounts[contest.category] || 0) + 1;
    });

    const formattedCategories = Object.entries(categoryCounts).map(
      ([name, count]) => ({ name, count }),
    );
    setCategories(formattedCategories);
  }, [contests, showContestDetails, detailsTab]);

  const getCategoryBadge = (category: string) => {
    const lower = category.toLowerCase();

    if (lower.includes("head")) return "⚔️ Head to Head";
    if (lower.includes("winner")) return "🎁 Winner Takes All";
    if (lower.includes("practice")) return "🎯 Practice";
    if (lower.includes("platform")) return "💸 0% Fee";
    if (lower.includes("champion")) return "🏅 Champion";
    if (lower.includes("safe")) return "🛡️ Safe";
    if (lower.includes("welcome")) return "👋 Welcome";
    if (lower.includes("hot")) return "🔥 Hot";
    if (lower.includes("ipl")) return "🏏 IPL";
    if (lower.includes("bonus")) return "🎉 Bonus";
    if (lower.includes("unique")) return "🌟 Unique";

    return "🏆 Contest";
  };

  const getCategoryIcon = (category: string) => {
    const lower = category.toLowerCase();

    if (lower.includes("head")) return Swords;
    if (lower.includes("winner")) return Gift;
    if (lower.includes("practice")) return Target;
    if (lower.includes("platform")) return Wallet;
    if (lower.includes("champion")) return Crown;
    if (lower.includes("safe")) return CheckCircle2;
    if (lower.includes("welcome")) return Sparkles;
    if (lower.includes("hot")) return Zap;
    if (lower.includes("ipl")) return Trophy;
    if (lower.includes("bonus")) return Award;
    if (lower.includes("unique")) return Star;

    return Trophy;
  };

  // Multi-entry dialog states
  const [showMultiEntryDialog, setShowMultiEntryDialog] = useState(false);
  const [multiEntryMultiplier, setMultiEntryMultiplier] = useState(1);
  const [manualEntryValue, setManualEntryValue] = useState("");
  const [selectedContestForMultiEntry, setSelectedContestForMultiEntry] =
    useState<Contest | null>(null);

  // Multi-team selection states
  const [selectedTeamsForMultiEntry, setSelectedTeamsForMultiEntry] = useState<
    number[]
  >([]);

  // Prediction states
  const [predictions, setPredictions] = useState<any[]>([]);
  const [showPredictionDialog, setShowPredictionDialog] = useState(false);
  const [selectedPrediction, setSelectedPrediction] = useState<any>(null);
  const [selectedOption, setSelectedOption] = useState<string>("");
  const [predictionMultiplier, setPredictionMultiplier] = useState(1);
  const [manualPredictionValue, setManualPredictionValue] = useState("");

  // Payment confirmation states
  const [showPaymentConfirmation, setShowPaymentConfirmation] = useState(false);
  const [selectedTeamForPayment, setSelectedTeamForPayment] = useState<any[]>(
    [],
  );
  const [contestForPayment, setContestForPayment] = useState<Contest | null>(
    null,
  );
  const [paymentMultiplier, setPaymentMultiplier] = useState(1);
  const [bulkJoinContests, setBulkJoinContests] = useState<Contest[]>([]);
  const [isBulkJoin, setIsBulkJoin] = useState(false);

  const joinLeagueMutation = useJoinLeague();

  const { data: myJoinedLeaguesResponse, refetch: refetchMyJoinedLeagues } =
    useMyJoinedLeagues(matchkey);

  useEffect(() => {
    refetchMyJoinedLeagues();
    refetchLeaguesDetails();
    refetchuseContests();
  }, [showContestDetails, detailsTab, showPaymentConfirmation]);

  const myJoinedLeagues = Array.isArray(myJoinedLeaguesResponse)
    ? myJoinedLeaguesResponse
    : myJoinedLeaguesResponse?.data || [];

  const isAlreadyJoined = (contestId: number) =>
    myJoinedLeagues.some(
      (j: any) => Number(j.challenge_id) === Number(contestId),
    );

  const matchJoinedContests = myJoinedLeagues.filter(
    (j: any) => j.matchkey === matchkey,
  );

  const getJoinCount = (contestId: number) =>
    myJoinedLeagues.filter(
      (j: any) => Number(j.challenge_id) === Number(contestId),
    ).length;

  const handleContestEntry = (contest: Contest) => {
    if (!validMyTeams || validMyTeams.length === 0) {
      onNavigate("createTeam", { match, contest });
      return;
    }

    if (!contest.multiEntry && isAlreadyJoined(contest.id)) {
      toast.info("You have already joined this contest!");
      return;
    }

    // Check for Bulk Join Opportunity (Single Entry)
    if (!contest.multiEntry) {
      const similarContests = contests.filter(
        (c) =>
          c.entryFee === contest.entryFee &&
          c.category === contest.category &&
          c.multiEntry === false &&
          !isAlreadyJoined(c.id),
      );

      if (similarContests.length > 1) {
        setSelectedContestForMultiEntry(contest);
        setBulkJoinContests(similarContests);
        setIsBulkJoin(true);
        setShowMultiEntryDialog(true);
        return;
      }
    }

    if (contest.multiEntry) {
      setSelectedContestForMultiEntry(contest);
      setShowMultiEntryDialog(true);
      return;
    }

    // Single entry logic
    if (validMyTeams.length === 1) {
      setSelectedTeamForPayment([validMyTeams[0]]);
      setContestForPayment(contest);
      setShowPaymentConfirmation(true);
      return;
    }

    setSelectedContest(contest);
    // setMyTeams(validMyTeams);
    setShowTeamSelector(true);
  };

  const handleMultiEntryConfirm = () => {
    if (!selectedContestForMultiEntry) return;

    const finalMultiplier = manualEntryValue
      ? parseInt(manualEntryValue)
      : multiEntryMultiplier;

    // Validate multiplier
    if (finalMultiplier < 1 || finalMultiplier > 200) {
      toast.error("Please select a valid entry count (1-200)");
      return;
    }

    // Close multi-entry dialog
    setShowMultiEntryDialog(false);

    // BULK JOIN LOGIC (Different Contests)
    if (isBulkJoin) {
      // Limit multiplier to available contests
      const countToJoin = Math.min(finalMultiplier, bulkJoinContests.length);
      const contestsToJoin = bulkJoinContests.slice(0, countToJoin);

      // Strategy: Use FIRST valid team for all contests
      // (Dream11 style usually uses one team for bulk join unless specified)
      if (validMyTeams.length === 0) {
        // ... create team logic ...
        toast.error("Please create a team first!");
        return;
      }
      const teamToUse = validMyTeams[0];

      // Proceed to Bulk Payment/Join
      handleBulkPaymentConfirm(contestsToJoin, teamToUse);
      return;
    }

    // MULTI ENTRY LOGIC (Same Contest, Multiple Teams)
    // Get IDs of teams already joined in this contest
    // Assuming myJoinedLeagues contains entries with teamid (sometimes as string "1", sometimes "1,2")
    // We need to parse robustly.
    const joinedTeamIds = new Set<number>();
    myJoinedLeagues.forEach((j: any) => {
      if (Number(j.challenge_id) === Number(selectedContestForMultiEntry.id)) {
        // If teamid is comma separated or single
        const ids = String(j.teamid || "").split(",");
        ids.forEach((id) => {
          if (id.trim()) joinedTeamIds.add(Number(id));
        });
      }
    });

    // Check if user has INVALID joined teams (already joined)
    // Filter out teams that are already in this contest
    const matchTeams = validMyTeams.filter((team: any) => {
      const isAlreadyIn = joinedTeamIds.has(Number(team.teamid || team.id));
      if (isAlreadyIn) return false;

      const team1Match =
        typeof match.team1 === "string" ? match.team1 : match.team1?.name;
      const team2Match =
        typeof match.team2 === "string" ? match.team2 : match.team2?.name;

      const teamTeam1 =
        typeof team.match?.team1 === "string"
          ? team.match.team1
          : team.match?.team1?.name;

      const teamTeam2 =
        typeof team.match?.team2 === "string"
          ? team.match.team2
          : team.match?.team2?.name;

      return (
        (teamTeam1 === team1Match && teamTeam2 === team2Match) ||
        (teamTeam1 === team2Match && teamTeam2 === team1Match)
      );
    });

    if (matchTeams.length > 0) {
      if (matchTeams.length >= finalMultiplier) {
        // User has enough teams.
        // User Request: "user will select the team".
        // SO: We show the selector with these teams available.
        // We can pre-select for convenience, or leave empty.
        // Let's pre-select the count they asked for, but show the selector.

        const teamsToPreSelect = matchTeams
          .slice(0, finalMultiplier)
          .map((t: any) => t.teamid || t.id);

        setSelectedContest(selectedContestForMultiEntry);
        // setMyTeams(matchTeams); // Show only available unjoined teams
        setSelectedTeamsForMultiEntry(teamsToPreSelect);
        setShowTeamSelector(true);
        // Note: We do NOT go to payment immediately. User confirms selection in the sheet.
      } else {
        // User has some teams but less than requested.
        // Calculate how many they HAVE (total) vs how many AVAILABLE (unjoined)
        const totalMatchTeams = validMyTeams.length;
        const alreadyJoinedCount = totalMatchTeams - matchTeams.length;

        if (alreadyJoinedCount > 0 && matchTeams.length < finalMultiplier) {
          toast.info(
            `You have ${matchTeams.length} available teams (${alreadyJoinedCount} already joined). Please create ${finalMultiplier - matchTeams.length} more teams.`,
          );
        } else {
          toast.info(
            `You have ${matchTeams.length} teams. Please create ${finalMultiplier - matchTeams.length} more teams to join ${finalMultiplier} times.`,
          );
        }

        // Store multiplier logic for "create team" flow
        localStorage.setItem(
          "pendingMultiEntry",
          JSON.stringify({
            multiplier: finalMultiplier,
            contestId: selectedContestForMultiEntry.id,
          }),
        );
        onNavigate("createTeam", {
          match,
          contest: selectedContestForMultiEntry,
        });
      }
    } else {
      // Navigate to create team, store contest and multiplier
      localStorage.setItem(
        "pendingMultiEntry",
        JSON.stringify({
          multiplier: finalMultiplier,
          contestId: selectedContestForMultiEntry.id,
        }),
      );
      onNavigate("createTeam", {
        match,
        contest: selectedContestForMultiEntry,
      });
    }
  };

  const handleBulkPaymentConfirm = async (
    contestsToJoin: Contest[],
    team: any,
  ) => {
    const totalCost = contestsToJoin.reduce((sum, c) => sum + c.entryFee, 0);

    if (userBalance < totalCost) {
      toast.error(
        `Insufficient balance for ${contestsToJoin.length} contests (Total: ${totalCost})`,
      );
      return;
    }

    // We can iterate and join
    // Or show a confirmation dialog?
    // For speed, let's just toast and do it (implied confirmation in "Select Entry Count")
    // Actually, handlePaymentConfirm usually shows a modal.
    // But here we want automation.

    try {
      toast.loading(`Joining ${contestsToJoin.length} contests...`);

      let successCount = 0;
      for (const contest of contestsToJoin) {
        const payload = {
          matchkey: String(matchkey),
          challengeid: String(contest.id),
          teamid: String(team.teamid || team.id),
          type: "single",
          times: 1,
        };
        await joinLeagueMutation.mutateAsync(payload);
        successCount++;
      }

      toast.dismiss();
      toast.success(`Successfully joined ${successCount} contests!`);

      setUserBalance(userBalance - totalCost);
      refetchMyJoinedLeagues();
      // Reset
      setBulkJoinContests([]);
      setIsBulkJoin(false);
      setMultiEntryMultiplier(1);
      setManualEntryValue("");
    } catch (error: any) {
      toast.dismiss();
      toast.error("Error joining some contests");
      console.error(error);
      refetchMyJoinedLeagues();
    }
  };

  const handleTeamToggle = (teamId: number) => {
    setSelectedTeamsForMultiEntry((prev) => {
      if (prev.includes(teamId)) {
        return prev.filter((id) => id !== teamId);
      }
      return [...prev, teamId];
    });
  };

  const handleMultiTeamJoin = () => {
    if (!selectedContest) return;

    if (selectedTeamsForMultiEntry.length === 0) {
      toast.error("Please select at least one team");
      return;
    }

    const selectedTeams = myTeams.filter((team: any) =>
      selectedTeamsForMultiEntry.includes(team.teamid || team.id),
    );

    setShowTeamSelector(false);
    setSelectedTeamForPayment(selectedTeams);
    setContestForPayment(selectedContest);
    setShowPaymentConfirmation(true);
  };

  const handleTeamSelected = (team: any) => {
    if (!selectedContest) return;

    // Check if this is a multi-entry contest
    const allowMultiEntry = selectedContest.multiEntry === true;

    if (allowMultiEntry) {
      // For multi-entry, toggle team selection (don't close dialog)
      handleTeamToggle(team.teamid || team.id);
      return; // Don't proceed to payment
    }

    // For single entry contests, continue with original logic
    if (!selectedContest) return;

    // Get pending multi-entry data (defaults to 1 for single entries)
    const pendingMultiEntry = JSON.parse(
      localStorage.getItem("pendingMultiEntry") || '{"multiplier": 1}',
    );
    const multiplier = pendingMultiEntry.multiplier || 1;

    // Close team selector
    setShowTeamSelector(false);

    // Store selected team and contest for payment confirmation
    setSelectedTeamForPayment([team]);
    setContestForPayment(selectedContest);
    setPaymentMultiplier(multiplier);

    // Show payment confirmation dialog
    setShowPaymentConfirmation(true);
  };

  console.log("contestForPayment", contestForPayment);
  console.log("selectedTeamForPayment", selectedTeamForPayment);
  console.log("paymentMultiplier", paymentMultiplier);

  const handlePaymentConfirm = async () => {
    if (!contestForPayment || selectedTeamForPayment.length === 0) return;

    const totalCost =
      contestForPayment.entryFee * selectedTeamForPayment.length;

    if (userBalance < totalCost) {
      toast.error("Insufficient balance");
      return;
    }

    try {
      const times = selectedTeamForPayment.length;

      const payload = {
        matchkey: String(matchkey),
        challengeid: String(contestForPayment.id),
        teamid: selectedTeamForPayment.map((t) => t.teamid || t.id).join(","),
        type: paymentMultiplier > 1 ? "multi" : "single",
        times: paymentMultiplier,
      };

      console.log("JOIN LEAGUE PAYLOAD:", payload);
      // return
      // return

      await joinLeagueMutation.mutateAsync(payload);

      toast.success(
        `Successfully joined ${contestForPayment.name} with ${selectedTeamForPayment.length} team(s)`,
      );

      setUserBalance(userBalance - totalCost);
      refetchMyJoinedLeagues();

      setShowPaymentConfirmation(false);
      setSelectedContest(null);
      setContestForPayment(null);
      setSelectedTeamForPayment([]);
      setSelectedTeamsForMultiEntry([]);
      setPaymentMultiplier(1);
      setManualEntryValue("");

      onNavigate("contests", { match });
    } catch (error: any) {
      console.error("JOIN ERROR:", error);
      toast.error(
        error?.response?.data?.message ||
          "Unable to join contest. Please try again.",
      );
    }
  };

  const filtered =
    selectedFilter === "All"
      ? contests
      : contests.filter((c) => c.category === selectedFilter);

  const groupedContests = filtered.reduce(
    (acc, contest) => {
      if (!acc[contest.category]) acc[contest.category] = [];
      acc[contest.category].push(contest);
      return acc;
    },
    {} as { [key: string]: Contest[] },
  );

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  // Mock leaderboard data
  const leaderboardData = selectedContest?.joinTeams?.length
    ? selectedContest.joinTeams.map((team: any, index: number) => ({
        rank: team.rank || index + 1,
        username:
          team.team ||
          team.teamname ||
          team.username ||
          team.user?.name ||
          "Unknown Player",
        teamName: `Team ${index + 1}`,
        points: team.points || team.totalpoints || 0,
        avatar: team.avatar || "🏏",
      }))
    : [];

  // Prediction handlers
  const handlePredictionOptionClick = (prediction: any, option: string) => {
    // Check if prediction is full
    const predictionState = getPredictionState(prediction.id);
    if (predictionState.spotsFilled >= 2) return;

    // Only select the option, don't open payment dialog
    setSelectedPrediction(prediction);
    setSelectedOption(option);
  };

  const handleMakePredictionClick = (prediction: any) => {
    // Check if user has selected an option
    if (!selectedOption || selectedPrediction?.id !== prediction.id) {
      toast.error("Please select an option first");
      return;
    }

    // Open payment dialog
    setPredictionMultiplier(1);
    setManualPredictionValue("");
    setShowPredictionDialog(true);
  };

  const getPredictionState = (predictionId: number) => {
    const userPredictions = predictions.filter(
      (p) => p.predictionId === predictionId && p.matchId === match?.id,
    );

    // Count spots filled (each multiplier counts as 1 spot for the purpose of matching)
    const spotsFilled =
      userPredictions.length > 0
        ? Math.min(
            userPredictions.reduce((sum, p) => sum + p.multiplier, 0),
            2,
          )
        : 0;
    const hasUserJoined = userPredictions.length > 0;
    const userOption = hasUserJoined ? userPredictions[0].selectedOption : null;

    return { spotsFilled, hasUserJoined, userOption, userPredictions };
  };

  const handlePredictionConfirm = () => {
    if (!selectedPrediction || !selectedOption) return;

    const finalMultiplier = manualPredictionValue
      ? parseInt(manualPredictionValue)
      : predictionMultiplier;
    const totalCost = selectedPrediction.entryFee * finalMultiplier;

    // Check balance
    if (userBalance < totalCost) {
      alert(
        `Insufficient balance! You need ${Math.floor(totalCost)} USDT but have ${Math.floor(userBalance)} USDT.`,
      );
      return;
    }

    // Deduct balance
    const newBalance = userBalance - totalCost;
    setUserBalance(newBalance);

    // Update user balance in localStorage
    const user = JSON.parse(localStorage.getItem("fantasyUser") || "{}");
    user.balance = newBalance;
    localStorage.setItem("fantasyUser", JSON.stringify(user));

    // Add prediction entry
    const newPrediction = {
      id: Date.now(),
      predictionId: selectedPrediction.id,
      question: selectedPrediction.question,
      selectedOption: selectedOption,
      entryFee: selectedPrediction.entryFee,
      winningAmount: selectedPrediction.winningAmount,
      multiplier: finalMultiplier,
      totalCost: totalCost,
      matchId: match?.id || 1,
      joinedAt: Date.now(),
      status: "pending", // pending, confirmed, won, lost
    };

    const updatedPredictions = [...predictions, newPrediction];
    setPredictions(updatedPredictions);
    localStorage.setItem("predictions", JSON.stringify(updatedPredictions));

    setShowPredictionDialog(false);
    setSelectedPrediction(null);
    setSelectedOption("");
  };

  const getCaptain = (team: any) =>
    team.player?.find((p: any) => p.captain === 1);

  const getViceCaptain = (team: any) =>
    team.player?.find((p: any) => p.vicecaptain === 1);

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

      {/* Premium Header with Dark Glassmorphism */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="relative z-50 backdrop-blur-2xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] border-b border-white/10 shadow-2xl"
      >
        {/* Top Bar with Match Info */}
        <div className="relative px-2 py-4">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("home")}
              className="w-11 h-11 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl flex items-center justify-center hover:from-white/20 hover:to-white/10 border border-white/20 transition-all shadow-lg flex-shrink-0"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </motion.button>

            {/* Match Info - Inline */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex-1 relative overflow-hidden rounded-xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 shadow-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#e63946]/10 via-[#fcbf49]/5 to-[#e63946]/10"></div>

              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#fcbf49] to-transparent opacity-60"></div>

              <div className="relative p-2">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-white text-xs">
                    {match?.team1?.name || "Team 1"}
                  </span>
                  <div className="relative flex-shrink-0">
                    <div className="w-6 h-6 rotate-45 bg-gradient-to-br from-[#e63946] to-[#c52a36] rounded-lg shadow-lg shadow-[#e63946]/50 flex items-center justify-center">
                      <span className="text-xs text-white -rotate-45">VS</span>
                    </div>
                  </div>
                  <span className="text-white text-xs">
                    {match?.team2?.name || "Team 2"}
                  </span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            </motion.div>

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
                {match?.timeRemaining}
              </motion.p>
            </motion.div>

            {/* Wallet */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("myAssets")}
              className="flex items-center gap-2 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl px-3 py-2 rounded-xl border border-white/20 shadow-lg flex-shrink-0 hover:from-white/20 hover:to-white/10 transition-all"
            >
              <Wallet className="w-4 h-4 text-white" />
              <p className="text-sm text-white mb-0 leading-tight">
                {Math.floor(userBalance)} USDT
              </p>
            </motion.button>
          </div>
        </div>

        {/* Premium Tabs */}
        <div className="relative px-5 pb-4">
          <div className="flex gap-2 bg-white/5 backdrop-blur-xl rounded-2xl p-1.5 border border-white/10 shadow-lg">
            {[
              { id: "contests", label: "Contests", count: contests.length },
              // { id: 'prediction', label: 'Prediction', count: 0 }
            ].map((tab) => (
              <motion.button
                key={tab.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSelectedTab(tab.id);
                }}
                className={`flex-1 relative py-3 px-4 rounded-xl transition-all ${
                  selectedTab === tab.id
                    ? "bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white shadow-lg"
                    : "text-white/60 hover:text-white/80"
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <span className="text-sm">{tab.label}</span>
                  {tab.count > 0 && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs ${
                        selectedTab === tab.id
                          ? "bg-white/20 text-white"
                          : "bg-white/10 text-white/60"
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-32">
        {selectedTab === "contests" && (
          <div className="relative">
            {/* Filters */}
            <div className="sticky top-0 z-40 backdrop-blur-xl bg-[#1a1a2e]/80 border-b border-white/10">
              <div className="p-4">
                <div className="flex gap-3 overflow-x-auto px-4 py-2">
                  <button
                    onClick={() => setSelectedFilter("All")}
                    className={`px-4 py-2 rounded-xl text-sm font-medium ${
                      selectedFilter === "All"
                        ? "bg-gradient-to-r from-[#7b2ff7] to-[#f107a3] text-white"
                        : "bg-white/10 text-gray-300 hover:bg-white/20"
                    }`}
                  >
                    All
                  </button>

                  {categories
                    .filter((cat) => cat.count > 0)
                    .map((cat) => (
                      <button
                        key={cat.name}
                        onClick={() => setSelectedFilter(cat.name)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap ${
                          selectedFilter === cat.name
                            ? "bg-gradient-to-r from-[#7b2ff7] to-[#f107a3] text-white"
                            : "bg-white/10 text-gray-300 hover:bg-white/20"
                        }`}
                      >
                        {(() => {
                          const Icon = getCategoryIcon(cat.name);
                          return <Icon className="w-4 h-4" />;
                        })()}
                        {cat.name} ({cat.count})
                      </button>
                    ))}
                </div>
              </div>
            </div>

            {/* Contest Categories */}
            <div className="p-4 space-y-5 relative z-10">
              {Object.entries(groupedContests).map(
                ([category, categoryContests], categoryIdx) => {
                  const Icon = getCategoryIcon(category);
                  const isExpanded = expandedCategories[category];
                  const displayContests = isExpanded
                    ? categoryContests
                    : categoryContests.slice(0, 2);

                  // Define unique category colors
                  const categoryColors = {
                    "Mega Contest": {
                      gradient: "from-[#06b6d4] via-[#22d3ee] to-[#67e8f9]",
                      lightGradient:
                        "from-[#06b6d4]/20 via-[#22d3ee]/20 to-[#67e8f9]/20",
                      borderColor: "border-[#06b6d4]/30",
                      glowColor: "shadow-[#06b6d4]/20",
                      iconColor: "text-[#06b6d4]",
                      textColor: "text-[#06b6d4]",
                      bgGradient: "from-[#06b6d4]/10 to-[#22d3ee]/5",
                      progressGradient: "from-[#06b6d4] to-[#22d3ee]",
                    },
                    "Hot Contest": {
                      gradient: "from-[#1B4079] via-[#2563eb] to-[#3b82f6]",
                      lightGradient:
                        "from-[#1B4079]/20 via-[#2563eb]/20 to-[#3b82f6]/20",
                      borderColor: "border-[#1B4079]/30",
                      glowColor: "shadow-[#1B4079]/20",
                      iconColor: "text-[#3b82f6]",
                      textColor: "text-[#3b82f6]",
                      bgGradient: "from-[#1B4079]/10 to-[#2563eb]/5",
                      progressGradient: "from-[#1B4079] to-[#2563eb]",
                    },
                    "Head to Head": {
                      gradient: "from-[#8b5cf6] via-[#a78bfa] to-[#c4b5fd]",
                      lightGradient:
                        "from-[#8b5cf6]/10 via-[#a78bfa]/10 to-[#c4b5fd]/10",
                      borderColor: "border-[#8b5cf6]/30",
                      glowColor: "shadow-[#8b5cf6]/20",
                      iconColor: "text-[#8b5cf6]",
                      textColor: "text-[#8b5cf6]",
                      bgGradient: "from-[#8b5cf6]/10 to-[#a78bfa]/5",
                      progressGradient: "from-[#8b5cf6] to-[#a78bfa]",
                    },
                    "Winner Take All": {
                      gradient: "from-[#f77f00] via-[#ff9500] to-[#ffaa00]",
                      lightGradient:
                        "from-[#f77f00]/10 via-[#ff9500]/10 to-[#ffaa00]/10",
                      borderColor: "border-[#f77f00]/30",
                      glowColor: "shadow-[#f77f00]/20",
                      iconColor: "text-[#f77f00]",
                      textColor: "text-[#f77f00]",
                      bgGradient: "from-[#f77f00]/10 to-[#ff9500]/5",
                      progressGradient: "from-[#f77f00] to-[#ff9500]",
                    },
                    "Small Leagues": {
                      gradient: "from-[#009C1A] via-[#00b82e] to-[#00d636]",
                      lightGradient:
                        "from-[#009C1A]/10 via-[#00b82e]/10 to-[#00d636]/10",
                      borderColor: "border-[#009C1A]/30",
                      glowColor: "shadow-[#009C1A]/20",
                      iconColor: "text-[#009C1A]",
                      textColor: "text-[#009C1A]",
                      bgGradient: "from-[#009C1A]/10 to-[#00b82e]/5",
                      progressGradient: "from-[#009C1A] to-[#00b82e]",
                    },
                    "Practice Contest": {
                      gradient: "from-[#3b82f6] via-[#60a5fa] to-[#93c5fd]",
                      lightGradient:
                        "from-[#3b82f6]/10 via-[#60a5fa]/10 to-[#93c5fd]/10",
                      borderColor: "border-[#3b82f6]/30",
                      glowColor: "shadow-[#3b82f6]/20",
                      iconColor: "text-[#3b82f6]",
                      textColor: "text-[#3b82f6]",
                      bgGradient: "from-[#3b82f6]/10 to-[#60a5fa]/5",
                      progressGradient: "from-[#3b82f6] to-[#60a5fa]",
                    },
                  };

                  const currentColor =
                    categoryColors[category as keyof typeof categoryColors] ||
                    categoryColors["Mega Contest"];

                  return (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: categoryIdx * 0.15,
                        type: "spring",
                        stiffness: 100,
                      }}
                      className="relative"
                    >
                      {/* Premium Category Header with Category Colors */}
                      <motion.div
                        whileHover={{ scale: 1.01, y: -2 }}
                        onClick={() => toggleCategory(category)}
                        className="relative mb-3 cursor-pointer group overflow-hidden"
                      >
                        {/* Glassmorphism Card with Category Color Tint */}
                        <div
                          className={`relative bg-gradient-to-br ${currentColor.bgGradient} backdrop-blur-xl rounded-2xl border-2 ${currentColor.borderColor} ${currentColor.glowColor} shadow-2xl overflow-hidden`}
                        >
                          {/* Animated Gradient Overlay */}
                          <motion.div
                            className={`absolute inset-0 bg-gradient-to-r ${currentColor.lightGradient} opacity-0 group-hover:opacity-100 transition-opacity`}
                          />

                          {/* Main Content */}
                          <div className="relative px-4 py-2.5">
                            <div className="flex items-center justify-between gap-4">
                              {/* Left Section - Icon & Info */}
                              <div className="flex items-center gap-3 flex-1 min-w-0">
                                {/* Icon with Category Color */}
                                <motion.div
                                  whileHover={{ scale: 1.05, rotate: 5 }}
                                  whileTap={{ scale: 0.95 }}
                                  className={`relative w-10 h-10 rounded-lg border-2 ${currentColor.borderColor} bg-gradient-to-br ${currentColor.bgGradient} flex items-center justify-center ${currentColor.glowColor} shadow-lg`}
                                >
                                  <Icon
                                    className={`w-5 h-5 ${currentColor.iconColor} relative z-10`}
                                  />
                                </motion.div>

                                {/* Category Info */}
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-0.5">
                                    <h3 className="text-white mb-0 text-[0.96rem]">
                                      {category}
                                    </h3>
                                  </div>
                                  <p className="text-white/60 text-[0.7rem] mb-0">
                                    {categoryContests.length}{" "}
                                    {categoryContests.length === 1
                                      ? "contest"
                                      : "contests"}
                                  </p>
                                </div>
                              </div>

                              {/* Right Section - Expand Button */}
                              <motion.div
                                animate={{
                                  rotate: isExpanded ? 90 : 0,
                                }}
                                transition={{
                                  type: "spring",
                                  stiffness: 260,
                                  damping: 20,
                                }}
                                className={`w-8 h-8 rounded-lg border-2 ${currentColor.borderColor} bg-gradient-to-br ${currentColor.bgGradient} flex items-center justify-center`}
                              >
                                <ChevronRight className="w-4 h-4 text-white/70" />
                              </motion.div>
                            </div>
                          </div>

                          {/* Bottom Accent Line with Category Color */}
                          <motion.div
                            className={`h-1 bg-gradient-to-r ${currentColor.gradient}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: 0.5,
                              delay: categoryIdx * 0.1,
                            }}
                          />
                        </div>
                      </motion.div>

                      {/* Contest Cards */}
                      <div className="space-y-2">
                        <AnimatePresence>
                          {displayContests.map((contest, idx) => (
                            <motion.div
                              key={contest.id}
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              transition={{ delay: idx * 0.05 }}
                              whileHover={{ y: -4, scale: 1.02 }}
                              onClick={() => {
                                setSelectedContest(contest);
                                setShowContestDetails(true);
                              }}
                              className={`relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border-2 ${currentColor.borderColor} hover:border-opacity-50 transition-all cursor-pointer group`}
                            >
                              {/* Hover Glow Effect */}
                              <motion.div
                                className={`absolute inset-0 bg-gradient-to-r from-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity`}
                              />

                              {/* Main Content - Compact Horizontal Layout */}
                              <div className="relative">
                                {/* Header */}
                                <div className="p-3 border-b border-white/10">
                                  <div className="flex items-start gap-2">
                                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#009C1A]/20 to-[#007A15]/20 border border-[#009C1A]/30 flex items-center justify-center flex-shrink-0">
                                      <Trophy className="w-3.5 h-3.5 text-[#009C1A]" />
                                    </div>

                                    <div className="flex-1">
                                      <div className="flex items-center gap-2">
                                        <span className="bg-gradient-to-r from-[#e63946] to-[#f77f00] bg-clip-text text-transparent text-sm">
                                          Prize:{" "}
                                          <span className="font-black text-lg">
                                            {contest.prizePool}
                                          </span>
                                        </span>
                                        <span className="text-white/40">•</span>
                                        <span className="text-[#009C1A] text-sm">
                                          Entry:{" "}
                                          <span className="font-bold text-[0.95rem]">
                                            {contest.entryFee} USDT
                                          </span>
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Content: Prize Info Grid */}
                                <div className="p-3 space-y-2.5">
                                  {/* Progress Bar */}
                                  <div className="bg-white/5 backdrop-blur-sm rounded-lg p-1.5 border border-white/10">
                                    <div className="flex items-center justify-between text-xs mb-1">
                                      <span className="text-white/80">
                                        Total:{" "}
                                        {contest.totalSpots.toLocaleString()}{" "}
                                        spots
                                      </span>
                                      <span className="text-white/60">
                                        {contest.spotsLeft.toLocaleString()}{" "}
                                        spots left
                                      </span>
                                    </div>
                                    <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden">
                                      <motion.div
                                        initial={{ width: 0 }}
                                        animate={{
                                          width: `${((contest.totalSpots - contest.spotsLeft) / contest.totalSpots) * 100}%`,
                                        }}
                                        transition={{
                                          duration: 1,
                                          ease: "easeOut",
                                        }}
                                        className="h-full bg-gradient-to-r from-[#e63946] to-[#f77f00] rounded-full shadow-lg"
                                      ></motion.div>
                                    </div>
                                  </div>

                                  {/* Badges */}
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    {contest.guaranteed && (
                                      <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-white/5 rounded-md border border-white/10 relative overflow-hidden"
                                      >
                                        <CheckCircle2 className="w-2.5 h-2.5 text-white/60" />
                                        <span className="text-[0.6rem] text-white/60 relative z-10">
                                          Guaranteed
                                        </span>
                                      </motion.div>
                                    )}
                                    {contest.multiEntry && (
                                      <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.05 }}
                                        className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-white/5 rounded-md border border-white/10"
                                      >
                                        <Users2 className="w-2.5 h-2.5 text-white/60" />
                                        <span className="text-[0.6rem] text-white/60">
                                          Multi
                                        </span>
                                      </motion.div>
                                    )}
                                    <motion.div
                                      initial={{ opacity: 0, scale: 0.8 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      transition={{ delay: 0.1 }}
                                      className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-white/5 rounded-md border border-white/10"
                                    >
                                      <Award className="w-2.5 h-2.5 text-white/60" />
                                      <span className="text-[0.6rem] text-white/60">
                                        {contest.winners} Winners
                                      </span>
                                    </motion.div>
                                  </div>
                                </div>

                                {/* Footer */}
                                <div className="p-3 bg-white/5 border-t border-white/10">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                      <Trophy className="w-3 h-3 text-white/40" />
                                      <span className="text-white/60 text-sm">
                                        1st Prize:{" "}
                                        <span className="font-bold text-[#fcbf49]">
                                          {contest.firstPrize}
                                        </span>
                                      </span>
                                    </div>

                                    <motion.button
                                      whileHover={{
                                        scale:
                                          isAlreadyJoined(contest.id) &&
                                          !contest.multiEntry
                                            ? 1
                                            : 1.05,
                                      }}
                                      whileTap={{
                                        scale:
                                          isAlreadyJoined(contest.id) &&
                                          !contest.multiEntry
                                            ? 1
                                            : 0.95,
                                      }}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (
                                          isAlreadyJoined(contest.id) &&
                                          !contest.multiEntry
                                        ) {
                                          return;
                                        }
                                        handleContestEntry(contest);
                                      }}
                                      disabled={
                                        isAlreadyJoined(contest.id) &&
                                        !contest.multiEntry
                                      }
                                      className={`px-4 py-1.5 rounded-lg shadow-lg flex items-center gap-1.5 ${
                                        isAlreadyJoined(contest.id) &&
                                        !contest.multiEntry
                                          ? "bg-white/10 text-white/50 cursor-not-allowed"
                                          : "bg-gradient-to-r from-[#009C1A] to-[#007A15] text-white"
                                      }`}
                                    >
                                      <span>
                                        {isAlreadyJoined(contest.id) &&
                                        !contest.multiEntry
                                          ? "Joined"
                                          : contest.multiEntry &&
                                              getJoinCount(contest.id) > 0
                                            ? `Join (${getJoinCount(contest.id)})`
                                            : "Join"}
                                      </span>
                                      <span
                                        className={`px-1.5 py-0.5 rounded-md ${isAlreadyJoined(contest.id) && !contest.multiEntry ? "bg-white/10" : "bg-white/20"}`}
                                      >
                                        {contest.entryFee} USDT
                                      </span>
                                    </motion.button>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  );
                },
              )}
            </div>
          </div>
        )}

        {selectedTab === "prediction" && (
          <div className="relative min-h-screen">
            {/* Prediction Content */}
            <div className="p-4 space-y-5">
              {/* Prediction Contests */}
              {[
                {
                  id: 1,
                  question: "Who will win the match?",
                  options: [
                    typeof match.team1 === "string"
                      ? match.team1
                      : match.team1?.name,
                    typeof match.team2 === "string"
                      ? match.team2
                      : match.team2?.name,
                  ],
                  entryFee: 10,
                  winningAmount: 18,
                  icon: Trophy,
                  gradient: "from-[#e63946] to-[#f77f00]",
                  iconColor: "text-[#e63946]",
                  spotsFilled: 0,
                  totalSpots: 2,
                },
                {
                  id: 2,
                  question: "Who will score more runs?",
                  options: ["V Kohli", "R Sharma"],
                  entryFee: 5,
                  winningAmount: 9,
                  icon: TrendingUp,
                  gradient: "from-[#f77f00] to-[#fcbf49]",
                  iconColor: "text-[#f77f00]",
                  spotsFilled: 1,
                  totalSpots: 2,
                },
                {
                  id: 3,
                  question: "Who will take more wickets?",
                  options: ["J Bumrah", "M Shami"],
                  entryFee: 15,
                  winningAmount: 27,
                  icon: Target,
                  gradient: "from-[#e63946] to-[#c52a36]",
                  iconColor: "text-[#e63946]",
                  spotsFilled: 0,
                  totalSpots: 2,
                },
                {
                  id: 4,
                  question: "Who will hit more sixes?",
                  options: ["H Pandya", "S Yadav"],
                  entryFee: 20,
                  winningAmount: 36,
                  icon: Zap,
                  gradient: "from-[#fcbf49] to-[#f77f00]",
                  iconColor: "text-[#fcbf49]",
                  spotsFilled: 2,
                  totalSpots: 2,
                },
                {
                  id: 5,
                  question: "Who will hit more 4s?",
                  options: ["R Jadeja", "A Rahane"],
                  entryFee: 8,
                  winningAmount: 14,
                  icon: Star,
                  gradient: "from-[#009C1A] to-[#007A15]",
                  iconColor: "text-[#009C1A]",
                  spotsFilled: 0,
                  totalSpots: 2,
                },
                {
                  id: 6,
                  question: "Which team will make more runs?",
                  options: [
                    typeof match.team1 === "string"
                      ? match.team1
                      : match.team1?.name,
                    typeof match.team2 === "string"
                      ? match.team2
                      : match.team2?.name,
                  ],
                  entryFee: 25,
                  winningAmount: 45,
                  icon: Award,
                  gradient: "from-[#e63946] to-[#f77f00]",
                  iconColor: "text-[#e63946]",
                  spotsFilled: 1,
                  totalSpots: 2,
                },
                {
                  id: 7,
                  question: "Which team will take more wickets?",
                  options: [
                    typeof match.team1 === "string"
                      ? match.team1
                      : match.team1?.name,
                    typeof match.team2 === "string"
                      ? match.team2
                      : match.team2?.name,
                  ],
                  entryFee: 12,
                  winningAmount: 21,
                  icon: Swords,
                  gradient: "from-[#f77f00] to-[#fcbf49]",
                  iconColor: "text-[#f77f00]",
                  spotsFilled: 0,
                  totalSpots: 2,
                },
              ].map((prediction, index) => {
                const predictionState = getPredictionState(prediction.id);
                const isFull =
                  predictionState.spotsFilled >= prediction.totalSpots;
                const isWaiting = predictionState.spotsFilled === 1;

                return (
                  <motion.div
                    key={prediction.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition-all"
                  >
                    {/* Header */}
                    <div className="p-3 border-b border-white/10">
                      <div className="flex items-start gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-lg bg-gradient-to-br from-[#009C1A]/20 to-[#007A15]/20 border border-[#009C1A]/30 flex items-center justify-center flex-shrink-0`}
                        >
                          <prediction.icon
                            className={`w-4 h-4 text-[#009C1A]`}
                          />
                        </div>

                        <div className="flex-1">
                          <h3 className="text-white mb-1">
                            {prediction.question}
                          </h3>
                          <div className="flex items-center gap-2">
                            <span className="text-[#009C1A] text-sm">
                              Entry:{" "}
                              <span className="font-bold text-[0.95rem]">
                                {prediction.entryFee} USDT
                              </span>
                            </span>
                            <span className="text-white/40">•</span>
                            <span className="text-[#fcbf49] text-sm">
                              Win:{" "}
                              <span className="font-bold text-[0.95rem]">
                                {prediction.winningAmount} USDT
                              </span>
                            </span>
                          </div>
                        </div>

                        {isFull && (
                          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#e63946]/20 border border-[#e63946]/30">
                            <Lock className="w-2.5 h-2.5 text-[#e63946]" />
                            <span className="text-xs text-[#e63946]">Full</span>
                          </div>
                        )}

                        {isWaiting && (
                          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#fcbf49]/20 border border-[#fcbf49]/30">
                            <Clock className="w-2.5 h-2.5 text-[#fcbf49]" />
                            <span className="text-xs text-[#fcbf49]">
                              1 waiting
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Options */}
                    <div className="p-3 space-y-2.5">
                      <p className="text-white/60 text-sm mb-2.5">
                        Choose your prediction:
                      </p>

                      <div className="grid grid-cols-2 gap-2.5">
                        {prediction.options.map((option, optionIndex) => {
                          const predictionState = getPredictionState(
                            prediction.id,
                          );
                          const isUserOption =
                            predictionState.hasUserJoined &&
                            predictionState.userOption === option;
                          const isOpponentOption =
                            predictionState.hasUserJoined &&
                            predictionState.userOption !== option &&
                            predictionState.spotsFilled === 2;
                          const isCurrentlySelected =
                            selectedPrediction?.id === prediction.id &&
                            selectedOption === option;

                          return (
                            <motion.button
                              key={`prediction-${prediction.id}-${optionIndex}`}
                              whileHover={{ scale: isFull ? 1 : 1.02 }}
                              whileTap={{ scale: isFull ? 1 : 0.98 }}
                              disabled={isFull}
                              onClick={() =>
                                !isFull &&
                                handlePredictionOptionClick(prediction, option)
                              }
                              className={`relative overflow-hidden p-3 rounded-lg border transition-all ${
                                isUserOption
                                  ? "bg-[#009C1A]/20 border-[#009C1A] ring-2 ring-[#009C1A]/50"
                                  : isOpponentOption
                                    ? "bg-[#e63946]/20 border-[#e63946] ring-2 ring-[#e63946]/50"
                                    : isCurrentlySelected
                                      ? "bg-[#fcbf49]/20 border-[#fcbf49] ring-2 ring-[#fcbf49]/50"
                                      : isFull
                                        ? "bg-white/5 border-white/10 cursor-not-allowed opacity-50"
                                        : "bg-white/10 border-white/20 hover:border-white/40 hover:bg-white/15"
                              }`}
                            >
                              <div className="relative z-10">
                                <p className="text-white text-center mb-0">
                                  {option}
                                </p>
                                {isUserOption && (
                                  <p className="text-[#009C1A] text-xs text-center mb-0 mt-1">
                                    Your Pick
                                  </p>
                                )}
                                {isOpponentOption && (
                                  <p className="text-[#e63946] text-xs text-center mb-0 mt-1">
                                    Opponent
                                  </p>
                                )}
                                {isCurrentlySelected && !isUserOption && (
                                  <p className="text-[#fcbf49] text-xs text-center mb-0 mt-1">
                                    Selected
                                  </p>
                                )}
                              </div>

                              {!isFull && !isUserOption && (
                                <motion.div
                                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                                  initial={{ x: "-100%" }}
                                  whileHover={{ x: "100%" }}
                                  transition={{ duration: 0.5 }}
                                />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="p-3 bg-white/5 border-t border-white/10">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-white/40" />
                          <span className="text-white/60 text-sm">
                            {prediction.spotsFilled}/{prediction.totalSpots}{" "}
                            spots filled
                          </span>
                        </div>

                        {!isFull ? (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              handleMakePredictionClick(prediction)
                            }
                            className={`px-5 py-1.5 rounded-lg bg-gradient-to-r ${prediction.gradient} text-white shadow-lg flex items-center gap-1.5`}
                          >
                            <span>
                              {isWaiting ? "Join & Confirm" : "Make Prediction"}
                            </span>
                            <span className="bg-white/20 px-1.5 py-0.5 rounded-md">
                              {prediction.entryFee} USDT
                            </span>
                          </motion.button>
                        ) : (
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#009C1A]" />
                            <span className="text-white/80 text-sm">
                              Confirmed
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Glow effect for available predictions */}
                    {!isFull && (
                      <div
                        className={`absolute inset-0 rounded-xl bg-gradient-to-r ${prediction.gradient} opacity-0 hover:opacity-10 blur-xl -z-10 transition-all duration-500`}
                      ></div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Premium Footer with My Contests and My Teams Buttons */}
      <motion.footer
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
        className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none"
      >
        <div className="relative pointer-events-auto">
          <div className="relative px-2 py-4">
            <div className="grid grid-cols-2 gap-1">
              {selectedTab === "contests" ? (
                <>
                  {/* My Contests Button */}
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() =>
                      onNavigate("myContests", {
                        match: match,
                        origin: "contests",
                      })
                    }
                    className="relative overflow-hidden rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl hover:border-white/30 transition-all group"
                  >
                    {/* Animated background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#e63946]/0 via-[#e63946]/10 to-[#e63946]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <div className="relative p-3 flex flex-row items-center gap-2.5 bg-gradient-to-br from-[#1a1a2e]/95 to-[#0f0f1e]/95 backdrop-blur-xl">
                      {/* Icon Container */}
                      <motion.div
                        whileHover={{ rotate: 5, scale: 1.1 }}
                        className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#009C1A]/20 to-[#007A15]/20 border border-[#009C1A]/30 flex items-center justify-center shadow-lg flex-shrink-0"
                      >
                        <Trophy className="w-5 h-5 text-[#009C1A]" />
                      </motion.div>

                      {/* Text */}
                      <div className="text-left flex-1">
                        <p className="text-white mb-0  text-[0.81rem] ">
                          My Contests
                        </p>
                        <p className="text-white/60 text-[0.6075rem] mb-0">
                          {matchJoinedContests.length}{" "}
                          {matchJoinedContests.length === 1
                            ? "entry"
                            : "entries"}
                        </p>
                      </div>

                      {/* Arrow Indicator */}
                      <ChevronRight className="w-5 h-5 text-white/40 flex-shrink-0" />
                    </div>

                    {/* Glow effect */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#e63946]/0 via-[#e63946]/0 to-[#e63946]/0 group-hover:from-[#e63946]/20 group-hover:via-[#e63946]/10 group-hover:to-[#e63946]/20 blur-xl -z-10 transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                  </motion.button>

                  {/* My Teams Button */}
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onNavigate("myTeams", { match })}
                    className="relative overflow-hidden rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl hover:border-white/30 transition-all group"
                  >
                    {/* Animated background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#fcbf49]/0 via-[#fcbf49]/10 to-[#fcbf49]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <div className="relative p-3 flex flex-row items-center gap-3 bg-gradient-to-br from-[#1a1a2e]/95 to-[#0f0f1e]/95 backdrop-blur-xl">
                      {/* Icon Container */}
                      <motion.div
                        whileHover={{ rotate: -5, scale: 1.1 }}
                        className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 border border-[#fcbf49]/30 flex items-center justify-center shadow-lg flex-shrink-0"
                      >
                        <Users className="w-5 h-5 text-[#fcbf49]" />
                      </motion.div>

                      {/* Text */}
                      <div className="text-left flex-1">
                        <p className="text-white mb-0 text-[0.81rem]">
                          My Teams
                        </p>
                        <p className="text-white/60 text-[0.6075rem] mb-0">
                          {myTeamsLoading
                            ? "Loading..."
                            : `${validMyTeams.length} ${validMyTeams.length === 1 ? "team" : "teams"}`}
                        </p>
                      </div>
                    </div>

                    {/* Glow effect */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#fcbf49]/0 via-[#fcbf49]/0 to-[#fcbf49]/0 group-hover:from-[#fcbf49]/20 group-hover:via-[#fcbf49]/10 group-hover:to-[#fcbf49]/20 blur-xl -z-10 transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                  </motion.button>
                </>
              ) : (
                <>
                  {/* My Predictions Button */}
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onNavigate("myPredictions", { match })}
                    className="relative overflow-hidden rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl hover:border-white/30 transition-all group"
                  >
                    {/* Animated background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#e63946]/0 via-[#e63946]/10 to-[#e63946]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <div className="relative p-3 flex flex-row items-center gap-3 bg-gradient-to-br from-[#1a1a2e]/95 to-[#0f0f1e]/95 backdrop-blur-xl">
                      {/* Icon Container */}
                      <motion.div
                        whileHover={{ rotate: 5, scale: 1.1 }}
                        className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#009C1A]/20 to-[#007A15]/20 border border-[#009C1A]/30 flex items-center justify-center shadow-lg flex-shrink-0"
                      >
                        <Target className="w-5 h-5 text-[#009C1A]" />
                      </motion.div>

                      {/* Text */}
                      <div className="text-left flex-1">
                        <p className="text-white mb-0 text-[0.81rem]">
                          My Predictions
                        </p>
                        <p className="text-white/60 text-[0.6075rem] mb-0">
                          {
                            predictions.filter((p) => p.matchId === match?.id)
                              .length
                          }{" "}
                          {predictions.filter((p) => p.matchId === match?.id)
                            .length === 1
                            ? "prediction"
                            : "predictions"}
                        </p>
                      </div>

                      {/* Chevron */}
                      <ChevronRight className="w-5 h-5 text-white/40 flex-shrink-0" />
                    </div>

                    {/* Glow effect */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#e63946]/0 via-[#e63946]/0 to-[#e63946]/0 group-hover:from-[#e63946]/20 group-hover:via-[#e63946]/10 group-hover:to-[#e63946]/20 blur-xl -z-10 transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                  </motion.button>

                  {/* Result Button */}
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onNavigate("result", { match })}
                    className="relative overflow-hidden rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl hover:border-white/30 transition-all group"
                  >
                    {/* Animated background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#fcbf49]/0 via-[#fcbf49]/10 to-[#fcbf49]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <div className="relative p-3 flex flex-row items-center gap-3 bg-gradient-to-br from-[#1a1a2e]/95 to-[#0f0f1e]/95 backdrop-blur-xl">
                      {/* Icon Container */}
                      <motion.div
                        whileHover={{ rotate: -5, scale: 1.1 }}
                        className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 border border-[#fcbf49]/30 flex items-center justify-center shadow-lg flex-shrink-0"
                      >
                        <Medal className="w-5 h-5 text-[#fcbf49]" />
                      </motion.div>

                      {/* Text */}
                      <div className="text-left flex-1">
                        <p className="text-white mb-0 text-[0.81rem]">Result</p>
                        <p className="text-white/60 text-[0.6075rem] mb-0">
                          View outcomes
                        </p>
                      </div>

                      {/* Chevron */}
                      <ChevronRight className="w-5 h-5 text-white/40 flex-shrink-0" />
                    </div>

                    {/* Glow effect */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#fcbf49]/0 via-[#fcbf49]/0 to-[#fcbf49]/0 group-hover:from-[#fcbf49]/20 group-hover:via-[#fcbf49]/10 group-hover:to-[#fcbf49]/20 blur-xl -z-10 transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                  </motion.button>
                </>
              )}
            </div>
          </div>
        </div>
      </motion.footer>

      {/* Multi-Entry Dialog */}
      <Dialog
        open={showMultiEntryDialog}
        onOpenChange={setShowMultiEntryDialog}
      >
        <DialogContent className="bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] border border-white/20 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white text-xl flex items-center gap-2">
              <Users2 className="w-6 h-6 text-[#fcbf49]" />
              Select Entry Count
            </DialogTitle>
            <DialogDescription className="text-white/60">
              How many times do you want to join this contest?
            </DialogDescription>
          </DialogHeader>

          {selectedContestForMultiEntry && (
            <div className="space-y-5 mt-4">
              {/* Contest Info Card */}
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-4">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#fcbf49]/20 to-transparent rounded-bl-full"></div>

                <div className="relative">
                  <p className="text-white mb-1">
                    {selectedContestForMultiEntry.name}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Wallet className="w-4 h-4 text-[#fcbf49]" />
                      <span className="text-white/80 text-sm">Entry Fee:</span>
                    </div>
                    <span className="text-[#fcbf49]">
                      {selectedContestForMultiEntry.entryFee > 0
                        ? `${selectedContestForMultiEntry.entryFee} USDT`
                        : "FREE"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Select Buttons */}
              <div>
                <p className="text-white/60 text-sm mb-3">Quick Select</p>
                <div className="grid grid-cols-4 gap-2">
                  {[2, 5, 10, 20, 30, 50, 100, 200].map((count) => (
                    <motion.button
                      key={count}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setMultiEntryMultiplier(count);
                        setManualEntryValue("");
                      }}
                      className={`p-3 rounded-xl border transition-all ${
                        multiEntryMultiplier === count && !manualEntryValue
                          ? "bg-gradient-to-r from-[#009C1A] to-[#009C1A] border-[#009C1A] shadow-lg shadow-[#009C1A]/30"
                          : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                      }`}
                    >
                      <span className="text-white">{count}x</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Manual Entry */}
              <div>
                <p className="text-white/60 text-sm mb-2">
                  Or enter manually (1-200)
                </p>
                <input
                  type="number"
                  min="1"
                  max="200"
                  value={manualEntryValue}
                  onChange={(e) => {
                    const value = e.target.value;
                    setManualEntryValue(value);
                    if (value) {
                      setMultiEntryMultiplier(0); // Clear quick select
                    }
                  }}
                  placeholder="Enter count..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#e63946] focus:border-transparent transition-all"
                />
              </div>

              {/* Total Cost Display */}
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#e63946]/20 to-[#c52a36]/20 backdrop-blur-xl border border-[#e63946]/30 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/60 text-sm mb-0">Total Cost</p>
                    <p className="text-white text-2xl mb-0">
                      {Math.floor(
                        (manualEntryValue
                          ? parseInt(manualEntryValue) || 0
                          : multiEntryMultiplier) *
                          selectedContestForMultiEntry.entryFee,
                      )}{" "}
                      USDT
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/60 text-sm mb-1">Entries</p>
                    <p className="text-[#fcbf49] text-2xl mb-0">
                      {manualEntryValue || multiEntryMultiplier}x
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowMultiEntryDialog(false)}
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 transition-all"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 0 25px rgba(0, 156, 26, 0.5)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleMultiEntryConfirm}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-[#009C1A] to-[#009C1A] text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  Confirm & Continue
                </motion.button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Team Selector Sheet */}
      <Sheet open={showTeamSelector} onOpenChange={setShowTeamSelector}>
        <SheetContent
          side="bottom"
          className="h-[80vh] bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] border-t border-white/20"
        >
          <SheetHeader>
            <SheetTitle className="text-white text-xl">
              {selectedContest?.multiEntry
                ? "Select Your Teams"
                : "Select Your Team"}
            </SheetTitle>
            <SheetDescription className="text-white/60">
              {selectedContest?.multiEntry
                ? `Select multiple teams to join this contest (max 22)`
                : "Choose a team to join this contest"}
            </SheetDescription>
          </SheetHeader>

          <div
            className={`mt-6 space-y-3 overflow-y-auto ${selectedContest?.multiEntry ? "max-h-[calc(80vh-240px)]" : "max-h-[calc(80vh-140px)]"}`}
          >
            {myTeams.map((team: any, index: number) => {
              const isSelected = selectedTeamsForMultiEntry.includes(team.id);
              const isMultiEntry = selectedContest?.multiEntry === true;
              const captain = getCaptain(team);
              const viceCaptain = getViceCaptain(team);

              return (
                <motion.button
                  key={`team-${team.id}-${index}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTeamSelected(team)}
                  className={`w-full p-4 backdrop-blur-xl rounded-xl border transition-all text-left ${
                    isSelected && isMultiEntry
                      ? "bg-[#009C1A]/20 border-[#009C1A] shadow-lg shadow-[#009C1A]/30"
                      : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {isMultiEntry && (
                        <div
                          className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                            isSelected
                              ? "bg-[#009C1A] border-[#009C1A]"
                              : "border-white/30"
                          }`}
                        >
                          {isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-white" />
                          )}
                        </div>
                      )}
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#e63946] to-[#f77f00] flex items-center justify-center">
                        <Users className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-white mb-0">
                          Team {team.teamnumber}
                        </p>

                        <p className="text-sm text-white/60 mb-0">
                          {captain?.name || "—"} (C) •{" "}
                          {viceCaptain?.name || "—"} (VC)
                        </p>
                      </div>
                    </div>
                    {!isMultiEntry && (
                      <ChevronRight className="w-5 h-5 text-white/60" />
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Multi-Team Join Button */}
          {selectedContest?.multiEntry && (
            <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-[#1a1a2e] via-[#1a1a2e] to-transparent border-t border-white/10">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-white/60 text-sm mb-0">Selected Teams</p>
                  <p className="text-white text-xl mb-0">
                    {selectedTeamsForMultiEntry.length}{" "}
                    {selectedTeamsForMultiEntry.length === 1 ? "team" : "teams"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-white/60 text-sm mb-0">Total Cost</p>
                  <p className="text-[#fcbf49] text-xl mb-0">
                    {Math.floor(
                      selectedContest.entryFee *
                        selectedTeamsForMultiEntry.length,
                    )}{" "}
                    USDT
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 0 25px rgba(0, 156, 26, 0.5)",
                }}
                whileTap={{ scale: 0.98 }}
                onClick={handleMultiTeamJoin}
                disabled={selectedTeamsForMultiEntry.length === 0}
                className={`w-full px-4 py-3 rounded-xl shadow-lg transition-all flex items-center justify-center ${
                  selectedTeamsForMultiEntry.length > 0
                    ? "bg-gradient-to-r from-[#009C1A] to-[#009C1A] text-white hover:shadow-xl"
                    : "bg-white/5 text-white/40 cursor-not-allowed"
                }`}
              >
                {selectedTeamsForMultiEntry.length > 0
                  ? `Join with ${selectedTeamsForMultiEntry.length} ${selectedTeamsForMultiEntry.length === 1 ? "Team" : "Teams"}`
                  : "Select teams to continue"}
              </motion.button>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Contest Details Sheet */}
      <Sheet open={showContestDetails} onOpenChange={setShowContestDetails}>
        <SheetContent
          side="bottom"
          className="h-[90vh] bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] border-t border-white/20"
        >
          <SheetHeader>
            <SheetTitle className="text-white text-xl flex items-center gap-2">
              <Trophy className="w-6 h-6 text-[#fcbf49]" />
              {selectedContest?.name}
            </SheetTitle>
            <SheetDescription className="text-white/60">
              Contest details and prize distribution
            </SheetDescription>
          </SheetHeader>

          {selectedContest &&
            (() => {
              // Generate prize breakup matching ContestDetailsScreen
              const prizeBreakup =
                selectedContest.priceCard?.map((p: any, idx: number) => ({
                  rankRange: `${p.start_position}${p.winners > 1 ? ` - ${parseInt(p.start_position) + p.winners - 1}` : ""}`,
                  prize: p.price,
                  winners: p.winners,
                })) || [];

              return (
                <div className="space-y-5 mt-4 overflow-y-auto max-h-[calc(90vh-140px)] px-1">
                  {/* Prize Pool Card */}
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#e63946]/20 to-[#c52a36]/20 backdrop-blur-xl border border-[#e63946]/30 shadow-2xl p-5"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#fcbf49]/20 to-transparent rounded-bl-full"></div>

                    <div className="relative">
                      <p className="text-sm text-white/60 mb-1">
                        Total Prize Pool
                      </p>
                      <h2 className="text-4xl mb-3 bg-gradient-to-r from-white via-[#fcbf49] to-white bg-clip-text text-transparent">
                        {selectedContest.prizePool}
                      </h2>

                      {/* Progress Bar */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-white/80">
                            {selectedContest.spotsLeft.toLocaleString()} spots
                            left
                          </span>
                          <span className="text-white/60">
                            {selectedContest.totalSpots.toLocaleString()} total
                          </span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{
                              width: `${((selectedContest.totalSpots - selectedContest.spotsLeft) / selectedContest.totalSpots) * 100}%`,
                            }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-[#fcbf49] to-[#f77f00] rounded-full shadow-lg"
                          ></motion.div>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center justify-between pt-3 border-t border-white/10">
                        <div className="flex items-center gap-2">
                          <Crown className="w-4 h-4 text-[#fcbf49]" />
                          <span className="text-white/80 text-sm">
                            1st Prize: {selectedContest.firstPrize}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-white/60" />
                          <span className="text-white/80 text-sm">
                            Entry:{" "}
                            {selectedContest.entryFee > 0
                              ? `${selectedContest.entryFee} USDT`
                              : "FREE"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Tabs */}
                  <div className="sticky top-0 z-30 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                    <div className="flex relative">
                      {/* Animated indicator */}
                      <motion.div
                        className="absolute bottom-0 h-0.5 bg-gradient-to-r from-[#e63946] to-[#fcbf49]"
                        initial={false}
                        animate={{
                          left: detailsTab === "prizes" ? "0%" : "50%",
                          width: "50%",
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30,
                        }}
                      />

                      <button
                        onClick={() => setDetailsTab("prizes")}
                        className={`flex-1 py-4 px-4 transition-colors relative ${
                          detailsTab === "prizes"
                            ? "text-white"
                            : "text-white/50"
                        }`}
                      >
                        <div className="flex items-center justify-center gap-2">
                          <Award className="w-4 h-4" />
                          <span>Prizes</span>
                        </div>
                      </button>
                      <button
                        onClick={() => setDetailsTab("leaderboard")}
                        className={`flex-1 py-4 px-4 transition-colors relative ${
                          detailsTab === "leaderboard"
                            ? "text-white"
                            : "text-white/50"
                        }`}
                      >
                        <div className="flex items-center justify-center gap-2">
                          <Trophy className="w-4 h-4" />
                          <span>Leaderboard</span>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Tab Content */}
                  <AnimatePresence mode="wait">
                    {detailsTab === "prizes" ? (
                      <motion.div
                        key="prizes"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        {/* Prize Header */}
                        <div className="mb-4 text-center">
                          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 mb-3">
                            <Award className="w-4 h-4 text-[#fcbf49]" />
                            <span className="text-white/80 text-sm">
                              Total{" "}
                              {prizeBreakup.reduce(
                                (sum, p) => sum + p.winners,
                                0,
                              )}{" "}
                              Winners
                            </span>
                          </div>
                          <p className="text-white/60 text-sm">
                            Prize Distribution
                          </p>
                        </div>

                        {/* Prize List */}
                        <div className="space-y-3 max-h-[350px] overflow-y-auto scrollbar-hide">
                          {prizeBreakup.map((prize, idx) => (
                            <motion.div
                              key={`${prize.rankRange}-${idx}`}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05 }}
                              className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all"
                            >
                              <div className="p-4">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-4">
                                    <div
                                      className={`w-12 h-12 rounded-xl flex items-center justify-between ${
                                        idx === 0
                                          ? "bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-lg shadow-yellow-500/50"
                                          : idx === 1
                                            ? "bg-gradient-to-br from-gray-300 to-gray-500 shadow-lg shadow-gray-400/50"
                                            : idx === 2
                                              ? "bg-gradient-to-br from-orange-400 to-orange-600 shadow-lg shadow-orange-500/50"
                                              : "bg-white/10"
                                      }`}
                                    >
                                      <Medal className="w-5 h-5 text-white" />
                                    </div>

                                    <div>
                                      <p className="text-white mb-0">
                                        {prize.rankRange}
                                      </p>
                                      <p className="text-white/60 text-sm mb-0">
                                        {prize.winners}{" "}
                                        {prize.winners === 1
                                          ? "winner"
                                          : "winners"}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="text-right">
                                    {/* <p className="text-green-400 mb-0">{Math.floor(prize.prize)} USDT</p> */}
                                    <p className="text-green-400 mb-0">
                                      {prize.prize} USDT
                                    </p>
                                    <p className="text-white/60 text-sm mb-0">
                                      each
                                    </p>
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
                              <span className="text-white">
                                Total Prize Pool
                              </span>
                            </div>
                            <span className="text-2xl text-white">
                              {selectedContest.prizePool}
                            </span>
                          </div>
                        </motion.div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="leaderboard"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        {/* Leaderboard Header */}
                        <div className="flex items-center justify-between mb-4">
                          <p className="text-white/60 text-sm">
                            Showing top {leaderboardData.length} teams
                          </p>
                          <div className="flex items-center gap-2 text-white/60">
                            <Sparkles className="w-4 h-4" />
                            <span className="text-xs">Expected Rankings</span>
                          </div>
                        </div>

                        {/* Leaderboard List */}
                        <div className="space-y-2 max-h-[350px] overflow-y-auto scrollbar-hide">
                          {leaderboardData.slice(0, 10).map((player, idx) => (
                            <motion.div
                              key={`leaderboard-${player.rank}-${idx}`}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05 }}
                              className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all"
                            >
                              <div className="p-4">
                                <div className="flex items-center gap-4">
                                  {/* Rank */}
                                  <div
                                    className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center relative ${
                                      player.rank === 1
                                        ? "bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-lg shadow-yellow-500/50"
                                        : player.rank === 2
                                          ? "bg-gradient-to-br from-gray-300 to-gray-500 shadow-lg shadow-gray-400/50"
                                          : player.rank === 3
                                            ? "bg-gradient-to-br from-orange-400 to-orange-600 shadow-lg shadow-orange-500/50"
                                            : "bg-white/10"
                                    }`}
                                  >
                                    {player.rank <= 3 && (
                                      <Crown className="w-4 h-4 text-white absolute top-1 right-1 opacity-50" />
                                    )}
                                    <span className="text-white font-mono">
                                      {player.rank}
                                    </span>
                                  </div>

                                  {/* User Info */}
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className="text-lg">
                                        {player.avatar}
                                      </span>
                                      <p className="text-white truncate mb-0">
                                        {player.username}
                                      </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span className="px-2 py-0.5 bg-white/10 text-white/60 text-xs rounded-md">
                                        {player.teamName}
                                      </span>
                                      <span className="text-white/60 text-xs">
                                        {player.points} pts
                                      </span>
                                    </div>
                                  </div>

                                  {/* Points */}
                                  <div className="flex-shrink-0">
                                    <div className="px-3 py-1.5 bg-[#fcbf49]/20 rounded-xl border border-[#fcbf49]/30">
                                      <p className="text-[#fcbf49] mb-0 text-sm">
                                        {player.points}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Join Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowContestDetails(false);
                      if (selectedContest) handleContestEntry(selectedContest);
                    }}
                    className="w-full py-4 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white rounded-xl shadow-lg hover:shadow-2xl transition-all relative overflow-hidden group flex items-center justify-center"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
                    <span className="relative z-10">
                      {selectedContest.entryFee > 0
                        ? `Join with ${selectedContest.entryFee} USDT`
                        : "Join for Free"}
                    </span>
                  </motion.button>
                </div>
              );
            })()}
        </SheetContent>
      </Sheet>

      {/* Prediction Multiplier Dialog */}
      <Dialog
        open={showPredictionDialog}
        onOpenChange={setShowPredictionDialog}
      >
        <DialogContent className="bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] border border-white/20 text-white max-w-md max-h-[90vh] flex flex-col p-0">
          <DialogHeader className="px-6 pt-6 pb-2 shrink-0">
            <DialogTitle className="text-white text-xl flex items-center gap-2">
              <Target className="w-6 h-6 text-[#fcbf49]" />
              Confirm Prediction
            </DialogTitle>
            <DialogDescription className="text-white/60">
              Select how many times you want to make this prediction
            </DialogDescription>
          </DialogHeader>

          {selectedPrediction && (
            <div className="space-y-5 mt-4 px-6 pb-6 overflow-y-auto scrollbar-hide">
              {/* Prediction Info Card */}
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-4">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#fcbf49]/20 to-transparent rounded-bl-full"></div>

                <div className="relative space-y-3">
                  <p className="text-white mb-1">
                    {selectedPrediction.question}
                  </p>

                  <div className="bg-[#009C1A]/20 border border-[#009C1A]/30 rounded-lg p-3">
                    <p className="text-[#009C1A] text-sm mb-1">
                      Your Selection:
                    </p>
                    <p className="text-white">{selectedOption}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <div className="flex items-center gap-2">
                      <Wallet className="w-4 h-4 text-[#fcbf49]" />
                      <span className="text-white/80 text-sm">Entry Fee:</span>
                    </div>
                    <span className="text-[#fcbf49]">
                      {selectedPrediction.entryFee} USDT
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-[#009C1A]" />
                      <span className="text-white/80 text-sm">Win Amount:</span>
                    </div>
                    <span className="text-[#009C1A]">
                      {selectedPrediction.winningAmount} USDT
                    </span>
                  </div>
                </div>
              </div>

              {/* Balance Display */}
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/60 text-sm">Your Balance:</span>
                <span className="text-white">
                  {Math.floor(userBalance)} USDT
                </span>
              </div>

              {/* Quick Select Buttons */}
              <div>
                <p className="text-white/60 text-sm mb-3">Quick Select</p>
                <div className="grid grid-cols-4 gap-2">
                  {[2, 5, 10, 20].map((num) => (
                    <motion.button
                      key={num}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setPredictionMultiplier(num);
                        setManualPredictionValue("");
                      }}
                      className={`py-2 px-3 rounded-lg transition-all ${
                        predictionMultiplier === num && !manualPredictionValue
                          ? "bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white shadow-lg"
                          : "bg-white/10 text-white/60 hover:bg-white/15 hover:text-white border border-white/10"
                      }`}
                    >
                      {num}x
                    </motion.button>
                  ))}
                </div>
                <div className="grid grid-cols-4 gap-2 mt-2">
                  {[30, 50, 100, 200].map((num) => (
                    <motion.button
                      key={num}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setPredictionMultiplier(num);
                        setManualPredictionValue("");
                      }}
                      className={`py-2 px-3 rounded-lg transition-all ${
                        predictionMultiplier === num && !manualPredictionValue
                          ? "bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white shadow-lg"
                          : "bg-white/10 text-white/60 hover:bg-white/15 hover:text-white border border-white/10"
                      }`}
                    >
                      {num}x
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Manual Entry */}
              <div>
                <p className="text-white/60 text-sm mb-2">
                  Or enter manually (Max: 200)
                </p>
                <input
                  type="number"
                  min="1"
                  max="200"
                  value={manualPredictionValue}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (
                      val === "" ||
                      (parseInt(val) >= 1 && parseInt(val) <= 200)
                    ) {
                      setManualPredictionValue(val);
                      if (val) setPredictionMultiplier(0);
                    }
                  }}
                  placeholder="Enter count..."
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#e63946] transition-all"
                />
              </div>

              {/* Total Cost & Winning Display */}
              <div className="space-y-3">
                <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#e63946]/20 to-[#f77f00]/20 border border-[#fcbf49]/30 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/60 text-sm mb-1">Total Cost</p>
                      <p className="text-white text-2xl mb-0">
                        {Math.floor(
                          selectedPrediction.entryFee *
                            (manualPredictionValue
                              ? parseInt(manualPredictionValue)
                              : predictionMultiplier),
                        )}{" "}
                        USDT
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-white/60 text-sm mb-1">Entries</p>
                      <p className="text-[#fcbf49] text-2xl mb-0">
                        {manualPredictionValue || predictionMultiplier}x
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#009C1A]/20 to-[#009C1A]/10 border border-[#009C1A]/30 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/60 text-sm mb-1">
                        Total Winning
                      </p>
                      <p className="text-[#009C1A] text-2xl mb-0">
                        {Math.round(
                          selectedPrediction.winningAmount *
                            (manualPredictionValue
                              ? parseInt(manualPredictionValue)
                              : predictionMultiplier),
                        )}{" "}
                        USDT
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-[#009C1A]/20 border border-[#009C1A]/30 flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-[#009C1A]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Confirm Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePredictionConfirm}
                disabled={
                  userBalance <
                  selectedPrediction.entryFee *
                    (manualPredictionValue
                      ? parseInt(manualPredictionValue)
                      : predictionMultiplier)
                }
                className={`w-full py-4 rounded-xl shadow-lg transition-all text-center ${
                  userBalance <
                  selectedPrediction.entryFee *
                    (manualPredictionValue
                      ? parseInt(manualPredictionValue)
                      : predictionMultiplier)
                    ? "bg-white/10 text-white/40 cursor-not-allowed"
                    : "bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white hover:shadow-2xl hover:from-[#ff4d5a] hover:to-[#fcbf49]"
                }`}
              >
                {userBalance <
                selectedPrediction.entryFee *
                  (manualPredictionValue
                    ? parseInt(manualPredictionValue)
                    : predictionMultiplier)
                  ? "Insufficient Balance"
                  : "Confirm Prediction"}
              </motion.button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Contest Details Sheet Fullscreen FULLSCREEN*/}
      <Sheet open={showContestDetails} onOpenChange={setShowContestDetails}>
        <SheetContent
          side="bottom"
          className="h-[90vh] bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] border-t border-white/20"
        >
          <SheetHeader>
            <SheetTitle className="text-white text-xl flex items-center gap-2">
              <Trophy className="w-6 h-6 text-[#fcbf49]" />
              {selectedContest?.name}
            </SheetTitle>
            <SheetDescription className="text-white/60">
              Contest details and prize distribution
            </SheetDescription>
          </SheetHeader>

          {selectedContest &&
            (() => {
              // Generate prize breakup matching ContestDetailsScreen
              const prizeBreakup =
                selectedContest.priceCard?.map((p: any, idx: number) => ({
                  rankRange: `${p.start_position}${p.winners > 1 ? ` - ${parseInt(p.start_position) + p.winners - 1}` : ""}`,
                  prize: p.price,
                  winners: p.winners,
                })) || [];

              return (
                <div className="space-y-5 mt-4 overflow-y-auto max-h-[calc(90vh-140px)] px-1">
                  {/* Prize Pool Card */}
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#e63946]/20 to-[#c52a36]/20 backdrop-blur-xl border border-[#e63946]/30 shadow-2xl p-5"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#fcbf49]/20 to-transparent rounded-bl-full"></div>

                    <div className="relative">
                      <p className="text-sm text-white/60 mb-1">
                        Total Prize Pool
                      </p>
                      <h2 className="text-4xl mb-3 bg-gradient-to-r from-white via-[#fcbf49] to-white bg-clip-text text-transparent">
                        {selectedContest.prizePool}
                      </h2>

                      {/* Progress Bar */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-white/80">
                            {selectedContest.spotsLeft.toLocaleString()} spots
                            left
                          </span>
                          <span className="text-white/60">
                            {selectedContest.totalSpots.toLocaleString()} total
                          </span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{
                              width: `${((selectedContest.totalSpots - selectedContest.spotsLeft) / selectedContest.totalSpots) * 100}%`,
                            }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-[#fcbf49] to-[#f77f00] rounded-full shadow-lg"
                          ></motion.div>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center justify-between pt-3 border-t border-white/10">
                        <div className="flex items-center gap-2">
                          <Crown className="w-4 h-4 text-[#fcbf49]" />
                          <span className="text-white/80 text-sm">
                            1st Prize: {selectedContest.firstPrize}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-white/60" />
                          <span className="text-white/80 text-sm">
                            Entry:{" "}
                            {selectedContest.entryFee > 0
                              ? `${selectedContest.entryFee} USDT`
                              : "FREE"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Tabs */}
                  <div className="sticky top-0 z-30 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                    <div className="flex relative">
                      {/* Animated indicator */}
                      <motion.div
                        className="absolute bottom-0 h-0.5 bg-gradient-to-r from-[#e63946] to-[#fcbf49]"
                        initial={false}
                        animate={{
                          left: detailsTab === "prizes" ? "0%" : "50%",
                          width: "50%",
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30,
                        }}
                      />

                      <button
                        onClick={() => setDetailsTab("prizes")}
                        className={`flex-1 py-4 px-4 transition-colors relative ${
                          detailsTab === "prizes"
                            ? "text-white"
                            : "text-white/50"
                        }`}
                      >
                        <div className="flex items-center justify-center gap-2">
                          <Award className="w-4 h-4" />
                          <span>Prizes</span>
                        </div>
                      </button>
                      <button
                        onClick={() => setDetailsTab("leaderboard")}
                        className={`flex-1 py-4 px-4 transition-colors relative ${
                          detailsTab === "leaderboard"
                            ? "text-white"
                            : "text-white/50"
                        }`}
                      >
                        <div className="flex items-center justify-center gap-2">
                          <Trophy className="w-4 h-4" />
                          <span>Leaderboard</span>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Tab Content */}
                  <AnimatePresence mode="wait">
                    {detailsTab === "prizes" ? (
                      <motion.div
                        key="prizes"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        {/* Prize Header */}
                        <div className="mb-4 text-center">
                          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 mb-3">
                            <Award className="w-4 h-4 text-[#fcbf49]" />
                            <span className="text-white/80 text-sm">
                              Total{" "}
                              {prizeBreakup.reduce(
                                (sum, p) => sum + p.winners,
                                0,
                              )}{" "}
                              Winners
                            </span>
                          </div>
                          <p className="text-white/60 text-sm">
                            Prize Distribution
                          </p>
                        </div>

                        {/* Prize List */}
                        <div className="space-y-3 max-h-[350px] overflow-y-auto scrollbar-hide">
                          {prizeBreakup.map((prize, idx) => (
                            <motion.div
                              key={`prize-${prize.rankRange}-${idx}`}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05 }}
                              className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all"
                            >
                              <div className="p-4">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-4">
                                    <div
                                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                        idx === 0
                                          ? "bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-lg shadow-yellow-500/50"
                                          : idx === 1
                                            ? "bg-gradient-to-br from-gray-300 to-gray-500 shadow-lg shadow-gray-400/50"
                                            : idx === 2
                                              ? "bg-gradient-to-br from-orange-400 to-orange-600 shadow-lg shadow-orange-500/50"
                                              : "bg-white/10"
                                      }`}
                                    >
                                      <Medal className="w-5 h-5 text-white" />
                                    </div>

                                    <div>
                                      <p className="text-white mb-0">
                                        {prize.rankRange}
                                      </p>
                                      <p className="text-white/60 text-sm mb-0">
                                        {prize.winners}{" "}
                                        {prize.winners === 1
                                          ? "winner"
                                          : "winners"}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="text-right">
                                    {/* <p className="text-green-400 mb-0">{Math.floor(prize.prize)} USDT</p> */}
                                    <p className="text-green-400 mb-0">
                                      {prize.prize} USDT
                                    </p>
                                    <p className="text-white/60 text-sm mb-0">
                                      each
                                    </p>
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
                              <span className="text-white">
                                Total Prize Pool
                              </span>
                            </div>
                            <span className="text-2xl text-white">
                              {selectedContest.prizePool}
                            </span>
                          </div>
                        </motion.div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="leaderboard"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        {/* Leaderboard Header */}
                        <div className="flex items-center justify-between mb-4">
                          <p className="text-white/60 text-sm">
                            Showing top {leaderboardData.length} teams
                          </p>
                          <div className="flex items-center gap-2 text-white/60">
                            <Sparkles className="w-4 h-4" />
                            <span className="text-xs">Expected Rankings</span>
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
                                      <h3 className="text-white mb-1">
                                        {team.teamName}
                                      </h3>
                                      <p className="text-xs text-white/60 mb-0">
                                        Created{" "}
                                        {new Date(
                                          team.createdAt,
                                        ).toLocaleDateString()}
                                      </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <div className="text-right">
                                        <p className="text-white/80 mb-0">
                                          {team.players.length} Players
                                        </p>
                                      </div>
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
                                        <span className="text-xs text-yellow-400">
                                          Captain
                                        </span>
                                      </div>
                                      <p className="text-white text-sm mb-0 truncate">
                                        {team.captain.name}
                                      </p>
                                    </div>
                                    <div className="flex-1 bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-sm rounded-xl p-3 border border-blue-500/30 shadow-lg">
                                      <div className="flex items-center gap-1.5 mb-1">
                                        <Star className="w-4 h-4 text-blue-400" />
                                        <span className="text-xs text-blue-400">
                                          Vice-Captain
                                        </span>
                                      </div>
                                      <p className="text-white text-sm mb-0 truncate">
                                        {team.viceCaptain.name}
                                      </p>
                                    </div>
                                  </div>

                                  {/* Team composition */}
                                  <div className="flex items-center gap-2 text-xs">
                                    <span className="px-3 py-1.5 bg-gradient-to-br from-purple-500/20 to-purple-600/10 backdrop-blur-sm rounded-lg border border-purple-500/30 text-purple-300">
                                      WK:{" "}
                                      {
                                        team.players.filter(
                                          (p: any) => p.role === "WK",
                                        ).length
                                      }
                                    </span>
                                    <span className="px-3 py-1.5 bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-sm rounded-lg border border-blue-500/30 text-blue-300">
                                      BAT:{" "}
                                      {
                                        team.players.filter(
                                          (p: any) => p.role === "BAT",
                                        ).length
                                      }
                                    </span>
                                    <span className="px-3 py-1.5 bg-gradient-to-br from-orange-500/20 to-orange-600/10 backdrop-blur-sm rounded-lg border border-orange-500/30 text-orange-300">
                                      AR:{" "}
                                      {
                                        team.players.filter(
                                          (p: any) => p.role === "AR",
                                        ).length
                                      }
                                    </span>
                                    <span className="px-3 py-1.5 bg-gradient-to-br from-green-500/20 to-green-600/10 backdrop-blur-sm rounded-lg border border-green-500/30 text-green-300">
                                      BOWL:{" "}
                                      {
                                        team.players.filter(
                                          (p: any) => p.role === "BOWL",
                                        ).length
                                      }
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
                  </AnimatePresence>

                  {/* Join Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowContestDetails(false);
                      if (selectedContest) handleContestEntry(selectedContest);
                    }}
                    className="w-full py-4 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white rounded-xl shadow-lg hover:shadow-2xl transition-all relative overflow-hidden group flex items-center justify-center"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
                    <span className="relative z-10">
                      {selectedContest.entryFee > 0
                        ? `Join with ${selectedContest.entryFee} USDT`
                        : "Join for Free"}
                    </span>
                  </motion.button>
                </div>
              );
            })()}
        </SheetContent>
      </Sheet>

      {/* Payment Confirmation Dialog */}
      <Dialog
        open={showPaymentConfirmation}
        onOpenChange={setShowPaymentConfirmation}
      >
        <DialogContent className="bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] border border-white/20 text-white max-w-md max-h-[90vh] flex flex-col p-0">
          <DialogHeader className="px-6 pt-6 pb-2 shrink-0">
            <DialogTitle className="text-white text-xl flex items-center gap-2">
              <Wallet className="w-6 h-6 text-[#fcbf49]" />
              Confirm Payment
            </DialogTitle>
            <DialogDescription className="text-white/60">
              Confirm the payment for joining the contest
            </DialogDescription>
          </DialogHeader>

          {contestForPayment && selectedTeamForPayment && (
            <div className="space-y-5 mt-4 px-6 pb-6 overflow-y-auto scrollbar-hide">
              {/* Contest Info Card */}
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-4">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#fcbf49]/20 to-transparent rounded-bl-full"></div>

                <div className="relative space-y-3">
                  <div>
                    <p className="text-white/60 text-sm mb-1">Contest</p>
                    <p className="text-white">{contestForPayment.name}</p>
                  </div>

                  <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                  <div>
                    <p className="text-white/60 text-sm mb-1">Selected Team</p>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#e63946] to-[#f77f00] flex items-center justify-center">
                        <Users className="w-4 h-4 text-white" />
                      </div>
                      <div className="space-y-1">
                        {selectedTeamForPayment.map((team, index) => (
                          <p
                            key={`payment-team-${team.id}-${index}`}
                            className="text-white text-sm"
                          >
                            Team {team.teamnumber}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Wallet className="w-4 h-4 text-[#fcbf49]" />
                      <span className="text-white/80 text-sm">Entry Fee:</span>
                    </div>
                    <span className="text-[#fcbf49]">
                      {contestForPayment.entryFee > 0
                        ? `${contestForPayment.entryFee} USDT`
                        : "FREE"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Balance Display */}
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                <span className="text-white/60 text-sm">Your Balance:</span>
                <span className="text-white">
                  {Math.floor(userBalance)} USDT
                </span>
              </div>

              {/* Multi-Entry Options - Only for specific categories */}
              {(contestForPayment.category === "Head to Head" ||
                contestForPayment.category === "Winner Takes All" ||
                contestForPayment.category === "Small Leagues") && (
                <>
                  {/* Quick Select Buttons */}
                  <div>
                    <p className="text-white/60 text-sm mb-3">
                      Select Entry Count (Multi-Entry)
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      {[2, 5, 10, 20, 30, 50, 100, 200].map((num) => (
                        <motion.button
                          key={num}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => {
                            setPaymentMultiplier(num);
                            setManualEntryValue("");
                          }}
                          className={`p-3 rounded-xl border transition-all ${
                            paymentMultiplier === num && !manualEntryValue
                              ? "bg-gradient-to-r from-[#009C1A] to-[#009C1A] border-[#009C1A] shadow-lg shadow-[#009C1A]/30"
                              : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                          }`}
                        >
                          <span className="text-white">{num}x</span>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Manual Entry */}
                  <div>
                    <p className="text-white/60 text-sm mb-2">
                      Or enter manually (1-200)
                    </p>
                    <input
                      type="number"
                      min="1"
                      max="200"
                      value={manualEntryValue}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (
                          val === "" ||
                          (parseInt(val) >= 1 && parseInt(val) <= 200)
                        ) {
                          setManualEntryValue(val);
                          if (val) setPaymentMultiplier(0);
                        }
                      }}
                      placeholder="Enter count..."
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#e63946] transition-all"
                    />
                  </div>
                </>
              )}

              {/* Total Cost Display */}
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#e63946]/20 to-[#c52a36]/20 border border-[#fcbf49]/30 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/60 text-sm mb-1">Total Cost</p>
                    <p className="text-white text-2xl mb-0">
                      {(() => {
                        const isMultiEntryCategory =
                          contestForPayment.category === "Head to Head" ||
                          contestForPayment.category === "Winner Takes All" ||
                          contestForPayment.category === "Small Leagues";
                        const multiplier = isMultiEntryCategory
                          ? manualEntryValue
                            ? parseInt(manualEntryValue) || 1
                            : paymentMultiplier
                          : 1;
                        return Math.floor(
                          multiplier * contestForPayment.entryFee,
                        );
                      })()}{" "}
                      USDT
                    </p>
                  </div>
                  {(contestForPayment.category === "Head to Head" ||
                    contestForPayment.category === "Winner Takes All" ||
                    contestForPayment.category === "Small Leagues") && (
                    <div className="text-right">
                      <p className="text-white/60 text-sm mb-1">Entries</p>
                      <p className="text-[#fcbf49] text-2xl mb-0">
                        {manualEntryValue || paymentMultiplier}x
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Insufficient Balance Warning */}
              {(() => {
                const isMultiEntryCategory =
                  contestForPayment.category === "Head to Head" ||
                  contestForPayment.category === "Winner Takes All" ||
                  contestForPayment.category === "Small Leagues";
                const multiplier = isMultiEntryCategory
                  ? manualEntryValue
                    ? parseInt(manualEntryValue) || 1
                    : paymentMultiplier
                  : 1;
                const totalCost = contestForPayment.entryFee * multiplier;

                return (
                  userBalance < totalCost && (
                    <div className="flex items-center gap-2 p-3 bg-red-500/20 border border-red-500/30 rounded-xl">
                      <Info className="w-4 h-4 text-red-400 flex-shrink-0" />
                      <p className="text-red-300 text-sm mb-0">
                        Insufficient balance! Please add funds to continue.
                      </p>
                    </div>
                  )
                );
              })()}

              {/* Action Buttons */}
              <div className="flex gap-3">
                {/* Cancel Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowPaymentConfirmation(false);
                    setSelectedTeamForPayment([]);
                    setSelectedTeamsForMultiEntry([]);
                    setContestForPayment(null);
                    setPaymentMultiplier(1);
                    setManualEntryValue("");
                  }}
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 transition-all"
                >
                  Cancel
                </motion.button>

                {/* Confirm Payment Button */}
                <motion.button
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 0 25px rgba(0, 156, 26, 0.5)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handlePaymentConfirm}
                  disabled={(() => {
                    if (!contestForPayment) return true;

                    const totalCost =
                      contestForPayment.entryFee *
                      selectedTeamForPayment.length;

                    return userBalance < totalCost;
                  })()}
                  className={`flex-1 px-4 py-3 rounded-xl shadow-lg transition-all ${
                    contestForPayment &&
                    userBalance >=
                      contestForPayment.entryFee * selectedTeamForPayment.length
                      ? "bg-gradient-to-r from-[#009C1A] to-[#009C1A] text-white hover:shadow-xl"
                      : "bg-gray-500/50 text-white/50 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Confirm Payment</span>
                  </div>
                </motion.button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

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
                    <SheetTitle className="text-white text-xl mb-1">
                      {selectedTeam.teamName}
                    </SheetTitle>
                    <SheetDescription className="text-sm text-white/60">
                      {selectedTeam.match?.team1?.name || "Team 1"} vs{" "}
                      {selectedTeam.match?.team2?.name || "Team 2"}
                    </SheetDescription>
                  </div>
                </div>
              </SheetHeader>

              {/* Team Stats */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-xl p-3 border border-white/20">
                  <p className="text-xs text-white/60 mb-1">Players</p>
                  <p className="text-white text-lg mb-0">
                    {selectedTeam.players.length}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 backdrop-blur-xl rounded-xl p-3 border border-yellow-500/30">
                  <p className="text-xs text-yellow-400 mb-1">Captain</p>
                  <p className="text-white text-sm mb-0 truncate">
                    {selectedTeam.captain.name}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-xl rounded-xl p-3 border border-blue-500/30">
                  <p className="text-xs text-blue-400 mb-1">Vice-Captain</p>
                  <p className="text-white text-sm mb-0 truncate">
                    {selectedTeam.viceCaptain.name}
                  </p>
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
