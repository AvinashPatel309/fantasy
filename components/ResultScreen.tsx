import { useState, useEffect } from 'react';
import { ArrowLeft, Trophy, Medal, CheckCircle2, XCircle, Clock, Target, TrendingUp, TrendingDown, DollarSign, Award, PartyPopper, Frown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from './AppContext';
import type { Screen } from '../App'; 

interface ResultScreenProps {
  onNavigate: (screen: Screen, data?: any) => void;
  data?: any;
}

export function ResultScreen({ onNavigate, data }: ResultScreenProps) {
  const { userBalance } = useApp();
  const [predictions, setPredictions] = useState<any[]>([]);
  const [matchPredictions, setMatchPredictions] = useState<any[]>([]);

  useEffect(() => {
    // Load predictions from localStorage
    const storedPredictions = localStorage.getItem('userPredictions');
    if (storedPredictions) {
      const allPredictions = JSON.parse(storedPredictions);
      setPredictions(allPredictions);
      
      // Filter predictions for this match
      if (data?.match?.id) {
        const filtered = allPredictions.filter((p: any) => p.matchId === data.match.id);
        setMatchPredictions(filtered);
      }
    }
  }, [data?.match?.id]);

  const totalPredictions = matchPredictions.length;
  const wonPredictions = matchPredictions.filter(p => p.status === 'won').length;
  const lostPredictions = matchPredictions.filter(p => p.status === 'lost').length;
  const pendingPredictions = matchPredictions.filter(p => p.status === 'pending').length;
  
  const totalInvested = matchPredictions.reduce((sum, p) => sum + p.totalCost, 0);
  const totalWinnings = matchPredictions.filter(p => p.status === 'won').reduce((sum, p) => sum + p.totalWinning, 0);
  const netProfit = totalWinnings - totalInvested;
  const winRate = totalPredictions > 0 ? ((wonPredictions / (totalPredictions - pendingPredictions)) * 100 || 0) : 0;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'won':
        return <CheckCircle2 className="w-5 h-5 text-[#06d6a0]" />;
      case 'lost':
        return <XCircle className="w-5 h-5 text-[#e63946]" />;
      default:
        return <Clock className="w-5 h-5 text-[#fcbf49]" />;
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'won':
        return 'from-[#06d6a0]/20 to-[#06d6a0]/5 border-[#06d6a0]/30';
      case 'lost':
        return 'from-[#e63946]/20 to-[#e63946]/5 border-[#e63946]/30';
      default:
        return 'from-[#fcbf49]/20 to-[#fcbf49]/5 border-[#fcbf49]/30';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'won':
        return 'Won';
      case 'lost':
        return 'Lost';
      default:
        return 'Pending';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f0f1e] text-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] backdrop-blur-xl border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('contests', data)}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </motion.button>
            <div className="flex-1">
              <h1 className="text-white mb-0 text-lg flex items-center gap-2">
                <Medal className="w-5 h-5 text-[#fcbf49]" />
                Prediction Results
              </h1>
              {data?.match && (
                <p className="text-white/60 text-sm mb-0">
                  {typeof data.match.team1 === 'string' ? data.match.team1 : data.match.team1?.name || data.match.team1?.fullName || ''} vs {typeof data.match.team2 === 'string' ? data.match.team2 : data.match.team2?.name || data.match.team2?.fullName || ''}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 pb-24">
        {/* Overall Performance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-6 mb-6"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#fcbf49]/20 to-transparent rounded-bl-full"></div>
          
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 border border-[#fcbf49]/30 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-[#fcbf49]" />
              </div>
              <div>
                <h2 className="text-white mb-0 text-lg">Overall Performance</h2>
                <p className="text-white/60 text-xs mb-0">Your prediction summary</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-white/60" />
                  <p className="text-white/60 text-sm mb-0">Total Predictions</p>
                </div>
                <p className="text-white text-2xl mb-0">{totalPredictions}</p>
              </div>

              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-4 h-4 text-[#06d6a0]" />
                  <p className="text-white/60 text-sm mb-0">Win Rate</p>
                </div>
                <p className="text-[#06d6a0] text-2xl mb-0">{winRate.toFixed(1)}%</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-[#06d6a0]/10 rounded-lg p-3 border border-[#06d6a0]/30">
                <CheckCircle2 className="w-4 h-4 text-[#06d6a0] mb-1" />
                <p className="text-white/60 text-xs mb-1">Won</p>
                <p className="text-[#06d6a0] mb-0">{wonPredictions}</p>
              </div>

              <div className="bg-[#e63946]/10 rounded-lg p-3 border border-[#e63946]/30">
                <XCircle className="w-4 h-4 text-[#e63946] mb-1" />
                <p className="text-white/60 text-xs mb-1">Lost</p>
                <p className="text-[#e63946] mb-0">{lostPredictions}</p>
              </div>

              <div className="bg-[#fcbf49]/10 rounded-lg p-3 border border-[#fcbf49]/30">
                <Clock className="w-4 h-4 text-[#fcbf49] mb-1" />
                <p className="text-white/60 text-xs mb-1">Pending</p>
                <p className="text-[#fcbf49] mb-0">{pendingPredictions}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                <DollarSign className="w-4 h-4 text-white/60 mb-1" />
                <p className="text-white/60 text-xs mb-1">Invested</p>
                <p className="text-white text-sm mb-0">{Math.floor(totalInvested)} USDT</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4 text-center">
                <Trophy className="w-4 h-4 text-[#06d6a0] mb-1" />
                <p className="text-white/60 text-xs mb-1">Winnings</p>
                <p className="text-[#06d6a0] text-sm mb-0">{Math.floor(totalWinnings)} USDT</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4 text-center">
                {netProfit >= 0 ? (
                  <TrendingUp className="w-4 h-4 text-[#06d6a0] mb-1" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-[#e63946] mb-1" />
                )}
                <p className="text-white/60 text-xs mb-1">Net Profit</p>
                <p className={`text-sm mb-0 ${netProfit >= 0 ? 'text-[#06d6a0]' : 'text-[#e63946]'}`}>
                  {Math.floor(Math.abs(netProfit))} USDT
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Predictions List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white mb-0">All Predictions</h3>
            <p className="text-white/60 text-sm mb-0">{matchPredictions.length} total</p>
          </div>

          {matchPredictions.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
                <Target className="w-10 h-10 text-white/30" />
              </div>
              <p className="text-white/40 mb-1">No predictions found</p>
              <p className="text-white/30 text-sm mb-0">
                Make predictions to see results here
              </p>
            </motion.div>
          ) : (
            <AnimatePresence mode="popLayout">
              {matchPredictions.map((prediction, index) => (
                <motion.div
                  key={prediction.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${getStatusBgColor(prediction.status)} backdrop-blur-xl border p-4`}
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full"></div>
                  
                  <div className="relative">
                    {/* Status Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(prediction.status)}
                        <span className={`text-sm px-3 py-1 rounded-full ${
                          prediction.status === 'won' ? 'bg-[#06d6a0]/20 text-[#06d6a0]' :
                          prediction.status === 'lost' ? 'bg-[#e63946]/20 text-[#e63946]' :
                          'bg-[#fcbf49]/20 text-[#fcbf49]'
                        }`}>
                          {getStatusText(prediction.status)}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-white/40 text-xs mb-0">{prediction.entries}x entries</p>
                      </div>
                    </div>

                    {/* Question */}
                    <div className="bg-white/5 rounded-lg p-3 mb-3 border border-white/10">
                      <p className="text-white/60 text-xs mb-1">Question</p>
                      <p className="text-white text-sm mb-0">{prediction.question}</p>
                    </div>

                    {/* Selected Answer */}
                    <div className={`rounded-lg p-3 mb-3 border ${
                      prediction.status === 'won' ? 'bg-[#06d6a0]/10 border-[#06d6a0]/30' :
                      prediction.status === 'lost' ? 'bg-[#e63946]/10 border-[#e63946]/30' :
                      'bg-white/5 border-white/10'
                    }`}>
                      <p className="text-white/60 text-xs mb-1">Your Selection</p>
                      <div className="flex items-center justify-between">
                        <p className="text-white text-sm mb-0">{prediction.selectedOption}</p>
                        {prediction.status === 'won' && (
                          <CheckCircle2 className="w-5 h-5 text-[#06d6a0]" />
                        )}
                        {prediction.status === 'lost' && (
                          <XCircle className="w-5 h-5 text-[#e63946]" />
                        )}
                      </div>
                    </div>

                    {/* Amount Details */}
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="flex items-center gap-2 mb-1">
                          <DollarSign className="w-3.5 h-3.5 text-white/60" />
                          <p className="text-white/60 text-xs mb-0">Entry Cost</p>
                        </div>
                        <p className="text-white mb-0">{Math.floor(prediction.totalCost)} USDT</p>
                      </div>
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="flex items-center gap-2 mb-1">
                          <Trophy className="w-4 h-4 text-[#06d6a0]" />
                          <p className="text-white/60 text-xs mb-0">Potential Win</p>
                        </div>
                        <p className="text-[#06d6a0] mb-0">{Math.floor(prediction.totalWinning)} USDT</p>
                      </div>
                    </div>

                    {/* Result Message */}
                    {prediction.status === 'won' && (
                      <div className="flex items-center gap-3 bg-[#06d6a0]/20 border border-[#06d6a0]/30 rounded-lg p-3">
                        <div className="w-10 h-10 rounded-full bg-[#06d6a0]/20 border border-[#06d6a0]/30 flex items-center justify-center flex-shrink-0">
                          <PartyPopper className="w-5 h-5 text-[#06d6a0]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[#06d6a0] mb-1">Congratulations!</p>
                          <p className="text-[#06d6a0]/80 text-sm mb-0">
                            You won {Math.floor(prediction.totalWinning)} USDT
                          </p>
                        </div>
                      </div>
                    )}

                    {prediction.status === 'lost' && (
                      <div className="flex items-center gap-3 bg-[#e63946]/20 border border-[#e63946]/30 rounded-lg p-3">
                        <div className="w-10 h-10 rounded-full bg-[#e63946]/20 border border-[#e63946]/30 flex items-center justify-center flex-shrink-0">
                          <Frown className="w-5 h-5 text-[#e63946]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[#e63946]/80 text-sm mb-0">
                            Better luck next time! Keep predicting to improve your win rate.
                          </p>
                        </div>
                      </div>
                    )}

                    {prediction.status === 'pending' && (
                      <div className="flex items-center gap-3 bg-[#fcbf49]/20 border border-[#fcbf49]/30 rounded-lg p-3">
                        <div className="w-10 h-10 rounded-full bg-[#fcbf49]/20 border border-[#fcbf49]/30 flex items-center justify-center flex-shrink-0">
                          <Clock className="w-5 h-5 text-[#fcbf49]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[#fcbf49] text-sm mb-0">
                            Result pending - Wait for the match to conclude
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Bottom Summary */}
        {matchPredictions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 relative overflow-hidden rounded-xl bg-gradient-to-r from-[#e63946]/20 to-[#f77f00]/20 backdrop-blur-xl border border-[#fcbf49]/30 p-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 border border-[#fcbf49]/30 flex items-center justify-center">
                {netProfit >= 0 ? (
                  <TrendingUp className="w-6 h-6 text-[#06d6a0]" />
                ) : (
                  <TrendingDown className="w-6 h-6 text-[#e63946]" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-white/60 text-sm mb-1">Final Result</p>
                <p className={`text-xl mb-0 ${netProfit >= 0 ? 'text-[#06d6a0]' : 'text-[#e63946]'}`}>
                  {netProfit >= 0 ? '+' : '-'}{Math.floor(Math.abs(netProfit))} USDT
                </p>
              </div>
              <div className="text-right">
                <p className="text-white/60 text-sm mb-1">Performance</p>
                <p className="text-white mb-0">{wonPredictions}/{totalPredictions - pendingPredictions} Won</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}