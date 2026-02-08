import { useState } from 'react';
import { ArrowLeft, Trophy, CheckCircle2, Clock, Calendar, Award, Target, Zap, XCircle, Medal, Wallet } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from './AppContext';
import type { Screen } from '../App'; 

interface MyPredictionsResultsScreenProps {
  onNavigate: (screen: Screen, data?: any) => void;
}

// Mock data for user predictions grouped by match
const userPredictions = [
  {
    matchId: 1,
    match: 'India vs Australia',
    matchType: 'T20 International',
    date: '2025-10-10',
    time: '19:30',
    venue: 'Melbourne Cricket Ground',
    status: 'live', // live, upcoming, completed
    predictions: [
      {
        id: 1,
        question: 'Who will win the match?',
        selectedOption: 'India',
        entryFee: 5,
        multiplier: 2,
        totalEntry: 10,
        potentialWin: 18,
        status: 'pending', // pending, won, lost
        gradient: 'from-[#e63946] to-[#c52a36]',
      },
      {
        id: 2,
        question: 'Top run scorer in the match?',
        selectedOption: 'Virat Kohli',
        entryFee: 3,
        multiplier: 5,
        totalEntry: 15,
        potentialWin: 30,
        status: 'pending',
        gradient: 'from-[#f77f00] to-[#fcbf49]',
      },
    ],
  },
  {
    matchId: 2,
    match: 'England vs Pakistan',
    matchType: 'ODI',
    date: '2025-10-09',
    time: '15:00',
    venue: 'Lord\'s Cricket Ground',
    status: 'upcoming',
    predictions: [
      {
        id: 3,
        question: 'Who will win the toss?',
        selectedOption: 'England',
        entryFee: 2,
        multiplier: 10,
        totalEntry: 20,
        potentialWin: 38,
        status: 'pending',
        gradient: 'from-[#06d6a0] to-[#1b9aaa]',
      },
    ],
  },
];

// Mock data for match results
const matchResults = [
  {
    matchId: 3,
    match: 'New Zealand vs South Africa',
    matchType: 'Test Match',
    date: '2025-10-08',
    venue: 'Eden Park, Auckland',
    status: 'completed',
    result: 'New Zealand won by 5 wickets',
    predictions: [
      {
        id: 4,
        question: 'Who will win the match?',
        selectedOption: 'New Zealand',
        correctOption: 'New Zealand',
        entryFee: 10,
        multiplier: 3,
        totalEntry: 30,
        winAmount: 57,
        status: 'won',
        gradient: 'from-[#e63946] to-[#c52a36]',
      },
      {
        id: 5,
        question: 'Top wicket taker?',
        selectedOption: 'Trent Boult',
        correctOption: 'Tim Southee',
        entryFee: 5,
        multiplier: 2,
        totalEntry: 10,
        winAmount: 0,
        status: 'lost',
        gradient: 'from-[#f77f00] to-[#fcbf49]',
      },
    ],
    totalWon: 57,
    totalLost: 10,
    netProfit: 47,
  },
  {
    matchId: 4,
    match: 'Bangladesh vs Sri Lanka',
    matchType: 'T20 International',
    date: '2025-10-07',
    venue: 'Shere Bangla Stadium',
    status: 'completed',
    result: 'Bangladesh won by 25 runs',
    predictions: [
      {
        id: 6,
        question: 'Total runs in first innings?',
        selectedOption: 'Above 180',
        correctOption: 'Above 180',
        entryFee: 8,
        multiplier: 5,
        totalEntry: 40,
        winAmount: 76,
        status: 'won',
        gradient: 'from-[#06d6a0] to-[#1b9aaa]',
      },
    ],
    totalWon: 76,
    totalLost: 0,
    netProfit: 76,
  },
];

export function MyPredictionsResultsScreen({ onNavigate }: MyPredictionsResultsScreenProps) {
  const [activeTab, setActiveTab] = useState<'predictions' | 'results'>('predictions');
  const { userBalance } = useApp();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live':
        return 'text-[#06d6a0]';
      case 'upcoming':
        return 'text-[#fcbf49]';
      case 'completed':
        return 'text-white/60';
      default:
        return 'text-white/40';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'live':
        return 'bg-[#06d6a0]/20 border-[#06d6a0]/30';
      case 'upcoming':
        return 'bg-[#fcbf49]/20 border-[#fcbf49]/30';
      case 'completed':
        return 'bg-white/10 border-white/20';
      default:
        return 'bg-white/5 border-white/10';
    }
  };

  const renderMyPredictions = () => (
    <div className="flex-1 overflow-y-auto pb-24">
      <div className="p-4 space-y-4">
        {userPredictions.map((matchData) => (
          <motion.div
            key={matchData.matchId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 overflow-hidden"
          >
            {/* Match Header */}
            <div className="p-4 border-b border-white/10 bg-white/5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-white mb-1">{matchData.match}</h3>
                  <p className="text-white/60 text-sm">{matchData.matchType}</p>
                </div>
                <div className={`px-3 py-1.5 rounded-lg border ${getStatusBg(matchData.status)}`}>
                  <span className={`text-xs uppercase ${getStatusColor(matchData.status)}`}>
                    {matchData.status}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-white/50">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{matchData.date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{matchData.time}</span>
                </div>
              </div>
              
              <p className="text-white/40 text-xs mt-2">{matchData.venue}</p>
            </div>

            {/* Predictions List */}
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-[#e63946]" />
                <span className="text-white/70 text-sm">Your Predictions ({matchData.predictions.length})</span>
              </div>

              {matchData.predictions.map((prediction) => (
                <div
                  key={prediction.id}
                  className="bg-white/5 rounded-xl p-4 border border-white/10 space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-white/60 text-xs mb-1">Question</p>
                      <p className="text-white text-sm">{prediction.question}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/20">
                    <div>
                      <p className="text-white/40 text-xs mb-1">Your Choice</p>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#06d6a0]" />
                        <span className="text-white text-sm">{prediction.selectedOption}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white/40 text-xs mb-1">Entry</p>
                      <p className="text-[#e63946] text-sm">{prediction.totalEntry} USDT</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-[#06d6a0]/10 to-transparent border border-[#06d6a0]/20">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-[#06d6a0]" />
                      <span className="text-white/80 text-sm">Potential Win</span>
                    </div>
                    <span className="text-[#06d6a0]">{prediction.potentialWin} USDT</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}

        {userPredictions.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <Target className="w-12 h-12 text-white/20" />
            </div>
            <p className="text-white/60 text-center mb-2">No predictions yet</p>
            <p className="text-white/40 text-sm text-center">Start making predictions to see them here</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderResults = () => (
    <div className="flex-1 overflow-y-auto pb-24">
      <div className="p-4 space-y-4">
        {/* Overall Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-[#06d6a0]/20 to-[#06d6a0]/5 rounded-xl p-4 border border-[#06d6a0]/30">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-4 h-4 text-[#06d6a0]" />
              <span className="text-white/60 text-xs">Won</span>
            </div>
            <p className="text-[#06d6a0] text-xl">
              {matchResults.reduce((acc, match) => acc + match.predictions.filter(p => p.status === 'won').length, 0)}
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#e63946]/20 to-[#e63946]/5 rounded-xl p-4 border border-[#e63946]/30">
            <div className="flex items-center gap-2 mb-2">
              <XCircle className="w-4 h-4 text-[#e63946]" />
              <span className="text-white/60 text-xs">Lost</span>
            </div>
            <p className="text-[#e63946] text-xl">
              {matchResults.reduce((acc, match) => acc + match.predictions.filter(p => p.status === 'lost').length, 0)}
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#fcbf49]/20 to-[#fcbf49]/5 rounded-xl p-4 border border-[#fcbf49]/30">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-[#fcbf49]" />
              <span className="text-white/60 text-xs">Profit</span>
            </div>
            <p className="text-[#fcbf49] text-xl">
              {matchResults.reduce((acc, match) => acc + match.netProfit, 0)} USDT
            </p>
          </div>
        </div>

        {/* Match Results */}
        {matchResults.map((matchData) => (
          <motion.div
            key={matchData.matchId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 overflow-hidden"
          >
            {/* Match Header */}
            <div className="p-4 border-b border-white/10 bg-white/5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-white mb-1">{matchData.match}</h3>
                  <p className="text-white/60 text-sm">{matchData.matchType}</p>
                </div>
                <div className={`px-3 py-1.5 rounded-lg border ${
                  matchData.netProfit > 0 
                    ? 'bg-[#06d6a0]/20 border-[#06d6a0]/30' 
                    : 'bg-[#e63946]/20 border-[#e63946]/30'
                }`}>
                  <span className={`text-xs ${matchData.netProfit > 0 ? 'text-[#06d6a0]' : 'text-[#e63946]'}`}>
                    {matchData.netProfit > 0 ? '+' : ''}{matchData.netProfit} USDT
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-white/50 mb-2">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{matchData.date}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/10">
                <Award className="w-4 h-4 text-[#fcbf49]" />
                <p className="text-white/80 text-sm">{matchData.result}</p>
              </div>
            </div>

            {/* Prediction Results */}
            <div className="p-4 space-y-3">
              {matchData.predictions.map((prediction) => (
                <div
                  key={prediction.id}
                  className={`rounded-xl p-4 border ${
                    prediction.status === 'won'
                      ? 'bg-[#06d6a0]/10 border-[#06d6a0]/30'
                      : 'bg-[#e63946]/10 border-[#e63946]/30'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <p className="text-white/60 text-xs mb-1">Question</p>
                      <p className="text-white text-sm">{prediction.question}</p>
                    </div>
                    <div className={`px-3 py-1 rounded-lg ${
                      prediction.status === 'won'
                        ? 'bg-[#06d6a0]/20'
                        : 'bg-[#e63946]/20'
                    }`}>
                      {prediction.status === 'won' ? (
                        <Trophy className="w-4 h-4 text-[#06d6a0]" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#e63946]" />
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <p className="text-white/40 text-xs mb-1">Your Choice</p>
                      <p className="text-white text-sm">{prediction.selectedOption}</p>
                    </div>
                    <div>
                      <p className="text-white/40 text-xs mb-1">Correct Answer</p>
                      <div className="flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#06d6a0]" />
                        <p className="text-white text-sm">{prediction.correctOption}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/20">
                    <div>
                      <p className="text-white/40 text-xs mb-1">Entry Amount</p>
                      <p className="text-white/80 text-sm">{prediction.totalEntry} USDT</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white/40 text-xs mb-1">
                        {prediction.status === 'won' ? 'Won' : 'Lost'}
                      </p>
                      <p className={`${
                        prediction.status === 'won' ? 'text-[#06d6a0]' : 'text-[#e63946]'
                      }`}>
                        {prediction.status === 'won' ? '+' : '-'}{prediction.status === 'won' ? prediction.winAmount : prediction.totalEntry} USDT
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Match Total */}
              <div className={`p-4 rounded-xl border-2 ${
                matchData.netProfit > 0
                  ? 'bg-gradient-to-r from-[#06d6a0]/20 to-[#06d6a0]/5 border-[#06d6a0]/40'
                  : 'bg-gradient-to-r from-[#e63946]/20 to-[#e63946]/5 border-[#e63946]/40'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Medal className="w-5 h-5 text-[#fcbf49]" />
                    <span className="text-white">Match Total</span>
                  </div>
                  <span className={`text-lg ${
                    matchData.netProfit > 0 ? 'text-[#06d6a0]' : 'text-[#e63946]'
                  }`}>
                    {matchData.netProfit > 0 ? '+' : ''}{matchData.netProfit} USDT
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {matchResults.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <Trophy className="w-12 h-12 text-white/20" />
            </div>
            <p className="text-white/60 text-center mb-2">No results yet</p>
            <p className="text-white/40 text-sm text-center">Complete predictions to see results here</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] px-4 py-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white text-lg">My Predictions</h1>
            <p className="text-white/80 text-xs">Track your prediction journey</p>
          </div>
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-white" />
            <p className="text-white mb-0">{Math.floor(userBalance)} USDT</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'predictions' ? renderMyPredictions() : renderResults()}
      </AnimatePresence>

      {/* Bottom Tab Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[#1a1a2e] via-[#1a1a2e] to-transparent border-t border-white/10 px-4 py-3">
        <div className="grid grid-cols-2 gap-3">
          <motion.button
            onClick={() => setActiveTab('predictions')}
            whileTap={{ scale: 0.95 }}
            className={`py-4 rounded-xl transition-all flex flex-col items-center gap-2 ${
              activeTab === 'predictions'
                ? 'bg-gradient-to-r from-[#e63946] to-[#f77f00] shadow-lg shadow-[#e63946]/30'
                : 'bg-white/5 border border-white/10'
            }`}
          >
            <Target className={`w-5 h-5 ${activeTab === 'predictions' ? 'text-white' : 'text-white/40'}`} />
            <span className={`text-sm ${activeTab === 'predictions' ? 'text-white' : 'text-white/60'}`}>
              My Predictions
            </span>
          </motion.button>

          <motion.button
            onClick={() => setActiveTab('results')}
            whileTap={{ scale: 0.95 }}
            className={`py-4 rounded-xl transition-all flex flex-col items-center gap-2 ${
              activeTab === 'results'
                ? 'bg-gradient-to-r from-[#e63946] to-[#f77f00] shadow-lg shadow-[#e63946]/30'
                : 'bg-white/5 border border-white/10'
            }`}
          >
            <Trophy className={`w-5 h-5 ${activeTab === 'results' ? 'text-white' : 'text-white/40'}`} />
            <span className={`text-sm ${activeTab === 'results' ? 'text-white' : 'text-white/60'}`}>
              Results
            </span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}