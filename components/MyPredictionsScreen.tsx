import { useState, useEffect } from 'react';
import { ArrowLeft, Target, Trophy, Clock, CheckCircle2, XCircle, Calendar, DollarSign, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Screen } from '../App'; 

interface MyPredictionsScreenProps {
  onNavigate: (screen: Screen, data?: any) => void;
  data?: any;
}

export function MyPredictionsScreen({ onNavigate, data }: MyPredictionsScreenProps) {
  // const { userBalance, setUserBalance } = useApp();
  const [predictions, setPredictions] = useState<any[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'won' | 'lost'>('all');

  useEffect(() => {
    // Load predictions from localStorage
    const storedPredictions = localStorage.getItem('userPredictions');
    if (storedPredictions) {
      setPredictions(JSON.parse(storedPredictions));
    }
  }, []);

  const filteredPredictions = predictions.filter(p => {
    if (data?.match?.id) {
      // Filter by match if coming from a specific match
      if (p.matchId !== data.match.id) return false;
    }
    
    if (filter === 'all') return true;
    return p.status === filter;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'won':
        return <CheckCircle2 className="w-5 h-5 text-[#009C1A]" />;
      case 'lost':
        return <XCircle className="w-5 h-5 text-[#e63946]" />;
      default:
        return <Clock className="w-5 h-5 text-[#fcbf49]" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'won':
        return 'from-[#009C1A]/20 to-[#009C1A]/5 border-[#009C1A]/30';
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

  const totalInvested = filteredPredictions.reduce((sum, p) => sum + (p.totalCost || 0), 0);
  const totalWinnings = filteredPredictions.filter(p => p.status === 'won').reduce((sum, p) => sum + (p.totalWinning || 0), 0);
  const pendingAmount = filteredPredictions.filter(p => p.status === 'pending').reduce((sum, p) => sum + (p.totalCost || 0), 0);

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
                <Target className="w-5 h-5 text-[#e63946]" />
                My Predictions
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
        {/* Stats Overview */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#e63946]/20 to-[#e63946]/5 backdrop-blur-xl border border-[#e63946]/30 p-4"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#e63946]/20 to-transparent rounded-bl-full"></div>
            <DollarSign className="w-5 h-5 text-[#e63946] mb-2" />
            <p className="text-white/60 text-xs mb-1">Invested</p>
            <p className="text-white mb-0">{Math.floor(totalInvested)} USDT</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#009C1A]/20 to-[#009C1A]/5 backdrop-blur-xl border border-[#009C1A]/30 p-4"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#009C1A]/20 to-transparent rounded-bl-full"></div>
            <Trophy className="w-5 h-5 text-[#009C1A] mb-2" />
            <p className="text-white/60 text-xs mb-1">Winnings</p>
            <p className="text-[#009C1A] mb-0">{Math.floor(totalWinnings)} USDT</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#fcbf49]/20 to-[#fcbf49]/5 backdrop-blur-xl border border-[#fcbf49]/30 p-4"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#fcbf49]/20 to-transparent rounded-bl-full"></div>
            <Clock className="w-5 h-5 text-[#fcbf49] mb-2" />
            <p className="text-white/60 text-xs mb-1">Pending</p>
            <p className="text-white mb-0">{Math.floor(pendingAmount)} USDT</p>
          </motion.div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide pb-2">
          {(['all', 'pending', 'won', 'lost'] as const).map((tab) => (
            <motion.button
              key={tab}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                filter === tab
                  ? 'bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white shadow-lg'
                  : 'bg-white/10 text-white/60 hover:bg-white/15 border border-white/10'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              <span className="ml-2 text-xs opacity-75">
                ({predictions.filter(p => tab === 'all' ? true : p.status === tab).length})
              </span>
            </motion.button>
          ))}
        </div>

        {/* Predictions List */}
        <div className="space-y-4">
          {filteredPredictions.length === 0 ? (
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
                {filter !== 'all' ? `No ${filter} predictions yet` : 'Start making predictions to see them here'}
              </p>
            </motion.div>
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredPredictions.map((prediction, index) => (
                <motion.div
                  key={prediction.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${getStatusColor(prediction.status)} backdrop-blur-xl border p-4`}
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full"></div>
                  
                  <div className="relative">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {getStatusIcon(prediction.status)}
                          <span className={`text-sm px-2 py-0.5 rounded ${
                            prediction.status === 'won' ? 'bg-[#009C1A]/20 text-[#009C1A]' :
                            prediction.status === 'lost' ? 'bg-[#e63946]/20 text-[#e63946]' :
                            'bg-[#fcbf49]/20 text-[#fcbf49]'
                          }`}>
                            {getStatusText(prediction.status)}
                          </span>
                        </div>
                        <p className="text-white text-sm mb-1">{prediction.question}</p>
                        <p className="text-white/60 text-xs mb-0">
                          {typeof prediction.team1 === 'string' ? prediction.team1 : prediction.team1?.name || prediction.team1?.fullName || ''} vs {typeof prediction.team2 === 'string' ? prediction.team2 : prediction.team2?.name || prediction.team2?.fullName || ''}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-white/60 text-xs mb-1">{prediction.entries}x</p>
                      </div>
                    </div>

                    {/* Your Selection */}
                    <div className="bg-white/5 rounded-lg p-3 mb-3 border border-white/10">
                      <p className="text-white/60 text-xs mb-1">Your Selection</p>
                      <p className="text-white text-sm mb-0">{prediction.selectedOption}</p>
                    </div>

                    {/* Amount Details */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="flex items-center gap-2 mb-1">
                          <DollarSign className="w-3.5 h-3.5 text-white/60" />
                          <p className="text-white/60 text-xs mb-0">Entry Cost</p>
                        </div>
                        <p className="text-white mb-0">{Math.floor(prediction.totalCost || 0)} USDT</p>
                      </div>
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="flex items-center gap-2 mb-1">
                          <Trophy className="w-3.5 h-3.5 text-[#009C1A]" />
                          <p className="text-white/60 text-xs mb-0">Win Amount</p>
                        </div>
                        <p className="text-[#009C1A] mb-0">{Math.floor(prediction.totalWinning || 0)} USDT</p>
                      </div>
                    </div>

                    {/* Timestamp */}
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/10">
                      <Calendar className="w-3.5 h-3.5 text-white/40" />
                      <p className="text-white/40 text-xs mb-0">
                        {new Date(prediction.timestamp).toLocaleString()}
                      </p>
                    </div>

                    {/* Result Message for Won/Lost */}
                    {prediction.status === 'won' && (
                      <div className="mt-3 flex items-center gap-2 bg-[#009C1A]/20 border border-[#009C1A]/30 rounded-lg p-3">
                        <Award className="w-5 h-5 text-[#009C1A]" />
                        <div className="flex-1">
                          <p className="text-[#009C1A] text-sm mb-0">
                            Congratulations! You won {Math.floor(prediction.totalWinning)} USDT
                          </p>
                        </div>
                      </div>
                    )}

                    {prediction.status === 'lost' && (
                      <div className="mt-3 flex items-center gap-2 bg-[#e63946]/20 border border-[#e63946]/30 rounded-lg p-3">
                        <XCircle className="w-5 h-5 text-[#e63946]" />
                        <div className="flex-1">
                          <p className="text-[#e63946]/80 text-sm mb-0">
                            Better luck next time!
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

        {/* Summary Card at Bottom */}
        {filteredPredictions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6 relative overflow-hidden rounded-xl bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm mb-1">Total Predictions</p>
                <p className="text-white text-xl mb-0">{filteredPredictions.length}</p>
              </div>
              <div className="text-right">
                <p className="text-white/60 text-sm mb-1">Win Rate</p>
                <p className="text-[#009C1A] text-xl mb-0">
                  {filteredPredictions.length > 0
                    ? ((filteredPredictions.filter(p => p.status === 'won').length / filteredPredictions.filter(p => p.status !== 'pending').length) * 100 || 0).toFixed(1)
                    : 0}%
                </p>
              </div>
              <div className="text-right">
                <p className="text-white/60 text-sm mb-1">Net Profit</p>
                <p className={`text-xl mb-0 ${
                  (totalWinnings - totalInvested) >= 0 ? 'text-[#009C1A]' : 'text-[#e63946]'
                }`}>
                  {Math.floor(Math.abs(totalWinnings - totalInvested))} USDT
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}