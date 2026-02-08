import { useState, useEffect } from 'react';
import { ArrowLeft, Trophy, Zap, Target, TrendingUp, Star, Award, Crown, CheckCircle2, Users, Lock, Clock, Flame, DollarSign, X, Calendar, XCircle, Medal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from './AppContext';
import { toast } from 'sonner';
import type { Screen } from '../App';

interface PredictionContest {
  id: number;
  question: string;
  options: string[];
  entryFee: number;
  winningAmount: number;
  icon: any;
  gradient: string;
  iconColor: string;
  spotsFilled: number;
  totalSpots: number;
  category: string;
}

interface PredictionScreenProps {
  onNavigate: (screen: Screen, data?: any) => void;
  data?: any;
}

export function PredictionScreen({ onNavigate, data }: PredictionScreenProps) {
  const match = data?.match || {
    id: 1,
    team1: { name: 'SA-W', fullName: 'South Africa Women', flag: '🇿🇦', score: '156/4', overs: '18.2' },
    team2: { name: 'AUS-W', fullName: 'Australia Women', flag: '🇦🇺', score: '142/10', overs: '20.0' },
    tournament: "ICC Women's T20 World Cup",
    time: 'SA-W need 43 runs in 10 balls',
    status: 'live'
  };

  const { userBalance, setUserBalance } = useApp();
  const [joinedPredictions, setJoinedPredictions] = useState<any>({});
  const [activeTab, setActiveTab] = useState<'contests' | 'myPredictions' | 'results'>('contests');

  // Modal state
  const [showMultiplierModal, setShowMultiplierModal] = useState(false);
  const [selectedPrediction, setSelectedPrediction] = useState<PredictionContest | null>(null);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [multiplier, setMultiplier] = useState(1);

  // Temporary selection state (before confirmation)
  const [tempSelections, setTempSelections] = useState<{ [key: number]: string }>({});

  useEffect(() => {
    // Load joined predictions from localStorage
    const saved = localStorage.getItem(`predictions_match_${match.id}`);
    if (saved) {
      setJoinedPredictions(JSON.parse(saved));
    }
  }, [match.id]);

  const savePredictions = (predictions: any) => {
    setJoinedPredictions(predictions);
    localStorage.setItem(`predictions_match_${match.id}`, JSON.stringify(predictions));
  };

  const getPredictionState = (predictionId: number) => {
    const pred = joinedPredictions[predictionId];
    return {
      hasUserJoined: !!pred,
      userOption: pred?.option || null,
      spotsFilled: pred?.spotsFilled || 0
    };
  };

  const handlePredictionOptionClick = (prediction: PredictionContest, option: string) => {
    const state = getPredictionState(prediction.id);

    if (state.hasUserJoined) {
      toast.error('You have already joined this prediction');
      return;
    }

    // Just select the option (don't open modal yet)
    setTempSelections(prev => ({
      ...prev,
      [prediction.id]: option
    }));
  };

  const handleMakePrediction = (prediction: PredictionContest) => {
    const selectedOpt = tempSelections[prediction.id];
    if (!selectedOpt) return;

    // Open multiplier modal with selected option
    setSelectedPrediction(prediction);
    setSelectedOption(selectedOpt);
    setMultiplier(1);
    setShowMultiplierModal(true);
  };

  const handleConfirmPrediction = () => {
    if (!selectedPrediction) return;

    const totalEntryFee = selectedPrediction.entryFee * multiplier;
    const totalWinning = selectedPrediction.winningAmount * multiplier;

    if (userBalance < totalEntryFee) {
      toast.error('Insufficient balance');
      return;
    }

    // Deduct balance
    setUserBalance(userBalance - totalEntryFee);

    // Save prediction
    const newPredictions = {
      ...joinedPredictions,
      [selectedPrediction.id]: {
        option: selectedOption,
        multiplier: multiplier,
        entryFee: totalEntryFee,
        potentialWin: totalWinning,
        spotsFilled: 2,
        timestamp: new Date().toISOString()
      }
    };
    savePredictions(newPredictions);

    // Save to user predictions history
    const userPredictions = JSON.parse(localStorage.getItem('userPredictions') || '[]');
    userPredictions.push({
      id: Date.now(),
      matchId: match.id,
      match: match,
      prediction: selectedPrediction,
      selectedOption: selectedOption,
      multiplier: multiplier,
      amount: totalEntryFee,
      potentialWin: totalWinning,
      timestamp: new Date().toISOString(),
      status: 'pending'
    });
    localStorage.setItem('userPredictions', JSON.stringify(userPredictions));

    // Clear temporary selection for this prediction
    setTempSelections(prev => {
      const newSelections = { ...prev };
      delete newSelections[selectedPrediction.id];
      return newSelections;
    });

    setShowMultiplierModal(false);
    toast.success(`Prediction placed: ${selectedOption} (${multiplier}x)!`);
  };

  const predictionContests: PredictionContest[] = [
    {
      id: 1,
      question: 'Who will win the match?',
      options: [match.team1.name, match.team2.name],
      entryFee: 10,
      winningAmount: 18,
      icon: Trophy,
      gradient: 'from-[#e63946] to-[#f77f00]',
      iconColor: 'text-[#e63946]',
      spotsFilled: 0,
      totalSpots: 2,
      category: 'Match Winner'
    },
    {
      id: 2,
      question: 'Will this over have 10+ runs?',
      options: ['Yes', 'No'],
      entryFee: 5,
      winningAmount: 9,
      icon: TrendingUp,
      gradient: 'from-[#f77f00] to-[#fcbf49]',
      iconColor: 'text-[#f77f00]',
      spotsFilled: 0,
      totalSpots: 2,
      category: 'Over Prediction'
    },
    {
      id: 3,
      question: 'Next ball will be?',
      options: ['Wicket', 'Boundary'],
      entryFee: 15,
      winningAmount: 27,
      icon: Target,
      gradient: 'from-[#e63946] to-[#c52a36]',
      iconColor: 'text-[#e63946]',
      spotsFilled: 0,
      totalSpots: 2,
      category: 'Next Ball'
    },
    {
      id: 4,
      question: 'Who will hit the next six?',
      options: ['Batsman 1', 'Batsman 2'],
      entryFee: 20,
      winningAmount: 36,
      icon: Zap,
      gradient: 'from-[#fcbf49] to-[#f77f00]',
      iconColor: 'text-[#fcbf49]',
      spotsFilled: 0,
      totalSpots: 2,
      category: 'Player Prediction'
    },
    {
      id: 5,
      question: 'Will there be a wicket in next 3 balls?',
      options: ['Yes', 'No'],
      entryFee: 8,
      winningAmount: 14,
      icon: Target,
      gradient: 'from-[#009C1A] to-[#007A15]',
      iconColor: 'text-[#009C1A]',
      spotsFilled: 0,
      totalSpots: 2,
      category: 'Next Ball'
    },
    {
      id: 6,
      question: `Which team will score more in this over?`,
      options: [match.team1.name, match.team2.name],
      entryFee: 25,
      winningAmount: 45,
      icon: Award,
      gradient: 'from-[#e63946] to-[#f77f00]',
      iconColor: 'text-[#e63946]',
      spotsFilled: 0,
      totalSpots: 2,
      category: 'Over Prediction'
    },
    {
      id: 7,
      question: 'Next ball outcome?',
      options: ['Dot Ball', 'Run Scored'],
      entryFee: 12,
      winningAmount: 21,
      icon: Star,
      gradient: 'from-[#f77f00] to-[#fcbf49]',
      iconColor: 'text-[#f77f00]',
      spotsFilled: 0,
      totalSpots: 2,
      category: 'Next Ball'
    },
    {
      id: 8,
      question: 'Will this over be a maiden?',
      options: ['Yes', 'No'],
      entryFee: 18,
      winningAmount: 32,
      icon: Crown,
      gradient: 'from-[#8b5cf6] to-[#a78bfa]',
      iconColor: 'text-[#8b5cf6]',
      spotsFilled: 0,
      totalSpots: 2,
      category: 'Over Prediction'
    },
    {
      id: 9,
      question: 'Who will score the next boundary?',
      options: ['Batsman 1', 'Batsman 2'],
      entryFee: 15,
      winningAmount: 27,
      icon: Flame,
      gradient: 'from-[#e63946] to-[#f77f00]',
      iconColor: 'text-[#e63946]',
      spotsFilled: 0,
      totalSpots: 2,
      category: 'Player Prediction'
    },
    {
      id: 10,
      question: 'Will next ball be a wide or no ball?',
      options: ['Yes', 'No'],
      entryFee: 10,
      winningAmount: 18,
      icon: Target,
      gradient: 'from-[#06b6d4] to-[#22d3ee]',
      iconColor: 'text-[#06b6d4]',
      spotsFilled: 0,
      totalSpots: 2,
      category: 'Next Ball'
    },
    {
      id: 11,
      question: 'Total runs in this over?',
      options: ['Under 7', 'Over 7'],
      entryFee: 12,
      winningAmount: 21,
      icon: TrendingUp,
      gradient: 'from-[#f77f00] to-[#fcbf49]',
      iconColor: 'text-[#f77f00]',
      spotsFilled: 0,
      totalSpots: 2,
      category: 'Over Prediction'
    },
    {
      id: 12,
      question: 'Next dismissal type?',
      options: ['Bowled/LBW', 'Caught/Other'],
      entryFee: 20,
      winningAmount: 36,
      icon: Award,
      gradient: 'from-[#e63946] to-[#c52a36]',
      iconColor: 'text-[#e63946]',
      spotsFilled: 0,
      totalSpots: 2,
      category: 'Special'
    }
  ];


  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] flex flex-col">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-50 border-b border-white/10 bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] backdrop-blur-xl"
      >
        {/* Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#e63946]/5 via-transparent to-transparent pointer-events-none"></div>

        <div className="relative px-4 pt-4 pb-3">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => onNavigate('liveMatches')}
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>

            <div className="text-center flex-1">
              <h1 className="text-white mb-0 text-lg flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-sm shadow-green-500"></div>
                Live Predictions
              </h1>
              <p className="text-white/60 text-sm mb-0">Choose your side</p>
            </div>

            <button
              onClick={() => onNavigate('myPredictionsResults')}
              className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#fcbf49] to-[#f77f00] text-white flex items-center gap-1.5 shadow-lg"
            >
              <Target className="w-4 h-4" />
              <span className="text-sm">My Predictions</span>
            </button>
          </div>

          {/* Live Match Info Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10"
          >
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-[#e63946]/20 rounded-full blur-3xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute bottom-0 left-0 w-32 h-32 bg-[#f77f00]/20 rounded-full blur-3xl"
                animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
              />
            </div>

            <div className="relative p-2.5">
              {/* Tournament */}
              <div className="mb-2">
                <p className="text-white/40 text-[11px] mb-0 truncate tracking-wide uppercase">{match.tournament}</p>
              </div>

              {/* Teams in One Row */}
              <div className="flex items-center justify-between gap-3 mb-2">
                {/* Team 1 */}
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <div className="min-w-0 flex-1">
                    <p className="text-white mb-0.5 truncate tracking-tight">{match.team1.name}</p>
                    {match.team1.score && (
                      <p className="text-[#fcbf49] text-xs mb-0 tracking-wide">{match.team1.score}</p>
                    )}
                  </div>
                </div>

                {/* VS */}
                <div className="flex-shrink-0 px-3">
                  <div className="px-2 py-0.5 bg-white/5 rounded border border-white/10">
                    <span className="text-white/50 text-[10px] tracking-widest">VS</span>
                  </div>
                </div>

                {/* Team 2 */}
                <div className="flex items-center gap-2 flex-1 min-w-0 justify-end text-right">
                  <div className="min-w-0 flex-1">
                    <p className="text-white mb-0.5 truncate tracking-tight">{match.team2.name}</p>
                    {match.team2.score && (
                      <p className="text-[#fcbf49] text-xs mb-0 tracking-wide">{match.team2.score}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Match Status */}
              {match.time && (
                <div className="mt-2 px-3 py-1 bg-gradient-to-r from-[#fcbf49]/10 to-[#f77f00]/10 rounded-lg border border-[#fcbf49]/30 shadow-sm">
                  <p className="text-[#fcbf49] text-[11px] text-center mb-0 tracking-wide">{match.time}</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.header>

      {/* Tabs */}
      <div className="sticky top-0 z-40 bg-[#1a1a2e]/95 backdrop-blur-xl border-b border-white/10">
        <div className="flex gap-2 p-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab('contests')}
            className={`flex-1 py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === 'contests'
              ? 'bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white shadow-lg shadow-[#e63946]/30'
              : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
              }`}
          >
            <Trophy className="w-4 h-4" />
            <span className="text-sm">Contests</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab('myPredictions')}
            className={`flex-1 py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === 'myPredictions'
              ? 'bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white shadow-lg shadow-[#e63946]/30'
              : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
              }`}
          >
            <Target className="w-4 h-4" />
            <span className="text-sm">Predictions</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab('results')}
            className={`flex-1 py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === 'results'
              ? 'bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white shadow-lg shadow-[#e63946]/30'
              : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
              }`}
          >
            <Award className="w-4 h-4" />
            <span className="text-sm">Results</span>
          </motion.button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        <AnimatePresence mode="wait">
          {activeTab === 'contests' && (
            <motion.div
              key="contests"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="p-5 space-y-6"
            >
              {/* Prediction Contests */}
              {predictionContests.map((prediction, index) => {
                const predictionState = getPredictionState(prediction.id);
                const isFull = predictionState.spotsFilled >= prediction.totalSpots;
                const isWaiting = predictionState.spotsFilled === 1;

                return (
                  <motion.div
                    key={prediction.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all"
                  >
                    {/* Header */}
                    <div className="p-4 border-b border-white/10">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${prediction.gradient.replace('from-', 'from-').replace('to-', 'to-')}/20 border border-white/20 flex items-center justify-center flex-shrink-0`}>
                          <prediction.icon className={`w-5 h-5 ${prediction.iconColor}`} />
                        </div>

                        <div className="flex-1">
                          <h3 className="text-white mb-1">{prediction.question}</h3>
                          <div className="flex items-center gap-2">
                            <span className="text-[#009C1A] text-base font-bold">Entry: {prediction.entryFee} USDT</span>
                            <span className="text-white/40">•</span>
                            <span className="bg-gradient-to-r from-[#e63946] to-[#f77f00] bg-clip-text text-transparent text-base font-bold">Win: {prediction.winningAmount} USDT</span>
                          </div>
                        </div>

                        {isFull && (
                          <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-[#e63946]/20 border border-[#e63946]/30">
                            <Lock className="w-3 h-3 text-[#e63946]" />
                            <span className="text-xs text-[#e63946]">Full</span>
                          </div>
                        )}

                        {isWaiting && (
                          <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-[#fcbf49]/20 border border-[#fcbf49]/30">
                            <Clock className="w-3 h-3 text-[#fcbf49]" />
                            <span className="text-xs text-[#fcbf49]">1 waiting</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Options */}
                    <div className="p-4 space-y-3">
                      <p className="text-white/60 text-sm mb-3">Choose your prediction:</p>

                      <div className="grid grid-cols-2 gap-3">
                        {prediction.options.map((option, optionIndex) => {
                          const isUserOption = predictionState.hasUserJoined && predictionState.userOption === option;
                          const isOpponentOption = predictionState.hasUserJoined && predictionState.userOption !== option && predictionState.spotsFilled === 2;
                          const isSelected = tempSelections[prediction.id] === option;

                          return (
                            <motion.button
                              key={optionIndex}
                              whileHover={{ scale: isFull ? 1 : 1.02 }}
                              whileTap={{ scale: isFull ? 1 : 0.98 }}
                              disabled={isFull}
                              onClick={() => !isFull && handlePredictionOptionClick(prediction, option)}
                              className={`relative overflow-hidden p-4 rounded-xl border transition-all ${isUserOption
                                ? 'bg-[#009C1A]/20 border-[#009C1A] ring-2 ring-[#009C1A]/50'
                                : isOpponentOption
                                  ? 'bg-[#e63946]/20 border-[#e63946] ring-2 ring-[#e63946]/50'
                                  : isSelected
                                    ? 'bg-[#009C1A]/20 border-[#009C1A] ring-2 ring-[#009C1A]/50'
                                    : isFull
                                      ? 'bg-white/5 border-white/10 cursor-not-allowed opacity-50'
                                      : 'bg-white/10 border-white/20 hover:border-white/40 hover:bg-white/15'
                                }`}
                            >
                              <div className="relative z-10 flex items-center justify-center gap-2">
                                {isSelected && !isUserOption && (
                                  <CheckCircle2 className="w-4 h-4 text-[#06d6a0]" />
                                )}
                                <p className="text-white text-center mb-0">{option}</p>
                              </div>
                              {isUserOption && (
                                <p className="text-[#06d6a0] text-xs text-center mb-0 mt-1">Your Pick</p>
                              )}
                              {isOpponentOption && (
                                <p className="text-[#e63946] text-xs text-center mb-0 mt-1">Opponent</p>
                              )}

                              {!isFull && !isUserOption && !isSelected && (
                                <motion.div
                                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                                  initial={{ x: '-100%' }}
                                  whileHover={{ x: '100%' }}
                                  transition={{ duration: 0.5 }}
                                />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="p-4 bg-white/5 border-t border-white/10">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-white/40" />
                          <span className="text-white/60 text-sm">
                            {predictionState.spotsFilled}/{prediction.totalSpots} spots filled
                          </span>
                        </div>

                        {!isFull && !predictionState.hasUserJoined ? (
                          tempSelections[prediction.id] ? (
                            <motion.button
                              initial={{ scale: 0.9, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleMakePrediction(prediction)}
                              className={`px-6 py-2 rounded-xl bg-gradient-to-r ${prediction.gradient} text-white shadow-lg flex items-center gap-2 hover:shadow-xl transition-all`}
                            >
                              <span className="text-sm">Make Prediction • {prediction.entryFee} USDT</span>
                            </motion.button>
                          ) : (
                            <div className="px-6 py-2 rounded-xl bg-white/5 border border-white/10 text-white/40 flex items-center gap-2">
                              <span className="text-sm">Select an option</span>
                            </div>
                          )
                        ) : predictionState.hasUserJoined ? (
                          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10">
                            <CheckCircle2 className="w-4 h-4 text-[#06d6a0]" />
                            <span className="text-white/80 text-sm">Confirmed</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10">
                            <Lock className="w-4 h-4 text-white/40" />
                            <span className="text-white/60 text-sm">Full</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Glow effect for available predictions */}
                    {!isFull && !predictionState.hasUserJoined && (
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${prediction.gradient} opacity-0 hover:opacity-10 blur-xl -z-10 transition-all duration-500`}></div>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {activeTab === 'myPredictions' && (
            <motion.div
              key="myPredictions"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="p-5 space-y-4"
            >
              {/* User's Predictions for this match */}
              {Object.entries(joinedPredictions).length > 0 ? (
                Object.entries(joinedPredictions).map(([predId, pred]: [string, any]) => {
                  const prediction = predictionContests.find(p => p.id === parseInt(predId));
                  if (!prediction) return null;

                  return (
                    <motion.div
                      key={predId}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 overflow-hidden"
                    >
                      <div className="p-4 border-b border-white/10 bg-white/5">
                        <div className="flex items-start gap-3 mb-3">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${prediction.gradient}/20 border border-white/20 flex items-center justify-center flex-shrink-0`}>
                            <prediction.icon className={`w-5 h-5 ${prediction.iconColor}`} />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-white mb-1">{prediction.question}</h3>
                            <div className="flex items-center gap-2">
                              <span className="text-[#e63946] text-sm">{pred.entryFee} USDT</span>
                              <span className="text-white/40">•</span>
                              <span className="text-[#fcbf49] text-sm">{pred.multiplier}x Multiplier</span>
                            </div>
                          </div>
                          <div className="px-3 py-1.5 rounded-lg bg-[#fcbf49]/20 border-[#fcbf49]/30">
                            <span className="text-xs text-[#fcbf49]">Pending</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-white/40 text-xs mb-1">Your Choice</p>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#06d6a0]" />
                              <span className="text-white text-sm">{pred.option}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-white/40 text-xs mb-1">Entry</p>
                            <p className="text-[#e63946] text-sm">{pred.entryFee} USDT</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-[#06d6a0]/10 to-transparent border border-[#06d6a0]/20">
                          <div className="flex items-center gap-2">
                            <Trophy className="w-4 h-4 text-[#06d6a0]" />
                            <span className="text-white/80 text-sm">Potential Win</span>
                          </div>
                          <span className="text-[#06d6a0]">{pred.potentialWin} USDT</span>
                        </div>

                        <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                          <Calendar className="w-3.5 h-3.5 text-white/40" />
                          <p className="text-white/40 text-xs">{new Date(pred.timestamp).toLocaleString()}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-4">
                    <Target className="w-12 h-12 text-white/20" />
                  </div>
                  <p className="text-white/60 text-center mb-2">No predictions yet</p>
                  <p className="text-white/40 text-sm text-center">Make predictions in the Contests tab</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="p-5 space-y-4"
            >
              {/* Summary Stats */}
              <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#06d6a0]/20 to-[#06d6a0]/10 flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-[#06d6a0]" />
                  </div>
                  <div>
                    <h3 className="text-white mb-0.5">Match Results</h3>
                    <p className="text-white/60 text-sm">{match.team1.name} won by 14 runs</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-gradient-to-br from-[#06d6a0]/10 to-transparent rounded-xl p-3 border border-[#06d6a0]/20">
                    <Trophy className="w-5 h-5 text-[#06d6a0] mb-2" />
                    <p className="text-white/60 text-xs mb-1">Won</p>
                    <p className="text-[#06d6a0] text-xl">3</p>
                  </div>
                  <div className="bg-gradient-to-br from-[#e63946]/10 to-transparent rounded-xl p-3 border border-[#e63946]/20">
                    <XCircle className="w-5 h-5 text-[#e63946] mb-2" />
                    <p className="text-white/60 text-xs mb-1">Lost</p>
                    <p className="text-[#e63946] text-xl">1</p>
                  </div>
                  <div className="bg-gradient-to-br from-[#fcbf49]/10 to-transparent rounded-xl p-3 border border-[#fcbf49]/20">
                    <Zap className="w-5 h-5 text-[#fcbf49] mb-2" />
                    <p className="text-white/60 text-xs mb-1">Profit</p>
                    <p className="text-[#fcbf49] text-xl">+45</p>
                    <p className="text-white/40 text-xs">USDT</p>
                  </div>
                </div>
              </div>

              {/* Individual Prediction Results */}
              <div className="space-y-3">
                <h4 className="text-white/80 mb-3">Your Predictions</h4>

                {/* Won Prediction 1 */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-br from-[#06d6a0]/20 to-[#06d6a0]/5 rounded-2xl border-2 border-[#06d6a0]/40 overflow-hidden"
                >
                  <div className="p-4 border-b border-[#06d6a0]/20 bg-[#06d6a0]/10">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-[#06d6a0]/20 flex items-center justify-center">
                          <Trophy className="w-4 h-4 text-[#06d6a0]" />
                        </div>
                        <div>
                          <p className="text-white text-sm mb-0">Who will win the toss?</p>
                          <p className="text-[#06d6a0] text-xs">Winner - You Won!</p>
                        </div>
                      </div>
                      <div className="px-3 py-1 rounded-lg bg-[#06d6a0]/30 border border-[#06d6a0]/50">
                        <span className="text-xs text-[#06d6a0]">WON</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/40 text-xs mb-1">Your Choice</p>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#06d6a0]" />
                          <span className="text-white text-sm">{match.team1.name}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white/40 text-xs mb-1">Result</p>
                        <div className="flex items-center gap-1">
                          <Medal className="w-4 h-4 text-[#fcbf49]" />
                          <span className="text-white text-sm">{match.team1.name}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#06d6a0]/20">
                      <div>
                        <p className="text-white/40 text-xs">Entry Fee</p>
                        <p className="text-white text-sm">10 USDT</p>
                      </div>
                      <div className="text-center">
                        <p className="text-white/40 text-xs">Multiplier</p>
                        <p className="text-[#fcbf49] text-sm">2x</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white/40 text-xs">Won Amount</p>
                        <p className="text-[#06d6a0]">+20 USDT</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Won Prediction 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-gradient-to-br from-[#06d6a0]/20 to-[#06d6a0]/5 rounded-2xl border-2 border-[#06d6a0]/40 overflow-hidden"
                >
                  <div className="p-4 border-b border-[#06d6a0]/20 bg-[#06d6a0]/10">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-[#06d6a0]/20 flex items-center justify-center">
                          <Zap className="w-4 h-4 text-[#06d6a0]" />
                        </div>
                        <div>
                          <p className="text-white text-sm mb-0">Total runs in match?</p>
                          <p className="text-[#06d6a0] text-xs">Winner - You Won!</p>
                        </div>
                      </div>
                      <div className="px-3 py-1 rounded-lg bg-[#06d6a0]/30 border border-[#06d6a0]/50">
                        <span className="text-xs text-[#06d6a0]">WON</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/40 text-xs mb-1">Your Choice</p>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#06d6a0]" />
                          <span className="text-white text-sm">Over 280</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white/40 text-xs mb-1">Result</p>
                        <div className="flex items-center gap-1">
                          <Medal className="w-4 h-4 text-[#fcbf49]" />
                          <span className="text-white text-sm">298 runs</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#06d6a0]/20">
                      <div>
                        <p className="text-white/40 text-xs">Entry Fee</p>
                        <p className="text-white text-sm">5 USDT</p>
                      </div>
                      <div className="text-center">
                        <p className="text-white/40 text-xs">Multiplier</p>
                        <p className="text-[#fcbf49] text-sm">1x</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white/40 text-xs">Won Amount</p>
                        <p className="text-[#06d6a0]">+10 USDT</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Won Prediction 3 */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-gradient-to-br from-[#06d6a0]/20 to-[#06d6a0]/5 rounded-2xl border-2 border-[#06d6a0]/40 overflow-hidden"
                >
                  <div className="p-4 border-b border-[#06d6a0]/20 bg-[#06d6a0]/10">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-[#06d6a0]/20 flex items-center justify-center">
                          <Star className="w-4 h-4 text-[#06d6a0]" />
                        </div>
                        <div>
                          <p className="text-white text-sm mb-0">Top scorer of the match?</p>
                          <p className="text-[#06d6a0] text-xs">Winner - You Won!</p>
                        </div>
                      </div>
                      <div className="px-3 py-1 rounded-lg bg-[#06d6a0]/30 border border-[#06d6a0]/50">
                        <span className="text-xs text-[#06d6a0]">WON</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/40 text-xs mb-1">Your Choice</p>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#06d6a0]" />
                          <span className="text-white text-sm">{match.team1.name} Player</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white/40 text-xs mb-1">Result</p>
                        <div className="flex items-center gap-1">
                          <Medal className="w-4 h-4 text-[#fcbf49]" />
                          <span className="text-white text-sm">L. Wolvaardt (87)</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#06d6a0]/20">
                      <div>
                        <p className="text-white/40 text-xs">Entry Fee</p>
                        <p className="text-white text-sm">15 USDT</p>
                      </div>
                      <div className="text-center">
                        <p className="text-white/40 text-xs">Multiplier</p>
                        <p className="text-[#fcbf49] text-sm">1x</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white/40 text-xs">Won Amount</p>
                        <p className="text-[#06d6a0]">+30 USDT</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Lost Prediction */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-br from-[#e63946]/20 to-[#e63946]/5 rounded-2xl border-2 border-[#e63946]/40 overflow-hidden"
                >
                  <div className="p-4 border-b border-[#e63946]/20 bg-[#e63946]/10">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-[#e63946]/20 flex items-center justify-center">
                          <Target className="w-4 h-4 text-[#e63946]" />
                        </div>
                        <div>
                          <p className="text-white text-sm mb-0">Highest wicket taker?</p>
                          <p className="text-[#e63946] text-xs">Lost - Better luck next time!</p>
                        </div>
                      </div>
                      <div className="px-3 py-1 rounded-lg bg-[#e63946]/30 border border-[#e63946]/50">
                        <span className="text-xs text-[#e63946]">LOST</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/40 text-xs mb-1">Your Choice</p>
                        <div className="flex items-center gap-2">
                          <XCircle className="w-4 h-4 text-[#e63946]" />
                          <span className="text-white text-sm">{match.team2.name} Player</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white/40 text-xs mb-1">Actual Result</p>
                        <div className="flex items-center gap-1">
                          <Medal className="w-4 h-4 text-[#fcbf49]" />
                          <span className="text-white text-sm">M. Kapp (4/18)</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#e63946]/20">
                      <div>
                        <p className="text-white/40 text-xs">Entry Fee</p>
                        <p className="text-white text-sm">15 USDT</p>
                      </div>
                      <div className="text-center">
                        <p className="text-white/40 text-xs">Multiplier</p>
                        <p className="text-white/60 text-sm">1x</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white/40 text-xs">Lost Amount</p>
                        <p className="text-[#e63946]">-15 USDT</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Total Summary */}
              <div className="mt-6 p-5 bg-gradient-to-r from-[#fcbf49]/20 to-transparent rounded-2xl border border-[#fcbf49]/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#fcbf49]/20 flex items-center justify-center">
                      <DollarSign className="w-5 h-5 text-[#fcbf49]" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm mb-0.5">Net Profit</p>
                      <p className="text-[#06d6a0]">+45 USDT</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white/40 text-xs mb-0.5">Total Invested</p>
                    <p className="text-white text-sm">45 USDT</p>
                    <p className="text-white/40 text-xs mt-1">Total Won</p>
                    <p className="text-[#06d6a0] text-sm">90 USDT</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>


      {/* Multiplier Modal */}
      <AnimatePresence>
        {showMultiplierModal && selectedPrediction && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-end justify-center"
            onClick={() => setShowMultiplierModal(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="w-full max-w-lg bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] rounded-t-3xl overflow-hidden border-t border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="relative p-5 border-b border-white/10">
                <div className="absolute inset-0 bg-gradient-to-b from-[#e63946]/10 to-transparent pointer-events-none"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedPrediction.gradient}/20 border border-white/20 flex items-center justify-center`}>
                      <selectedPrediction.icon className={`w-6 h-6 ${selectedPrediction.iconColor}`} />
                    </div>
                    <div>
                      <h2 className="text-white mb-0 text-lg">Confirm Prediction</h2>
                      <p className="text-white/60 text-xs mb-0">Set your multiplier</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowMultiplierModal(false)}
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-5 max-h-[80vh] overflow-y-auto scrollbar-hide">
                {/* Selected Prediction Info */}
                <div className="relative overflow-hidden bg-gradient-to-br from-white/10 via-white/5 to-transparent rounded-2xl p-5 border border-white/20">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#e63946]/20 to-transparent blur-3xl"></div>
                  <div className="relative space-y-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-1 h-6 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
                      <p className="text-white/50 text-xs uppercase tracking-wider">Prediction Question</p>
                    </div>
                    <p className="text-white text-lg">{selectedPrediction.question}</p>

                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <div>
                        <p className="text-white/40 text-xs mb-1.5">Your Choice</p>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#06d6a0]" />
                          <p className="text-white">{selectedOption}</p>
                        </div>
                      </div>
                      <div className="px-4 py-2.5 rounded-xl bg-gradient-to-br from-[#06d6a0]/20 to-[#06d6a0]/5 border border-[#06d6a0]/30 shadow-lg">
                        <CheckCircle2 className="w-5 h-5 text-[#06d6a0]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Multiplier Selection */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-5 bg-gradient-to-b from-[#f77f00] to-[#fcbf49] rounded-full"></div>
                    <p className="text-white/70 text-sm uppercase tracking-wider">Select Multiplier</p>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {[2, 5, 20, 50, 100, 200].map((mult) => (
                      <motion.button
                        key={mult}
                        onClick={() => setMultiplier(mult)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`relative py-3.5 rounded-xl border-2 transition-all text-center ${multiplier === mult
                          ? 'bg-gradient-to-br from-[#e63946]/30 to-[#e63946]/10 border-[#e63946] shadow-lg shadow-[#e63946]/20'
                          : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 hover:shadow-md'
                          }`}
                      >
                        {multiplier === mult && (
                          <motion.div
                            layoutId="multiplier-indicator"
                            className="absolute inset-0 bg-gradient-to-br from-[#e63946]/20 to-transparent rounded-xl"
                          />
                        )}
                        <span className={`relative block text-center ${multiplier === mult ? 'text-[#e63946]' : 'text-white/60'
                          }`}>
                          {mult}x
                        </span>
                      </motion.button>
                    ))}
                  </div>

                  <div className="relative">
                    <input
                      type="number"
                      min="1"
                      placeholder="Enter custom multiplier"
                      value={multiplier > 200 || ![2, 5, 20, 50, 100, 200].includes(multiplier) ? multiplier : ''}
                      onChange={(e) => {
                        const value = parseInt(e.target.value) || 1;
                        setMultiplier(Math.max(1, value));
                      }}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border-2 border-white/10 text-white text-center placeholder:text-white/40 focus:outline-none focus:border-[#e63946] focus:bg-white/10 transition-all"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none">✕</div>
                  </div>
                </div>

                {/* Calculation Summary */}
                <div className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] rounded-2xl p-5 border border-white/20 shadow-2xl">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#f77f00]/10 to-transparent blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-[#e63946]/10 to-transparent blur-3xl"></div>

                  <div className="relative space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                      <Trophy className="w-4 h-4 text-[#fcbf49]" />
                      <p className="text-white/50 text-xs uppercase tracking-wider">Entry Breakdown</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                        <span className="text-white/60 text-sm">Base Entry Fee</span>
                        <span className="text-white">{selectedPrediction.entryFee} USDT</span>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                        <span className="text-white/60 text-sm">Multiplier</span>
                        <span className="text-[#fcbf49]">{multiplier}x</span>
                      </div>

                      <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                      <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-[#e63946]/20 to-[#f77f00]/20 border border-[#e63946]/30">
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-[#e63946]" />
                          <span className="text-white">Total Entry</span>
                        </div>
                        <span className="text-[#e63946] text-lg">{selectedPrediction.entryFee * multiplier} USDT</span>
                      </div>

                      <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-[#06d6a0]/20 to-[#06d6a0]/10 border border-[#06d6a0]/30">
                        <div className="flex items-center gap-2">
                          <Trophy className="w-4 h-4 text-[#06d6a0]" />
                          <span className="text-white">Potential Win</span>
                        </div>
                        <span className="text-[#06d6a0] text-lg">{selectedPrediction.winningAmount * multiplier} USDT</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Balance Check */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-white/10 to-white/5 border border-white/20">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#06d6a0] animate-pulse"></div>
                    <span className="text-white/60 text-sm">Available Balance</span>
                  </div>
                  <span className="text-white">{Math.floor(userBalance)} USDT</span>
                </div>

                {/* Confirm Button */}
                <motion.button
                  onClick={handleConfirmPrediction}
                  disabled={userBalance < selectedPrediction.entryFee * multiplier}
                  whileHover={{ scale: userBalance >= selectedPrediction.entryFee * multiplier ? 1.02 : 1 }}
                  whileTap={{ scale: userBalance >= selectedPrediction.entryFee * multiplier ? 0.98 : 1 }}
                  className={`w-full py-4 rounded-xl bg-gradient-to-r ${selectedPrediction.gradient} text-white shadow-xl flex items-center justify-center gap-2 transition-all ${userBalance < selectedPrediction.entryFee * multiplier
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:shadow-2xl'
                    }`}
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Confirm Prediction</span>
                </motion.button>

                {userBalance < selectedPrediction.entryFee * multiplier && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-center gap-2 p-3 rounded-lg bg-[#e63946]/10 border border-[#e63946]/30"
                  >
                    <X className="w-4 h-4 text-[#e63946]" />
                    <p className="text-[#e63946] text-sm">Insufficient balance - Please add funds</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}