import { useState } from 'react';
import { ArrowLeft, Trophy, Star, TrendingUp, Award, Zap, Target, Shield, AlertCircle } from 'lucide-react';
import type { Screen } from '../App'; 

interface FantasyPointSystemScreenProps {
  onNavigate: (screen: Screen) => void;
}

type Format = 'T20' | 'ODI' | 'Test' | 'T10' | 'Hundred';

export function FantasyPointSystemScreen({ onNavigate }: FantasyPointSystemScreenProps) {
  const [selectedFormat, setSelectedFormat] = useState<Format>('T20');

  const formatData: Record<Format, {
    batting: Array<{ action: string; points: string; description: string }>;
    bowling: Array<{ action: string; points: string; description: string }>;
    fielding: Array<{ action: string; points: string; description: string }>;
    strikeRate: Array<{ description: string; points: string }>;
    economy: Array<{ description: string; points: string }>;
  }> = {
    T20: {
      batting: [
        { action: 'Run', points: '+1', description: 'Every run scored' },
        { action: 'Boundary (4)', points: '+1', description: 'Additional bonus for hitting a four' },
        { action: 'Six', points: '+2', description: 'Additional bonus for hitting a six' },
        { action: 'Half Century (50 runs)', points: '+8', description: 'Bonus for scoring 50 runs' },
        { action: 'Century (100 runs)', points: '+16', description: 'Bonus for scoring 100 runs' },
        { action: 'Dismissal for Duck', points: '-2', description: 'Penalty for getting out on 0' },
      ],
      bowling: [
        { action: 'Wicket', points: '+25', description: 'Every wicket taken (excluding run out)' },
        { action: 'Bonus (LBW/Bowled)', points: '+8', description: 'Additional bonus for LBW or Bowled' },
        { action: '3 Wicket Haul', points: '+4', description: 'Bonus for taking 3 wickets' },
        { action: '4 Wicket Haul', points: '+8', description: 'Bonus for taking 4 wickets' },
        { action: '5 Wicket Haul', points: '+16', description: 'Bonus for taking 5 or more wickets' },
        { action: 'Maiden Over', points: '+12', description: 'Bonus for bowling a maiden over' },
      ],
      fielding: [
        { action: 'Catch', points: '+8', description: 'Every catch taken' },
        { action: 'Stumping', points: '+12', description: 'Bonus for stumping' },
        { action: 'Run Out (Direct Hit)', points: '+12', description: 'Direct hit run out' },
        { action: 'Run Out (Thrower)', points: '+6', description: 'Throw leading to run out' },
        { action: 'Run Out (Catcher)', points: '+6', description: 'Catching throw for run out' },
        { action: '3 Catches', points: '+4', description: 'Bonus for 3 catches in a match' },
      ],
      strikeRate: [
        { description: 'Above 170 runs per 100 balls (Min. 10 balls)', points: '+6' },
        { description: 'Between 150-169.99 runs per 100 balls (Min. 10 balls)', points: '+4' },
        { description: 'Between 130-149.99 runs per 100 balls (Min. 10 balls)', points: '+2' },
        { description: 'Below 60 runs per 100 balls (Min. 10 balls)', points: '-2' },
        { description: 'Below 50 runs per 100 balls (Min. 10 balls)', points: '-4' },
        { description: 'Below 40 runs per 100 balls (Min. 10 balls)', points: '-6' },
      ],
      economy: [
        { description: 'Below 5 runs per over (Min. 2 overs)', points: '+6' },
        { description: 'Between 5-5.99 runs per over (Min. 2 overs)', points: '+4' },
        { description: 'Between 6-7 runs per over (Min. 2 overs)', points: '+2' },
        { description: 'Above 10 runs per over (Min. 2 overs)', points: '-2' },
        { description: 'Above 11 runs per over (Min. 2 overs)', points: '-4' },
        { description: 'Above 12 runs per over (Min. 2 overs)', points: '-6' },
      ],
    },
    ODI: {
      batting: [
        { action: 'Run', points: '+1', description: 'Every run scored' },
        { action: 'Boundary (4)', points: '+1', description: 'Additional bonus for hitting a four' },
        { action: 'Six', points: '+2', description: 'Additional bonus for hitting a six' },
        { action: 'Half Century (50 runs)', points: '+4', description: 'Bonus for scoring 50 runs' },
        { action: 'Century (100 runs)', points: '+8', description: 'Bonus for scoring 100 runs' },
        { action: '150 Runs', points: '+16', description: 'Bonus for scoring 150 runs' },
        { action: 'Dismissal for Duck', points: '-3', description: 'Penalty for getting out on 0' },
      ],
      bowling: [
        { action: 'Wicket', points: '+25', description: 'Every wicket taken (excluding run out)' },
        { action: 'Bonus (LBW/Bowled)', points: '+8', description: 'Additional bonus for LBW or Bowled' },
        { action: '3 Wicket Haul', points: '+4', description: 'Bonus for taking 3 wickets' },
        { action: '4 Wicket Haul', points: '+8', description: 'Bonus for taking 4 wickets' },
        { action: '5 Wicket Haul', points: '+16', description: 'Bonus for taking 5 or more wickets' },
        { action: 'Maiden Over', points: '+4', description: 'Bonus for bowling a maiden over' },
      ],
      fielding: [
        { action: 'Catch', points: '+8', description: 'Every catch taken' },
        { action: 'Stumping', points: '+12', description: 'Bonus for stumping' },
        { action: 'Run Out (Direct Hit)', points: '+12', description: 'Direct hit run out' },
        { action: 'Run Out (Thrower)', points: '+6', description: 'Throw leading to run out' },
        { action: 'Run Out (Catcher)', points: '+6', description: 'Catching throw for run out' },
        { action: '3 Catches', points: '+4', description: 'Bonus for 3 catches in a match' },
      ],
      strikeRate: [
        { description: 'Above 140 runs per 100 balls (Min. 20 balls)', points: '+6' },
        { description: 'Between 120-139.99 runs per 100 balls (Min. 20 balls)', points: '+4' },
        { description: 'Between 100-119.99 runs per 100 balls (Min. 20 balls)', points: '+2' },
        { description: 'Below 50 runs per 100 balls (Min. 20 balls)', points: '-2' },
        { description: 'Below 40 runs per 100 balls (Min. 20 balls)', points: '-4' },
        { description: 'Below 30 runs per 100 balls (Min. 20 balls)', points: '-6' },
      ],
      economy: [
        { description: 'Below 2.5 runs per over (Min. 5 overs)', points: '+6' },
        { description: 'Between 2.5-3.49 runs per over (Min. 5 overs)', points: '+4' },
        { description: 'Between 3.5-4.5 runs per over (Min. 5 overs)', points: '+2' },
        { description: 'Above 7 runs per over (Min. 5 overs)', points: '-2' },
        { description: 'Above 8 runs per over (Min. 5 overs)', points: '-4' },
        { description: 'Above 9 runs per over (Min. 5 overs)', points: '-6' },
      ],
    },
    Test: {
      batting: [
        { action: 'Run', points: '+1', description: 'Every run scored' },
        { action: 'Boundary (4)', points: '+1', description: 'Additional bonus for hitting a four' },
        { action: 'Six', points: '+2', description: 'Additional bonus for hitting a six' },
        { action: 'Half Century (50 runs)', points: '+4', description: 'Bonus for scoring 50 runs' },
        { action: 'Century (100 runs)', points: '+8', description: 'Bonus for scoring 100 runs' },
        { action: 'Double Century (200 runs)', points: '+16', description: 'Bonus for scoring 200 runs' },
        { action: 'Dismissal for Duck', points: '-4', description: 'Penalty for getting out on 0' },
      ],
      bowling: [
        { action: 'Wicket', points: '+16', description: 'Every wicket taken (excluding run out)' },
        { action: 'Bonus (LBW/Bowled)', points: '+8', description: 'Additional bonus for LBW or Bowled' },
        { action: '4 Wicket Haul', points: '+8', description: 'Bonus for taking 4 wickets in an innings' },
        { action: '5 Wicket Haul', points: '+16', description: 'Bonus for taking 5 wickets in an innings' },
        { action: '10 Wicket Haul', points: '+32', description: 'Bonus for taking 10 wickets in a match' },
        { action: 'Maiden Over', points: '+4', description: 'Bonus for bowling a maiden over' },
      ],
      fielding: [
        { action: 'Catch', points: '+8', description: 'Every catch taken' },
        { action: 'Stumping', points: '+12', description: 'Bonus for stumping' },
        { action: 'Run Out (Direct Hit)', points: '+12', description: 'Direct hit run out' },
        { action: 'Run Out (Thrower)', points: '+6', description: 'Throw leading to run out' },
        { action: 'Run Out (Catcher)', points: '+6', description: 'Catching throw for run out' },
        { action: '3 Catches', points: '+4', description: 'Bonus for 3 catches in an innings' },
      ],
      strikeRate: [
        { description: 'Above 100 runs per 100 balls (Min. 50 balls)', points: '+6' },
        { description: 'Between 80-99.99 runs per 100 balls (Min. 50 balls)', points: '+4' },
        { description: 'Between 60-79.99 runs per 100 balls (Min. 50 balls)', points: '+2' },
        { description: 'Below 30 runs per 100 balls (Min. 50 balls)', points: '-2' },
        { description: 'Below 25 runs per 100 balls (Min. 50 balls)', points: '-4' },
        { description: 'Below 20 runs per 100 balls (Min. 50 balls)', points: '-6' },
      ],
      economy: [
        { description: 'Below 2 runs per over (Min. 10 overs)', points: '+6' },
        { description: 'Between 2-2.49 runs per over (Min. 10 overs)', points: '+4' },
        { description: 'Between 2.5-3 runs per over (Min. 10 overs)', points: '+2' },
        { description: 'Above 5 runs per over (Min. 10 overs)', points: '-2' },
        { description: 'Above 6 runs per over (Min. 10 overs)', points: '-4' },
        { description: 'Above 7 runs per over (Min. 10 overs)', points: '-6' },
      ],
    },
    T10: {
      batting: [
        { action: 'Run', points: '+1', description: 'Every run scored' },
        { action: 'Boundary (4)', points: '+1', description: 'Additional bonus for hitting a four' },
        { action: 'Six', points: '+2', description: 'Additional bonus for hitting a six' },
        { action: 'Half Century (50 runs)', points: '+16', description: 'Bonus for scoring 50 runs' },
        { action: 'Century (100 runs)', points: '+32', description: 'Bonus for scoring 100 runs' },
        { action: 'Dismissal for Duck', points: '-2', description: 'Penalty for getting out on 0' },
      ],
      bowling: [
        { action: 'Wicket', points: '+30', description: 'Every wicket taken (excluding run out)' },
        { action: 'Bonus (LBW/Bowled)', points: '+10', description: 'Additional bonus for LBW or Bowled' },
        { action: '2 Wicket Haul', points: '+8', description: 'Bonus for taking 2 wickets' },
        { action: '3 Wicket Haul', points: '+16', description: 'Bonus for taking 3 wickets' },
        { action: '4 Wicket Haul', points: '+24', description: 'Bonus for taking 4 or more wickets' },
        { action: 'Maiden Over', points: '+16', description: 'Bonus for bowling a maiden over' },
      ],
      fielding: [
        { action: 'Catch', points: '+8', description: 'Every catch taken' },
        { action: 'Stumping', points: '+12', description: 'Bonus for stumping' },
        { action: 'Run Out (Direct Hit)', points: '+12', description: 'Direct hit run out' },
        { action: 'Run Out (Thrower)', points: '+6', description: 'Throw leading to run out' },
        { action: 'Run Out (Catcher)', points: '+6', description: 'Catching throw for run out' },
        { action: '2 Catches', points: '+4', description: 'Bonus for 2 catches in a match' },
      ],
      strikeRate: [
        { description: 'Above 200 runs per 100 balls (Min. 8 balls)', points: '+8' },
        { description: 'Between 180-199.99 runs per 100 balls (Min. 8 balls)', points: '+6' },
        { description: 'Between 160-179.99 runs per 100 balls (Min. 8 balls)', points: '+4' },
        { description: 'Below 80 runs per 100 balls (Min. 8 balls)', points: '-2' },
        { description: 'Below 70 runs per 100 balls (Min. 8 balls)', points: '-4' },
        { description: 'Below 60 runs per 100 balls (Min. 8 balls)', points: '-6' },
      ],
      economy: [
        { description: 'Below 6 runs per over (Min. 1 over)', points: '+8' },
        { description: 'Between 6-7.99 runs per over (Min. 1 over)', points: '+6' },
        { description: 'Between 8-9.99 runs per over (Min. 1 over)', points: '+4' },
        { description: 'Above 15 runs per over (Min. 1 over)', points: '-4' },
        { description: 'Above 18 runs per over (Min. 1 over)', points: '-6' },
        { description: 'Above 20 runs per over (Min. 1 over)', points: '-8' },
      ],
    },
    Hundred: {
      batting: [
        { action: 'Run', points: '+1', description: 'Every run scored' },
        { action: 'Boundary (4)', points: '+1', description: 'Additional bonus for hitting a four' },
        { action: 'Six', points: '+2', description: 'Additional bonus for hitting a six' },
        { action: 'Half Century (50 runs)', points: '+10', description: 'Bonus for scoring 50 runs' },
        { action: 'Century (100 runs)', points: '+20', description: 'Bonus for scoring 100 runs' },
        { action: 'Dismissal for Duck', points: '-2', description: 'Penalty for getting out on 0' },
      ],
      bowling: [
        { action: 'Wicket', points: '+28', description: 'Every wicket taken (excluding run out)' },
        { action: 'Bonus (LBW/Bowled)', points: '+8', description: 'Additional bonus for LBW or Bowled' },
        { action: '3 Wicket Haul', points: '+6', description: 'Bonus for taking 3 wickets' },
        { action: '4 Wicket Haul', points: '+12', description: 'Bonus for taking 4 wickets' },
        { action: '5 Wicket Haul', points: '+20', description: 'Bonus for taking 5 or more wickets' },
        { action: 'Maiden (5 ball set)', points: '+14', description: 'Bonus for bowling a maiden set' },
      ],
      fielding: [
        { action: 'Catch', points: '+8', description: 'Every catch taken' },
        { action: 'Stumping', points: '+12', description: 'Bonus for stumping' },
        { action: 'Run Out (Direct Hit)', points: '+12', description: 'Direct hit run out' },
        { action: 'Run Out (Thrower)', points: '+6', description: 'Throw leading to run out' },
        { action: 'Run Out (Catcher)', points: '+6', description: 'Catching throw for run out' },
        { action: '3 Catches', points: '+4', description: 'Bonus for 3 catches in a match' },
      ],
      strikeRate: [
        { description: 'Above 180 runs per 100 balls (Min. 10 balls)', points: '+7' },
        { description: 'Between 160-179.99 runs per 100 balls (Min. 10 balls)', points: '+5' },
        { description: 'Between 140-159.99 runs per 100 balls (Min. 10 balls)', points: '+3' },
        { description: 'Below 70 runs per 100 balls (Min. 10 balls)', points: '-2' },
        { description: 'Below 60 runs per 100 balls (Min. 10 balls)', points: '-4' },
        { description: 'Below 50 runs per 100 balls (Min. 10 balls)', points: '-6' },
      ],
      economy: [
        { description: 'Below 6 runs per 5 balls (Min. 10 balls)', points: '+7' },
        { description: 'Between 6-7.49 runs per 5 balls (Min. 10 balls)', points: '+5' },
        { description: 'Between 7.5-9 runs per 5 balls (Min. 10 balls)', points: '+3' },
        { description: 'Above 12 runs per 5 balls (Min. 10 balls)', points: '-3' },
        { description: 'Above 13 runs per 5 balls (Min. 10 balls)', points: '-5' },
        { description: 'Above 15 runs per 5 balls (Min. 10 balls)', points: '-7' },
      ],
    },
  };

  const currentData = formatData[selectedFormat];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#e63946]/10 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#f77f00]/10 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-[#fcbf49]/10 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-purple-500/15 to-[#e63946]/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>
        
        <div className="relative flex items-center gap-4">
          <button
            onClick={() => onNavigate('home')}
            className="w-11 h-11 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 rounded-2xl flex items-center justify-center border border-[#fcbf49]/30 backdrop-blur-xl">
              <Trophy className="w-5 h-5 text-[#fcbf49]" />
            </div>
            <div>
              <h1 className="text-white mb-0 text-lg">Fantasy Point System</h1>
              <p className="text-white/60 mb-0 text-xs">Understand how points are calculated</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-6 pb-24">
        {/* Format Selector */}
        <div className="mb-6">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
            {(['T20', 'ODI', 'Test', 'T10', 'Hundred'] as Format[]).map((format) => (
              <button
                key={format}
                onClick={() => setSelectedFormat(format)}
                className={`px-6 py-3 rounded-xl transition-all flex-shrink-0 ${
                  selectedFormat === format
                    ? 'bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white shadow-lg shadow-[#e63946]/30'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
                }`}
              >
                <span className="font-medium">{format === 'Hundred' ? 'The Hundred' : format}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Format Description */}
        <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-xl rounded-2xl border border-blue-500/20 p-4 mb-6">
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-blue-400 flex-shrink-0" />
            <p className="text-sm text-gray-300 mb-0">
              {selectedFormat === 'T20' && 'Fast-paced 20 overs format - High strike rate and economy bonuses'}
              {selectedFormat === 'ODI' && '50 overs format - Balanced scoring with steady performance rewards'}
              {selectedFormat === 'Test' && '5 day format - Endurance rewarded with milestone bonuses'}
              {selectedFormat === 'T10' && 'Super fast 10 overs format - Maximum aggression rewarded'}
              {selectedFormat === 'Hundred' && '100 balls format - Unique scoring system with 5-ball sets'}
            </p>
          </div>
        </div>

        {/* Captain & Vice-Captain Info */}
        <div className="bg-gradient-to-br from-[#fcbf49]/10 to-[#f77f00]/10 backdrop-blur-xl rounded-2xl border border-[#fcbf49]/30 p-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 rounded-2xl flex items-center justify-center border border-[#fcbf49]/30 flex-shrink-0">
              <Star className="w-8 h-8 text-[#fcbf49]" />
            </div>
            <div className="flex-1">
              <h2 className="text-white mb-3 text-lg">Captain & Vice-Captain</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3 bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#fcbf49]/30 to-[#f77f00]/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white">C</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white mb-1">Captain</h4>
                    <p className="text-sm text-gray-300 mb-0">Your captain earns <span className="text-[#fcbf49]">2x points</span>. Choose wisely!</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500/30 to-blue-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white">VC</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white mb-1">Vice-Captain</h4>
                    <p className="text-sm text-gray-300 mb-0">Your vice-captain earns <span className="text-purple-400">1.5x points</span>. A smart backup choice!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Batting Points */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-xl flex items-center justify-center border border-blue-500/30">
              <Target className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h2 className="text-white mb-0 text-lg">Batting Points</h2>
              <p className="text-sm text-gray-400 mb-0 text-xs">Points earned through batting performance</p>
            </div>
          </div>

          <div className="space-y-2">
            {currentData.batting.map((point, index) => (
              <div key={index} className="flex items-center justify-between bg-white/5 rounded-xl p-4 border border-white/10 hover:border-blue-500/30 transition-all">
                <div className="flex-1">
                  <h4 className="text-white mb-1">{point.action}</h4>
                  <p className="text-sm text-gray-400 mb-0">{point.description}</p>
                </div>
                <div className={`px-4 py-2 rounded-lg ${point.points.startsWith('+') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'} flex items-center gap-1`}>
                  <span>{point.points}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bowling Points */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#e63946]/20 to-[#c52a36]/20 rounded-xl flex items-center justify-center border border-[#e63946]/30">
              <Zap className="w-6 h-6 text-[#e63946]" />
            </div>
            <div>
              <h2 className="text-white mb-0 text-lg">Bowling Points</h2>
              <p className="text-sm text-gray-400 mb-0 text-xs">Points earned through bowling performance</p>
            </div>
          </div>

          <div className="space-y-2">
            {currentData.bowling.map((point, index) => (
              <div key={index} className="flex items-center justify-between bg-white/5 rounded-xl p-4 border border-white/10 hover:border-[#e63946]/30 transition-all">
                <div className="flex-1">
                  <h4 className="text-white mb-1">{point.action}</h4>
                  <p className="text-sm text-gray-400 mb-0">{point.description}</p>
                </div>
                <div className="px-4 py-2 rounded-lg bg-green-500/20 text-green-400 flex items-center gap-1">
                  <span>{point.points}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fielding Points */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center border border-green-500/30">
              <Shield className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h2 className="text-white mb-0 text-lg">Fielding Points</h2>
              <p className="text-xs text-gray-400 mb-0">Points earned through fielding performance</p>
            </div>
          </div>

          <div className="space-y-2">
            {currentData.fielding.map((point, index) => (
              <div key={index} className="flex items-center justify-between bg-white/5 rounded-xl p-4 border border-white/10 hover:border-green-500/30 transition-all">
                <div className="flex-1">
                  <h4 className="text-white mb-1">{point.action}</h4>
                  <p className="text-sm text-gray-400 mb-0">{point.description}</p>
                </div>
                <div className="px-4 py-2 rounded-lg bg-green-500/20 text-green-400 flex items-center gap-1">
                  <span>{point.points}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strike Rate & Economy Bonuses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Strike Rate */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-xl flex items-center justify-center border border-purple-500/30">
                <TrendingUp className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h3 className="text-white mb-0">Strike Rate Bonus</h3>
                <p className="text-sm text-gray-400 mb-0">For batsmen</p>
              </div>
            </div>

            <div className="space-y-2">
              {currentData.strikeRate.map((bonus, index) => (
                <div key={index} className="flex items-center justify-between bg-white/5 rounded-lg p-3 border border-white/10">
                  <p className="text-sm text-gray-300 mb-0 flex-1">{bonus.description}</p>
                  <div className={`px-3 py-1 rounded-lg text-sm ${bonus.points.startsWith('+') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {bonus.points}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Economy Rate */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#f77f00]/20 to-[#fcbf49]/20 rounded-xl flex items-center justify-center border border-[#f77f00]/30">
                <Award className="w-6 h-6 text-[#f77f00]" />
              </div>
              <div>
                <h3 className="text-white mb-0">Economy Rate Bonus</h3>
                <p className="text-sm text-gray-400 mb-0">For bowlers</p>
              </div>
            </div>

            <div className="space-y-2">
              {currentData.economy.map((bonus, index) => (
                <div key={index} className="flex items-center justify-between bg-white/5 rounded-lg p-3 border border-white/10">
                  <p className="text-sm text-gray-300 mb-0 flex-1">{bonus.description}</p>
                  <div className={`px-3 py-1 rounded-lg text-sm ${bonus.points.startsWith('+') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {bonus.points}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-2xl border border-amber-500/20 p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-xl flex items-center justify-center border border-amber-500/30 flex-shrink-0">
              <AlertCircle className="w-6 h-6 text-amber-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-white mb-3">Important Notes</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>All points are subject to official match statistics and may be updated after verification</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Captain and Vice-Captain multipliers apply to all points earned by the player</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Minimum overs/balls criteria must be met for economy and strike rate bonuses</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>{selectedFormat === 'Test' ? 'Points are calculated per innings in Test matches' : 'Super Over points will be calculated separately and will NOT be added to the match total'}</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Players not in playing XI will score 0 points</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}