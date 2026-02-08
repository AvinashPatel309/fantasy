import { useEffect, useState } from 'react';
import { ArrowLeft, TrendingUp, Gift, Award, Wallet, Home, Calendar, Trophy, Target, Plus, ArrowUpCircle, Star } from 'lucide-react';
import { useWalletDetails } from "../src/services/payment.service";
import { toast } from 'sonner';
import type { Screen } from '../App'; 

interface MyAssetsScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function MyAssetsScreen({ onNavigate }: MyAssetsScreenProps) {
  const { data, isLoading, isError } = useWalletDetails();
  const [totalAssets, setTotalAssets] = useState(0);
  const [totalDeposited, setTotalDeposited] = useState(0);
  const [totalWinnings, setTotalWinnings] = useState(0);
  const [totalBonuses, setTotalBonuses] = useState(0);
  const [totalCommission, setTotalCommission] = useState(0);
  const [totalJoinedContest, setTotalJoinedContest] = useState(0);
  const [totalJoinedSeries, setTotalJoinedSeries] = useState(0);
  const [totalJoinedMatches, setTotalJoinedMatches] = useState(0);
  const [totalAmountWon, setTotalAmountWon] = useState(0);
  const [totalWonContest, setTotalWonContest] = useState(0);
  const [winRate, setWinRate] = useState(0);

  useEffect(() => {
    if (data && data.length > 0) {
      const wallet = data[0];
      setTotalAssets(wallet.totalamount);
      setTotalDeposited(wallet.balance);
      setTotalWinnings(wallet.winning);
      setTotalBonuses(wallet.bonus);
      setTotalCommission(wallet.commission);
      setTotalJoinedContest(wallet.totaljoinedcontest);
      setTotalJoinedSeries(wallet.totaljoinedseries);
      setTotalJoinedMatches(wallet.totaljoinedmatches);
      setTotalAmountWon(wallet.totalamountwon);
      setTotalWonContest(wallet.totalwoncontest);

      const rate = wallet.totaljoinedcontest > 0
        ? Math.round((wallet.totalwoncontest / wallet.totaljoinedcontest) * 100)
        : 0;
      setWinRate(rate);
    }
  }, [data]);

  useEffect(() => {
    if (isError) {
      toast.error("Failed to fetch My assets data");
    }
  }, [isError]);

  const performanceInsights = [
    { id: 1, title: 'Win Rate', value: `${winRate}%`, icon: TrendingUp, color: 'from-purple-500/20 to-purple-600/20', iconColor: 'text-purple-400' },
    { id: 2, title: 'Joined Contests', value: totalJoinedContest.toLocaleString(), icon: Trophy, color: 'from-blue-500/20 to-cyan-500/20', iconColor: 'text-blue-400' },
    { id: 3, title: 'Joined Series', value: totalJoinedSeries.toLocaleString(), icon: Calendar, color: 'from-orange-500/20 to-yellow-500/20', iconColor: 'text-orange-400' },
    { id: 4, title: 'Joined Matches', value: totalJoinedMatches.toLocaleString(), icon: Home, color: 'from-green-500/20 to-emerald-500/20', iconColor: 'text-green-400' },
    { id: 5, title: 'Amount Won', value: totalAmountWon.toLocaleString(), icon: Wallet, color: 'from-pink-500/20 to-red-500/20', iconColor: 'text-pink-400' },
    { id: 6, title: 'Contest Won', value: totalWonContest.toLocaleString(), icon: Star, color: 'from-yellow-500/20 to-amber-500/20', iconColor: 'text-yellow-400' },
  ];

  const assets = [
    {
      id: 1,
      type: 'Contest Winnings',
      amount: '1,250 USDT',
      date: '2025-10-05',
      contest: 'T20 Mega Contest',
      status: 'Credited',
      icon: Trophy,
      color: 'from-[#e63946]/20 to-[#f77f00]/20',
      iconColor: 'text-[#e63946]',
      borderColor: 'border-[#e63946]/30'
    },
    {
      id: 2,
      type: 'Referral Bonus',
      amount: '50 USDT',
      date: '2025-10-04',
      contest: 'Friend Referral',
      status: 'Credited',
      icon: Gift,
      color: 'from-green-500/20 to-emerald-500/20',
      iconColor: 'text-green-400',
      borderColor: 'border-green-500/30'
    },
    {
      id: 3,
      type: 'Contest Winnings',
      amount: '800 USDT',
      date: '2025-10-03',
      contest: 'T20 World Cup',
      status: 'Credited',
      icon: Trophy,
      color: 'from-[#e63946]/20 to-[#f77f00]/20',
      iconColor: 'text-[#e63946]',
      borderColor: 'border-[#e63946]/30'
    },
    {
      id: 4,
      type: 'Achievement Reward',
      amount: '100 USDT',
      date: '2025-10-02',
      contest: 'First Win Bonus',
      status: 'Credited',
      icon: Award,
      color: 'from-[#fcbf49]/20 to-[#f77f00]/20',
      iconColor: 'text-[#fcbf49]',
      borderColor: 'border-[#fcbf49]/30'
    },
    {
      id: 5,
      type: 'Contest Winnings',
      amount: '450 USDT',
      date: '2025-10-01',
      contest: 'Practice Contest',
      status: 'Credited',
      icon: Trophy,
      color: 'from-[#e63946]/20 to-[#f77f00]/20',
      iconColor: 'text-[#e63946]',
      borderColor: 'border-[#e63946]/30'
    },
    {
      id: 6,
      type: 'Sign-Up Bonus',
      amount: '200 USDT',
      date: '2025-09-28',
      contest: 'Welcome Bonus',
      status: 'Credited',
      icon: Gift,
      color: 'from-purple-500/20 to-purple-600/20',
      iconColor: 'text-purple-400',
      borderColor: 'border-purple-500/30'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-40 left-0 w-80 h-80 bg-gradient-to-tr from-[#fcbf49]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-[#e63946]/15 to-purple-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-emerald-500/10 to-green-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('home')}
              className="w-11 h-11 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 rounded-2xl flex items-center justify-center border border-[#fcbf49]/30 backdrop-blur-xl">
                <Award className="w-5 h-5 text-[#fcbf49]" />
              </div>
              <div>
                <h1 className="text-white mb-0 text-lg">My Assets</h1>

              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('home')}
            className="px-3 py-2 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white rounded-2xl hover:shadow-lg hover:shadow-[#e63946]/30 transition-all hover:scale-105 active:scale-95 text-sm"
          >
            <Home className="w-3.5 h-3.5 inline mr-1.5" />
            Home
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-6 pb-24">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Total Assets */}
          <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 overflow-hidden group hover:border-white/20 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-xl flex items-center justify-center border border-[#e63946]/30">
                  <Wallet className="w-6 h-6 text-[#e63946]" />
                </div>
                <div className="px-3 py-1 bg-green-500/20 rounded-full border border-green-500/30">
                  <span className="text-xs text-green-400">+12.5%</span>
                </div>
              </div>
              <p className="text-sm text-gray-400 mb-2">Total Assets</p>
              <p className="text-3xl text-white mb-0">{totalAssets.toLocaleString()} USDT</p>
            </div>
          </div>

          {/* Total Deposited */}
          <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 overflow-hidden group hover:border-white/20 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center border border-blue-500/30">
                  <Plus className="w-6 h-6 text-blue-400" />
                </div>
                <div className="px-3 py-1 bg-blue-500/20 rounded-full border border-blue-500/30">
                  <Plus className="w-3 h-3 text-blue-400 inline" />
                </div>
              </div>
              <p className="text-sm text-gray-400 mb-2">Total Deposited</p>
              <p className="text-2xl text-white mb-3">{totalDeposited.toLocaleString()} USDT</p>
              <button
                onClick={() => onNavigate('deposit')}
                className="px-8 py-2.5 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white rounded-2xl hover:shadow-lg hover:shadow-[#e63946]/30 transition-all hover:scale-105 active:scale-95"
              >
                <ArrowUpCircle className="w-4 h-4 inline mr-2" />
                Deposit
              </button>
            </div>
          </div>

          {/* Total Winnings */}
          <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 overflow-hidden group hover:border-white/20 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-[#fcbf49]/10 to-[#f77f00]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 rounded-xl flex items-center justify-center border border-[#fcbf49]/30">
                  <Trophy className="w-6 h-6 text-[#fcbf49]" />
                </div>
                <div className="px-2.5 py-1 bg-green-500/20 rounded-full border border-green-500/30">
                  <span className="text-xs text-green-400">+3% Bonus</span>
                </div>
              </div>
              <p className="text-sm text-gray-400 mb-2">Total Winnings</p>
              <p className="text-2xl text-white mb-3">{totalWinnings.toLocaleString()} USDT</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onNavigate('convert')}
                  className="py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg hover:shadow-green-500/30 transition-all flex items-center justify-center gap-1.5 text-sm"
                >
                  <TrendingUp className="w-4 h-4" />
                  Convert
                </button>
                <button
                  onClick={() => onNavigate('withdrawal')}
                  className="py-2 bg-gradient-to-r from-[#fcbf49] to-[#f77f00] text-white rounded-lg hover:shadow-lg hover:shadow-[#fcbf49]/30 transition-all flex items-center justify-center gap-1.5 text-sm"
                >
                  <ArrowUpCircle className="w-4 h-4" />
                  Withdraw
                </button>
              </div>
            </div>
          </div>

          {/* Total Bonuses */}
          <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 overflow-hidden group hover:border-white/20 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center border border-green-500/30">
                  <Gift className="w-6 h-6 text-green-400" />
                </div>
                <div className="px-3 py-1 bg-green-500/20 rounded-full border border-green-500/30">
                  <Gift className="w-3 h-3 text-green-400 inline" />
                </div>
              </div>
              <p className="text-sm text-gray-400 mb-2">Total Bonuses</p>
              <p className="text-3xl text-white mb-0">{totalBonuses.toLocaleString()} USDT</p>
            </div>
          </div>
        </div>

        {/* Balance Usage Information */}
        <div className="bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border border-orange-500/30 rounded-2xl p-5 mb-6 backdrop-blur-xl">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center border border-orange-500/30 flex-shrink-0">
              <Target className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <h3 className="text-white mb-1">Balance Usage Rules</h3>
              <p className="text-sm text-gray-400 mb-0">Understand how you can use your different balance types</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Deposit Balance */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                <p className="text-sm text-white mb-0">Deposit Balance</p>
              </div>
              <p className="text-xs text-gray-400 mb-0 leading-relaxed">
                Can only be used to join contests. <span className="text-orange-400">Cannot be withdrawn.</span>
              </p>
            </div>

            {/* Winnings Balance */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                <p className="text-sm text-white mb-0">Winnings Balance</p>
              </div>
              <p className="text-xs text-gray-400 mb-0 leading-relaxed">
                <span className="text-green-400">Can be withdrawn</span> anytime (min. 5 USDT) or used to join contests.
              </p>
            </div>

            {/* Bonus Balance */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                <p className="text-sm text-white mb-0">Bonus Balance</p>
              </div>
              <p className="text-xs text-gray-400 mb-0 leading-relaxed">
                Can be used in bonus-allowed contests only. <span className="text-orange-400">Cannot be withdrawn.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Performance Insights */}
        <div className="mt-6 mb-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
            <h3 className="text-white mb-0">Performance Insights</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {performanceInsights.map((insight) => {
              const Icon = insight.icon;
              return (
                <div key={insight.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 bg-gradient-to-br ${insight.color} rounded-lg flex items-center justify-center border border-white/20`}>
                      <Icon className={`${insight.iconColor} w-5 h-5`} />
                    </div>
                    <p className="text-sm text-gray-400 mb-0">{insight.title}</p>
                  </div>
                  <p className="text-2xl text-white mb-0">{insight.value}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Assets List */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
                <h2 className="text-white mb-0 text-lg">Transaction History</h2>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-400">Last 30 days</span>
              </div>
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {assets.map((asset) => {
              const Icon = asset.icon;
              return (
                <div
                  key={asset.id}
                  className="p-6 hover:bg-white/5 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${asset.color} rounded-xl flex items-center justify-center border ${asset.borderColor} group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-7 h-7 ${asset.iconColor}`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-white mb-0">{asset.type}</p>
                        <div className="px-2 py-0.5 bg-green-500/20 rounded-full border border-green-500/30">
                          <span className="text-xs text-green-400">{asset.status}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-400 mb-0">{asset.contest}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar className="w-3 h-3 text-gray-500" />
                        <p className="text-xs text-gray-500 mb-0">{asset.date}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-xl text-white mb-0">+{asset.amount}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}