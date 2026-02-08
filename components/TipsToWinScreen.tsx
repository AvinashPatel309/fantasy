import { ArrowLeft, Target, Trophy, Users, TrendingUp, Lightbulb, Star, CheckCircle, Info } from 'lucide-react';
import type { Screen } from '../App'; 

interface TipsToWinScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function TipsToWinScreen({ onNavigate }: TipsToWinScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e]">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-pink-500/15 to-rose-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>
        
        <div className="relative flex items-center gap-4">
          <button
            onClick={() => onNavigate('helpSupport')}
            className="w-11 h-11 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#fcbf49]/20 to-pink-500/20 rounded-2xl flex items-center justify-center border border-[#fcbf49]/30 backdrop-blur-xl">
              <Target className="w-5 h-5 text-[#fcbf49]" />
            </div>
            <div>
              <h1 className="text-white mb-0 text-lg">Tips to Win</h1>
              <p className="text-white/60 mb-0 text-xs">Master the game like a pro</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 pb-24 space-y-6">
        {/* Introduction */}
        <div className="bg-gradient-to-br from-[#fcbf49]/10 to-[#f77f00]/10 border border-[#fcbf49]/30 rounded-2xl p-6 backdrop-blur-xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#fcbf49]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Trophy className="w-6 h-6 text-[#fcbf49]" />
            </div>
            <div>
              <h2 className="text-white mb-2">Winning Strategies</h2>
              <p className="text-white/80 leading-relaxed mb-0">
                Success in fantasy sports comes from smart research, strategic team building, and continuous learning. 
                Follow these proven tips to maximize your winning potential and become a fantasy sports champion!
              </p>
            </div>
          </div>
        </div>

        {/* Team Building Strategy */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">Team Building Strategy</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Research Player Form</h4>
                <p className="text-white/70 mb-0">
                  Always check recent performances, last 5 matches stats, and current season averages before selecting players.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Check Pitch & Weather</h4>
                <p className="text-white/70 mb-0">
                  Pitch conditions heavily impact gameplay. Batting-friendly pitches favor batsmen, while green pitches suit fast bowlers.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Study Player Match-ups</h4>
                <p className="text-white/70 mb-0">
                  Look at head-to-head stats. Some players perform exceptionally well against specific opponents or at certain venues.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Balance Your Team</h4>
                <p className="text-white/70 mb-0">
                  Mix safe picks (consistent performers) with differentials (low ownership, high potential) for optimal results.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Avoid Popular Traps</h4>
                <p className="text-white/70 mb-0">
                  Don't pick all popular players. Being unique with 2-3 differential picks can help you climb rankings in large contests.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Monitor Team News</h4>
                <p className="text-white/70 mb-0">
                  Always check playing XI announcements before deadline. Last-minute changes can impact your team significantly.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Captain Selection Tips */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-xl flex items-center justify-center">
              <Star className="w-6 h-6 text-[#e63946]" />
            </div>
            <h2 className="text-white mb-0">Captain Selection Strategy</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Choose In-Form Players</h4>
                <p className="text-white/70 mb-0">
                  Captain players with 3+ consecutive good performances. Form is more important than reputation in fantasy sports.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Consider Home Advantage</h4>
                <p className="text-white/70 mb-0">
                  Players tend to perform better at home venues. Check venue statistics and historical performance data.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">All-rounders as Captains</h4>
                <p className="text-white/70 mb-0">
                  All-rounders earn points from both batting and bowling, making them safer and higher-scoring captain choices.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Safe vs Risky Captains</h4>
                <p className="text-white/70 mb-0">
                  In small contests, choose safe captains. In mega contests with 10,000+ entries, be bold with differential captain picks.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Check Captain Success Rate</h4>
                <p className="text-white/70 mb-0">
                  Review which players have high captain success rates. Some players consistently deliver when captained.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Multiple Teams Strategy</h4>
                <p className="text-white/70 mb-0">
                  Create multiple teams with different captain choices to cover various scenarios and increase winning probability.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contest Strategy */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">Contest Selection Tips</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Start with Small Contests</h4>
                <p className="text-white/70 mb-0">
                  Begin with small leagues (3-10 participants) to build confidence and understand gameplay before entering mega contests.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Diversify Contest Types</h4>
                <p className="text-white/70 mb-0">
                  Join different contest types (H2H, small leagues, mega contests) to spread risk and maximize winning opportunities.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Head to Head for Consistency</h4>
                <p className="text-white/70 mb-0">
                  H2H contests offer 50% win probability. Great for consistent small wins and building your bankroll steadily.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Save Big for Confidence</h4>
                <p className="text-white/70 mb-0">
                  Only enter mega contests when you're highly confident about your team and have done thorough research.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Multiple Teams Strategy</h4>
                <p className="text-white/70 mb-0">
                  Create 3-5 different team combinations with varied player selections and captain/vice-captain choices.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Track Your Performance</h4>
                <p className="text-white/70 mb-0">
                  Analyze your past teams, learn from mistakes, and identify patterns in your successful and unsuccessful teams.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Advanced Tips */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-green-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">Advanced Pro Tips</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Batting Order Matters</h4>
                <p className="text-white/70 mb-0">
                  Top-order batsmen get more opportunities to score. Openers and number 3 batsmen are usually safer picks.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Death Bowlers are Gold</h4>
                <p className="text-white/70 mb-0">
                  Bowlers who bowl in death overs (17-20) often take more wickets and are valuable fantasy assets.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Wicketkeeper-Batsmen Priority</h4>
                <p className="text-white/70 mb-0">
                  Wicketkeepers who bat in top 4 earn points from both batting and keeping. Always prioritize them.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Last-Minute Team Changes</h4>
                <p className="text-white/70 mb-0">
                  Keep checking team news until 5 minutes before deadline. Make quick changes if key players are ruled out.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Join Early for Better Spots</h4>
                <p className="text-white/70 mb-0">
                  Enter contests early when they're launched to secure spots in guaranteed contests before they fill up.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Learn from Winners</h4>
                <p className="text-white/70 mb-0">
                  After contests, check winning teams to understand what worked. Analyze their player selections and strategies.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pro Success Formula */}
        <div className="bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 border border-[#e63946]/30 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Trophy className="w-6 h-6 text-[#e63946]" />
            </div>
            <div>
              <h3 className="text-white mb-2">The Winning Formula</h3>
              <p className="text-white/80 leading-relaxed mb-3">
                Success = 40% Research + 30% Strategy + 20% Risk Management + 10% Luck
              </p>
              <p className="text-white/70 leading-relaxed mb-0">
                Remember: Fantasy sports is a game of skill combined with research and strategy. 
                Stay patient, keep learning from every match, and your win rate will improve over time. 
                Start small, track your progress, and scale up as you gain confidence!
              </p>
            </div>
          </div>
        </div>

        {/* Need Help */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-3">
            <Info className="w-6 h-6 text-blue-400" />
            <h3 className="text-white mb-0">Need More Guidance?</h3>
          </div>
          <p className="text-white/70 mb-4">
            Check out our comprehensive User Guide for detailed instructions on team creation, contests, and withdrawals.
          </p>
          <button
            onClick={() => onNavigate('userGuide')}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all"
          >
            View User Guide
          </button>
        </div>
      </div>
    </div>
  );
}