import { motion } from 'framer-motion';
import { Activity, TrendingUp, Award, Circle, Target, Timer, AlertCircle, FileText, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

interface LiveScorecardProps {
  match: any;
}

// Mock API data structure - replace with real API call
const fetchLiveScoreFromAPI = async (matchId: number) => {
  // This would be your actual API call
  // const response = await fetch(`https://api.cricketdata.org/match/${matchId}/live`);
  // return await response.json();
  
  // Mock data for demonstration
  return {
    matchId: matchId,
    status: 'live', // 'live', 'completed', 'upcoming'
    currentInnings: 1,
    battingTeam: 'IND',
    bowlingTeam: 'ENG',
    score: {
      runs: 187,
      wickets: 4,
      overs: 34.2,
      runRate: 5.45,
      requiredRunRate: 6.12
    },
    target: 289,
    recentBalls: [
      { ball: '34.2', runs: 4, isFour: true, isSix: false, isWicket: false },
      { ball: '34.1', runs: 1, isFour: false, isSix: false, isWicket: false },
      { ball: '33.6', runs: 0, isFour: false, isSix: false, isWicket: false },
      { ball: '33.5', runs: 2, isFour: false, isSix: false, isWicket: false },
      { ball: '33.4', runs: 6, isFour: false, isSix: true, isWicket: false },
      { ball: '33.3', runs: 0, isFour: false, isSix: false, isWicket: true }
    ],
    currentBatsmen: [
      {
        name: 'V Kohli',
        runs: 67,
        balls: 58,
        fours: 8,
        sixes: 1,
        strikeRate: 115.52,
        isOnStrike: true
      },
      {
        name: 'KL Rahul',
        runs: 34,
        balls: 42,
        fours: 3,
        sixes: 0,
        strikeRate: 80.95,
        isOnStrike: false
      }
    ],
    currentBowler: {
      name: 'M Wood',
      overs: 7.2,
      maidens: 0,
      runs: 42,
      wickets: 1,
      economy: 5.73
    },
    partnership: {
      runs: 78,
      balls: 64,
      runRate: 7.31
    },
    fallOfWickets: [
      { wicket: 1, runs: 28, batsman: 'R Sharma', over: 7.4 },
      { wicket: 2, runs: 45, batsman: 'S Gill', over: 12.3 },
      { wicket: 3, runs: 89, batsman: 'S Iyer', over: 21.1 },
      { wicket: 4, runs: 109, batsman: 'S Dhawan', over: 25.5 }
    ],
    matchStatus: 'IND need 102 runs in 94 balls',
    lastWicket: 'S Dhawan c Buttler b Wood 12 (19)',
    // Full Scorecard Data
    fullScorecard: {
      innings: [
        {
          inningsNumber: 1,
          battingTeam: 'ENG',
          bowlingTeam: 'IND',
          totalRuns: 288,
          totalWickets: 10,
          totalOvers: 49.3,
          extras: {
            wides: 12,
            noBalls: 3,
            legByes: 8,
            byes: 2,
            total: 25
          },
          batsmen: [
            { name: 'J Roy', howOut: 'c Rahul b Bumrah', runs: 45, balls: 38, fours: 6, sixes: 1, strikeRate: 118.42 },
            { name: 'J Bairstow', howOut: 'lbw b Shami', runs: 72, balls: 61, fours: 8, sixes: 2, strikeRate: 118.03 },
            { name: 'J Root', howOut: 'c Kohli b Jadeja', runs: 38, balls: 52, fours: 3, sixes: 0, strikeRate: 73.08 },
            { name: 'E Morgan', howOut: 'c & b Kuldeep', runs: 18, balls: 24, fours: 1, sixes: 1, strikeRate: 75.00 },
            { name: 'B Stokes', howOut: 'run out (Jadeja)', runs: 29, balls: 31, fours: 2, sixes: 1, strikeRate: 93.55 },
            { name: 'J Buttler', howOut: 'b Bumrah', runs: 34, balls: 28, fours: 3, sixes: 1, strikeRate: 121.43 },
            { name: 'C Woakes', howOut: 'c Dhawan b Shami', runs: 15, balls: 19, fours: 1, sixes: 0, strikeRate: 78.95 },
            { name: 'A Rashid', howOut: 'not out', runs: 8, balls: 12, fours: 0, sixes: 0, strikeRate: 66.67 },
            { name: 'J Archer', howOut: 'c Rahul b Bumrah', runs: 4, balls: 8, fours: 0, sixes: 0, strikeRate: 50.00 },
            { name: 'M Wood', howOut: 'b Shami', runs: 0, balls: 2, fours: 0, sixes: 0, strikeRate: 0.00 },
            { name: 'C Jordan', howOut: 'not out', runs: 0, balls: 0, fours: 0, sixes: 0, strikeRate: 0.00 }
          ],
          bowlers: [
            { name: 'J Bumrah', overs: 10, maidens: 1, runs: 48, wickets: 3, economy: 4.80 },
            { name: 'M Shami', overs: 9.3, maidens: 0, runs: 56, wickets: 3, economy: 5.89 },
            { name: 'Y Chahal', overs: 10, maidens: 0, runs: 62, wickets: 0, economy: 6.20 },
            { name: 'K Yadav', overs: 10, maidens: 0, runs: 54, wickets: 1, economy: 5.40 },
            { name: 'R Jadeja', overs: 10, maidens: 1, runs: 43, wickets: 1, economy: 4.30 }
          ]
        },
        {
          inningsNumber: 2,
          battingTeam: 'IND',
          bowlingTeam: 'ENG',
          totalRuns: 187,
          totalWickets: 4,
          totalOvers: 34.2,
          extras: {
            wides: 8,
            noBalls: 2,
            legByes: 5,
            byes: 3,
            total: 18
          },
          batsmen: [
            { name: 'R Sharma', howOut: 'c Buttler b Archer', runs: 18, balls: 22, fours: 2, sixes: 1, strikeRate: 81.82 },
            { name: 'S Gill', howOut: 'b Wood', runs: 12, balls: 19, fours: 1, sixes: 0, strikeRate: 63.16 },
            { name: 'V Kohli', howOut: 'batting', runs: 67, balls: 58, fours: 8, sixes: 1, strikeRate: 115.52 },
            { name: 'S Iyer', howOut: 'c Root b Rashid', runs: 24, balls: 31, fours: 2, sixes: 0, strikeRate: 77.42 },
            { name: 'S Dhawan', howOut: 'c Buttler b Wood', runs: 12, balls: 19, fours: 0, sixes: 0, strikeRate: 63.16 },
            { name: 'KL Rahul', howOut: 'batting', runs: 34, balls: 42, fours: 3, sixes: 0, strikeRate: 80.95 },
            { name: 'R Pant', howOut: 'did not bat', runs: 0, balls: 0, fours: 0, sixes: 0, strikeRate: 0 },
            { name: 'R Jadeja', howOut: 'did not bat', runs: 0, balls: 0, fours: 0, sixes: 0, strikeRate: 0 },
            { name: 'J Bumrah', howOut: 'did not bat', runs: 0, balls: 0, fours: 0, sixes: 0, strikeRate: 0 },
            { name: 'M Shami', howOut: 'did not bat', runs: 0, balls: 0, fours: 0, sixes: 0, strikeRate: 0 },
            { name: 'Y Chahal', howOut: 'did not bat', runs: 0, balls: 0, fours: 0, sixes: 0, strikeRate: 0 }
          ],
          bowlers: [
            { name: 'J Archer', overs: 8, maidens: 1, runs: 34, wickets: 1, economy: 4.25 },
            { name: 'M Wood', overs: 7.2, maidens: 0, runs: 42, wickets: 1, economy: 5.73 },
            { name: 'C Woakes', overs: 7, maidens: 0, runs: 38, wickets: 0, economy: 5.43 },
            { name: 'A Rashid', overs: 8, maidens: 0, runs: 45, wickets: 1, economy: 5.63 },
            { name: 'C Jordan', overs: 4, maidens: 0, runs: 28, wickets: 0, economy: 7.00 }
          ]
        }
      ]
    }
  };
};

export function LiveScorecard({ match }: LiveScorecardProps) {
  const [liveData, setLiveData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'live' | 'full'>('live');

  useEffect(() => {
    // Fetch initial data
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await fetchLiveScoreFromAPI(match?.id || 1);
        setLiveData(data);
      } catch (error) {
        console.error('Error fetching live score:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Set up polling for live matches (every 5 seconds)
    let interval: any;
    if (match?.status === 'live') {
      interval = setInterval(fetchData, 5000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [match?.id, match?.status]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#e63946]/30 border-t-[#e63946] rounded-full animate-spin"></div>
          <p className="text-white/60">Loading scorecard...</p>
        </div>
      </div>
    );
  }

  if (!liveData) {
    return (
      <div className="flex items-center justify-center py-20 px-4">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-white/40 mx-auto mb-4" />
          <p className="text-white/60">Scorecard not available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-5 space-y-4">
      {/* View Toggle Tabs */}
      <div 
        className="relative flex gap-3 p-1.5 bg-white/5 rounded-2xl border border-white/10"
        onTouchStart={(e) => {
          const touch = e.touches[0];
          (e.currentTarget as any).touchStartX = touch.clientX;
        }}
        onTouchEnd={(e) => {
          const touch = e.changedTouches[0];
          const startX = (e.currentTarget as any).touchStartX;
          const diff = touch.clientX - startX;
          
          // Swipe threshold of 50px
          if (Math.abs(diff) > 50) {
            if (diff > 0 && viewMode === 'full') {
              // Swipe right - go to live
              setViewMode('live');
            } else if (diff < 0 && viewMode === 'live') {
              // Swipe left - go to full
              setViewMode('full');
            }
          }
        }}
      >
        {/* Animated Sliding Background */}
        <motion.div
          className="absolute top-1.5 bottom-1.5 bg-gradient-to-r from-[#f77f00] to-[#fcbf49] rounded-xl shadow-lg shadow-[#f77f00]/30"
          animate={{
            left: viewMode === 'live' ? '0.375rem' : '50%',
            right: viewMode === 'live' ? '50%' : '0.375rem',
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
          }}
        />

        <button
          onClick={() => setViewMode('live')}
          className={`relative z-10 flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 ${
            viewMode === 'live'
              ? 'text-white'
              : 'text-white/60 hover:text-white/80'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>Live View</span>
        </button>
        <button
          onClick={() => setViewMode('full')}
          className={`relative z-10 flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 ${
            viewMode === 'full'
              ? 'text-white'
              : 'text-white/60 hover:text-white/80'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Full Scorecard</span>
        </button>
      </div>

      {viewMode === 'live' ? (
        <>
          {/* Current Score Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-xl"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#e63946]/20 via-transparent to-[#fcbf49]/20 opacity-50"></div>
        
        <div className="relative p-5">
          {/* Match Status */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
              <span className="text-xs text-red-400">LIVE</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-lg">
              <Activity className="w-3.5 h-3.5 text-[#fcbf49]" />
              <span className="text-xs text-white/80">Innings {liveData.currentInnings}</span>
            </div>
          </div>

          {/* Main Score */}
          <div className="text-center mb-4">
            <div className="flex items-center justify-center gap-3 mb-2">
              <h1 className="text-white mb-0">{liveData.battingTeam}</h1>
              <span className="text-4xl text-white">{liveData.score.runs}/{liveData.score.wickets}</span>
            </div>
            <div className="flex items-center justify-center gap-4 text-white/80">
              <span>Overs: {liveData.score.overs}</span>
              <span>•</span>
              <span>RR: {liveData.score.runRate}</span>
              {liveData.target && (
                <>
                  <span>•</span>
                  <span>RRR: {liveData.score.requiredRunRate}</span>
                </>
              )}
            </div>
          </div>

          {/* Match Status Text */}
          <div className="text-center py-2 px-4 bg-[#e63946]/20 rounded-xl border border-[#e63946]/30">
            <p className="text-white/90 mb-0">{liveData.matchStatus}</p>
          </div>
        </div>
      </motion.div>

      {/* Recent Balls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-xl"
      >
        <div className="relative p-4">
          <div className="flex items-center gap-2 mb-3">
            <Timer className="w-4 h-4 text-[#fcbf49]" />
            <h3 className="text-white mb-0">Recent Balls</h3>
          </div>
          
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {liveData.recentBalls.map((ball: any, idx: number) => {
              // Determine color scheme based on ball type
              const getBallStyle = () => {
                if (ball.isWicket) {
                  return {
                    bg: 'bg-red-500/30',
                    border: 'border-red-500',
                    text: 'text-red-400',
                    shadow: 'shadow-lg shadow-red-500/50',
                    animate: {
                      scale: [1, 1.15, 1],
                      boxShadow: [
                        '0 0 0px rgba(239, 68, 68, 0)',
                        '0 0 20px rgba(239, 68, 68, 0.8)',
                        '0 0 0px rgba(239, 68, 68, 0)'
                      ]
                    },
                    transition: { duration: 0.8, repeat: Infinity, repeatDelay: 0.5 }
                  };
                } else if (ball.isSix) {
                  return {
                    bg: 'bg-purple-500/30',
                    border: 'border-purple-500',
                    text: 'text-purple-400',
                    shadow: 'shadow-lg shadow-purple-500/50',
                    animate: {
                      scale: [1, 1.2, 1],
                      boxShadow: [
                        '0 0 0px rgba(192, 132, 252, 0)',
                        '0 0 25px rgba(192, 132, 252, 0.9)',
                        '0 0 0px rgba(192, 132, 252, 0)'
                      ]
                    },
                    transition: { duration: 1, repeat: Infinity, repeatDelay: 0.3 }
                  };
                } else if (ball.isFour) {
                  return {
                    bg: 'bg-green-500/30',
                    border: 'border-green-500',
                    text: 'text-green-400',
                    shadow: 'shadow-lg shadow-green-500/50',
                    animate: {
                      scale: [1, 1.15, 1],
                      boxShadow: [
                        '0 0 0px rgba(74, 222, 128, 0)',
                        '0 0 20px rgba(74, 222, 128, 0.8)',
                        '0 0 0px rgba(74, 222, 128, 0)'
                      ]
                    },
                    transition: { duration: 0.9, repeat: Infinity, repeatDelay: 0.4 }
                  };
                } else if (ball.runs === 3) {
                  return {
                    bg: 'bg-yellow-500/30',
                    border: 'border-yellow-500',
                    text: 'text-yellow-400',
                    shadow: 'shadow-md shadow-yellow-500/40',
                    animate: { scale: [1, 1.08, 1] },
                    transition: { duration: 0.7, repeat: Infinity, repeatDelay: 1 }
                  };
                } else if (ball.runs === 2) {
                  return {
                    bg: 'bg-blue-500/30',
                    border: 'border-blue-500',
                    text: 'text-blue-400',
                    shadow: 'shadow-md shadow-blue-500/40',
                    animate: { scale: [1, 1.06, 1] },
                    transition: { duration: 0.6, repeat: Infinity, repeatDelay: 1.2 }
                  };
                } else if (ball.runs === 1) {
                  return {
                    bg: 'bg-cyan-500/30',
                    border: 'border-cyan-500',
                    text: 'text-cyan-400',
                    shadow: 'shadow-sm shadow-cyan-500/30',
                    animate: { scale: [1, 1.04, 1] },
                    transition: { duration: 0.5, repeat: Infinity, repeatDelay: 1.5 }
                  };
                } else {
                  // 0 runs (dot ball)
                  return {
                    bg: 'bg-white/5',
                    border: 'border-white/20',
                    text: 'text-white/60',
                    shadow: '',
                    animate: {},
                    transition: {}
                  };
                }
              };

              const style = getBallStyle();

              return (
                <motion.div
                  key={idx}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ 
                    scale: 1, 
                    rotate: 0,
                    ...style.animate
                  }}
                  transition={{ 
                    scale: { delay: idx * 0.05, duration: 0.3 },
                    rotate: { delay: idx * 0.05, duration: 0.4 },
                    ...style.transition
                  }}
                  className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center border-2 ${style.bg} ${style.border} ${style.text} ${style.shadow}`}
                >
                  <motion.span 
                    className="font-mono"
                    animate={ball.isWicket ? { rotate: [0, -10, 10, -10, 0] } : {}}
                    transition={ball.isWicket ? { duration: 0.5, repeat: Infinity, repeatDelay: 1 } : {}}
                  >
                    {ball.isWicket ? 'W' : ball.runs}
                  </motion.span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Current Batsmen */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-xl"
      >
        <div className="relative p-4">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-4 h-4 text-[#fcbf49]" />
            <h3 className="text-white mb-0">Batsmen</h3>
          </div>
          
          <div className="space-y-3">
            {liveData.currentBatsmen.map((batsman: any, idx: number) => (
              <motion.div 
                key={idx} 
                className="relative"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                  <div className="flex items-center gap-3">
                    {batsman.isOnStrike && (
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></div>
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-white mb-0">{batsman.name}</p>
                        {batsman.isOnStrike && (
                          <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                            On Strike
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-white/60">SR:</span>
                        <motion.span 
                          className="text-white/90"
                          animate={{ scale: batsman.isOnStrike ? [1, 1.1, 1] : 1 }}
                          transition={{ duration: 0.3, repeat: batsman.isOnStrike ? Infinity : 0, repeatDelay: 2 }}
                        >
                          {batsman.strikeRate}
                        </motion.span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-center">
                      <p className="text-xs text-white/50 mb-0">R</p>
                      <motion.p 
                        className="text-white mb-0"
                        animate={{ scale: batsman.isOnStrike ? [1, 1.15, 1] : 1 }}
                        transition={{ duration: 0.4, repeat: batsman.isOnStrike ? Infinity : 0, repeatDelay: 1.5 }}
                      >
                        {batsman.runs}
                      </motion.p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-white/50 mb-0">B</p>
                      <p className="text-white/80 mb-0">{batsman.balls}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-white/50 mb-0">4s</p>
                      <motion.p 
                        className="text-green-400 mb-0"
                        animate={{ 
                          scale: batsman.fours > 0 ? [1, 1.2, 1] : 1,
                          textShadow: batsman.fours > 0 ? [
                            '0 0 0px rgba(74, 222, 128, 0)',
                            '0 0 10px rgba(74, 222, 128, 0.8)',
                            '0 0 0px rgba(74, 222, 128, 0)'
                          ] : '0 0 0px rgba(74, 222, 128, 0)'
                        }}
                        transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 2 }}
                      >
                        {batsman.fours}
                      </motion.p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-white/50 mb-0">6s</p>
                      <motion.p 
                        className="text-purple-400 mb-0"
                        animate={{ 
                          scale: batsman.sixes > 0 ? [1, 1.3, 1] : 1,
                          textShadow: batsman.sixes > 0 ? [
                            '0 0 0px rgba(192, 132, 252, 0)',
                            '0 0 12px rgba(192, 132, 252, 0.9)',
                            '0 0 0px rgba(192, 132, 252, 0)'
                          ] : '0 0 0px rgba(192, 132, 252, 0)'
                        }}
                        transition={{ duration: 0.7, repeat: Infinity, repeatDelay: 1.8 }}
                      >
                        {batsman.sixes}
                      </motion.p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Current Bowler */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-xl"
      >
        <div className="relative p-4">
          <div className="flex items-center gap-2 mb-3">
            <Circle className="w-4 h-4 text-[#fcbf49]" />
            <h3 className="text-white mb-0">Current Bowler</h3>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
            <div>
              <p className="text-white mb-1">{liveData.currentBowler.name}</p>
              <div className="flex items-center gap-3">
                <span className="text-xs text-white/60">O: {liveData.currentBowler.overs}</span>
                <span className="text-xs text-white/60">M: {liveData.currentBowler.maidens}</span>
                <span className="text-xs text-white/60">R: {liveData.currentBowler.runs}</span>
                <span className="text-xs text-white/60">W: {liveData.currentBowler.wickets}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white mb-0">Econ</p>
              <p className="text-white/80 mb-0">{liveData.currentBowler.economy}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Partnership */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-xl"
      >
        <div className="relative p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-[#fcbf49]" />
            <h3 className="text-white mb-0">Partnership</h3>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl text-white mb-1">{liveData.partnership.runs} runs</p>
              <p className="text-xs text-white/60 mb-0">{liveData.partnership.balls} balls • RR: {liveData.partnership.runRate}</p>
            </div>
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#fcbf49]/30 to-[#f77f00]/30 flex items-center justify-center border-4 border-[#fcbf49]/50">
              <span className="text-white">{liveData.partnership.runs}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Fall of Wickets */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-xl"
      >
        <div className="relative p-4">
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-4 h-4 text-[#fcbf49]" />
            <h3 className="text-white mb-0">Fall of Wickets</h3>
          </div>
          
          <div className="space-y-2">
            {liveData.fallOfWickets.map((wicket: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                    <span className="text-red-400 text-sm">{wicket.wicket}</span>
                  </div>
                  <div>
                    <p className="text-white mb-0">{wicket.batsman}</p>
                    <span className="text-xs text-white/60">Over {wicket.over}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white mb-0">{wicket.runs}</p>
                  <span className="text-xs text-white/60">runs</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Last Wicket Info */}
      {liveData.lastWicket && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-500/10 to-red-500/5 backdrop-blur-xl border border-red-500/30 shadow-xl"
        >
          <div className="relative p-4 text-center">
            <p className="text-xs text-white/60 mb-1">Last Wicket</p>
            <p className="text-white mb-0">{liveData.lastWicket}</p>
          </div>
        </motion.div>
      )}

          {/* API Info Notice */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="relative overflow-hidden rounded-xl bg-blue-500/10 backdrop-blur-xl border border-blue-500/30 p-4"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-blue-400 mb-1">Live Data Integration</p>
                <p className="text-xs text-white/60 mb-0">
                  Currently showing mock data. Replace the <code className="px-1.5 py-0.5 bg-white/10 rounded text-[#fcbf49]">fetchLiveScoreFromAPI</code> function in <code className="px-1.5 py-0.5 bg-white/10 rounded text-[#fcbf49]">LiveScorecard.tsx</code> with your actual cricket API endpoint. Data updates every 5 seconds for live matches.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      ) : (
        /* Full Scorecard View */
        <div className="space-y-6">
          {liveData?.fullScorecard?.innings.map((innings: any, inningsIdx: number) => (
            <motion.div
              key={inningsIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: inningsIdx * 0.1 }}
              className="space-y-4"
            >
              {/* Innings Header */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-xl">
                <div className="absolute inset-0 bg-gradient-to-br from-[#e63946]/20 via-transparent to-[#fcbf49]/20 opacity-50"></div>
                <div className="relative p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-white mb-1 text-lg">{innings.battingTeam}</h2>
                      <p className="text-xs text-white/60 mb-0">vs {innings.bowlingTeam}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-3xl text-white">{innings.totalRuns}/{innings.totalWickets}</span>
                      </div>
                      <p className="text-xs text-white/60 mb-0">Overs: {innings.totalOvers}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Batting Scorecard */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-xl">
                <div className="relative p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="w-4 h-4 text-[#fcbf49]" />
                    <h3 className="text-white mb-0">Batting</h3>
                  </div>

                  {/* Batting Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/10">
                          <th className="text-left py-3 px-2 text-xs text-white/60">Batsman</th>
                          <th className="text-right py-3 px-2 text-xs text-white/60">R</th>
                          <th className="text-right py-3 px-2 text-xs text-white/60">B</th>
                          <th className="text-right py-3 px-2 text-xs text-green-400/80">4s</th>
                          <th className="text-right py-3 px-2 text-xs text-purple-400/80">6s</th>
                          <th className="text-right py-3 px-2 text-xs text-white/60">SR</th>
                        </tr>
                      </thead>
                      <tbody>
                        {innings.batsmen.map((batsman: any, idx: number) => (
                          <motion.tr 
                            key={idx} 
                            className="border-b border-white/5 hover:bg-white/5 transition-colors"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                          >
                            <td className="py-3 px-2">
                              <div>
                                <p className="text-white text-sm mb-0">{batsman.name}</p>
                                <p className="text-xs text-white/50 mb-0">{batsman.howOut}</p>
                              </div>
                            </td>
                            <td className="text-right py-3 px-2 text-white">{batsman.runs}</td>
                            <td className="text-right py-3 px-2 text-white/70">{batsman.balls}</td>
                            <td className="text-right py-3 px-2">
                              <motion.span
                                className="text-green-400"
                                animate={batsman.fours > 0 ? {
                                  textShadow: [
                                    '0 0 0px rgba(74, 222, 128, 0)',
                                    '0 0 8px rgba(74, 222, 128, 0.6)',
                                    '0 0 0px rgba(74, 222, 128, 0)'
                                  ]
                                } : {}}
                                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                              >
                                {batsman.fours}
                              </motion.span>
                            </td>
                            <td className="text-right py-3 px-2">
                              <motion.span
                                className="text-purple-400"
                                animate={batsman.sixes > 0 ? {
                                  textShadow: [
                                    '0 0 0px rgba(192, 132, 252, 0)',
                                    '0 0 10px rgba(192, 132, 252, 0.7)',
                                    '0 0 0px rgba(192, 132, 252, 0)'
                                  ]
                                } : {}}
                                transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.8 }}
                              >
                                {batsman.sixes}
                              </motion.span>
                            </td>
                            <td className="text-right py-3 px-2 text-white/70">{batsman.strikeRate.toFixed(2)}</td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Extras */}
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="flex items-center justify-between">
                      <p className="text-white/60 text-sm mb-0">
                        Extras: {innings.extras.total} 
                        <span className="text-xs text-white/40 ml-2">
                          (w {innings.extras.wides}, nb {innings.extras.noBalls}, lb {innings.extras.legByes}, b {innings.extras.byes})
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-white mb-0">Total</p>
                      <p className="text-white mb-0">{innings.totalRuns}/{innings.totalWickets} ({innings.totalOvers} overs)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bowling Scorecard */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-xl">
                <div className="relative p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Circle className="w-4 h-4 text-[#fcbf49]" />
                    <h3 className="text-white mb-0">Bowling</h3>
                  </div>

                  {/* Bowling Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/10">
                          <th className="text-left py-3 px-2 text-xs text-white/60">Bowler</th>
                          <th className="text-right py-3 px-2 text-xs text-white/60">O</th>
                          <th className="text-right py-3 px-2 text-xs text-white/60">M</th>
                          <th className="text-right py-3 px-2 text-xs text-white/60">R</th>
                          <th className="text-right py-3 px-2 text-xs text-white/60">W</th>
                          <th className="text-right py-3 px-2 text-xs text-white/60">Econ</th>
                        </tr>
                      </thead>
                      <tbody>
                        {innings.bowlers.map((bowler: any, idx: number) => (
                          <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                            <td className="py-3 px-2">
                              <p className="text-white text-sm mb-0">{bowler.name}</p>
                            </td>
                            <td className="text-right py-3 px-2 text-white/70">{bowler.overs}</td>
                            <td className="text-right py-3 px-2 text-white/70">{bowler.maidens}</td>
                            <td className="text-right py-3 px-2 text-white/70">{bowler.runs}</td>
                            <td className="text-right py-3 px-2 text-white">{bowler.wickets}</td>
                            <td className="text-right py-3 px-2 text-white/70">{bowler.economy.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Innings Separator */}
              {inningsIdx < liveData.fullScorecard.innings.length - 1 && (
                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-4 py-1 bg-[#0f0f1e] text-white/40 text-sm rounded-full border border-white/10">
                      End of Innings {innings.inningsNumber}
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          ))}

          {/* Match Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#e63946]/20 to-[#e63946]/5 backdrop-blur-xl border border-[#e63946]/30 shadow-xl"
          >
            <div className="relative p-5 text-center">
              <Award className="w-8 h-8 text-[#fcbf49] mx-auto mb-3" />
              <p className="text-white/60 text-sm mb-2">Match Status</p>
              <p className="text-white text-lg mb-0">{liveData.matchStatus}</p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}