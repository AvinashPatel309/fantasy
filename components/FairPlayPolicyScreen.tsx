import { ArrowLeft, Shield, AlertTriangle, Eye, CheckCircle, XCircle, Ban, Trophy, FileText } from 'lucide-react';
import type { Screen } from '../App'; 

interface FairPlayPolicyScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function FairPlayPolicyScreen({ onNavigate }: FairPlayPolicyScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e]">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-[#e63946]/15 to-[#f77f00]/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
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
            <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center border border-green-500/30 backdrop-blur-xl">
              <Shield className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h1 className="text-white mb-0 text-lg">Fair Play Policy</h1>
              <p className="text-white/60 mb-0 text-xs">Ensuring integrity & fairness</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 pb-24 space-y-6">
        {/* Introduction */}
        <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-2xl p-6 backdrop-blur-xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h2 className="text-white mb-2 text-lg">Our Commitment to Fair Play</h2>
              <p className="text-white/80 leading-relaxed mb-0 text-xs">
                Fantasy11 is committed to providing a fair, transparent, and secure platform for all users. 
                We have implemented robust systems and policies to prevent unfair practices and ensure every 
                participant has an equal opportunity to compete and win.
              </p>
            </div>
          </div>
        </div>

        {/* What We Allow */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">What We Encourage</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Creating Multiple Teams</h4>
                <p className="text-white/70 mb-0">
                  You can create up to 22 different teams per match with varied player combinations to maximize your chances.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Joining Multiple Contests</h4>
                <p className="text-white/70 mb-0">
                  Enter the same match across different contest types with your various teams to diversify your strategy.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Research & Analysis</h4>
                <p className="text-white/70 mb-0">
                  Using publicly available information, statistics, and analysis to make informed team selections.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Playing from One Account</h4>
                <p className="text-white/70 mb-0">
                  Each user should maintain and play from a single verified account only.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Prohibited Activities */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-xl flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">Strictly Prohibited</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Multiple Accounts</h4>
                <p className="text-white/70 mb-0">
                  Creating or operating multiple accounts to gain unfair advantages or manipulate contests is strictly forbidden.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Collusion</h4>
                <p className="text-white/70 mb-0">
                  Coordinating with other users to manipulate contest outcomes is prohibited.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Account Sharing</h4>
                <p className="text-white/70 mb-0">
                  Sharing account credentials or allowing others to access your account is not permitted.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Contest Manipulation</h4>
                <p className="text-white/70 mb-0">
                  Any attempt to manipulate contest results, rankings, or prize distributions is strictly forbidden.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-white mb-1">Chip Dumping</h4>
                <p className="text-white/70 mb-0">
                  Deliberately losing contests to transfer winnings to another account is not allowed.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Our Detection Methods */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center">
              <Eye className="w-6 h-6 text-blue-400" />
            </div>
            <h2 className="text-white mb-0">How We Ensure Fair Play</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0 mt-2"></div>
              <p className="text-white/80 mb-0">
                <span className="text-white">Advanced Detection Systems:</span> We use sophisticated algorithms to detect suspicious patterns and activities.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0 mt-2"></div>
              <p className="text-white/80 mb-0">
                <span className="text-white">Account Verification:</span> All accounts must be verified with valid identification before withdrawals.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0 mt-2"></div>
              <p className="text-white/80 mb-0">
                <span className="text-white">Continuous Monitoring:</span> We monitor all contests and user activities in real-time for anomalies.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0 mt-2"></div>
              <p className="text-white/80 mb-0">
                <span className="text-white">Device & IP Tracking:</span> We track device IDs and IP addresses to prevent multiple accounts.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0 mt-2"></div>
              <p className="text-white/80 mb-0">
                <span className="text-white">Manual Review:</span> Our expert team reviews flagged accounts and suspicious activities.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0 mt-2"></div>
              <p className="text-white/80 mb-0">
                <span className="text-white">User Reports:</span> We investigate all user reports of suspicious behavior promptly.
              </p>
            </div>
          </div>
        </div>

        {/* Consequences */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl flex items-center justify-center">
              <Ban className="w-6 h-6 text-orange-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">Consequences of Violations</h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                <h4 className="text-white mb-0">First Offense - Warning</h4>
              </div>
              <p className="text-white/70 mb-0 ml-7">
                Official warning and temporary account restriction. Entry freeze for 7 days.
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                <h4 className="text-white mb-0">Second Offense - Suspension</h4>
              </div>
              <p className="text-white/70 mb-0 ml-7">
                Account suspended for 30 days. All contest winnings during violation period forfeited.
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <Ban className="w-5 h-5 text-red-400" />
                <h4 className="text-white mb-0">Third Offense - Permanent Ban</h4>
              </div>
              <p className="text-white/70 mb-0 ml-7">
                Permanent account termination. All balances and winnings forfeited. Legal action may be pursued.
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <Ban className="w-5 h-5 text-red-500" />
                <h4 className="text-white mb-0">Severe Violations - Immediate Ban</h4>
              </div>
              <p className="text-white/70 mb-0 ml-7">
                For serious violations like fraud, collusion rings, or large-scale manipulation - immediate permanent ban without warning.
              </p>
            </div>
          </div>
        </div>

        {/* Reporting Violations */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-purple-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">Report Suspicious Activity</h2>
          </div>

          <p className="text-white/80 mb-4 leading-relaxed">
            If you suspect any user is violating our Fair Play Policy, please report it immediately. 
            We take all reports seriously and investigate them thoroughly. Your identity will be kept confidential.
          </p>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-purple-400 flex-shrink-0 mt-2"></div>
              <p className="text-white/80 mb-0">
                Email: fairplay@fantasy11.com with detailed information
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-purple-400 flex-shrink-0 mt-2"></div>
              <p className="text-white/80 mb-0">
                Include: Username, contest details, date/time, and description of suspicious behavior
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-purple-400 flex-shrink-0 mt-2"></div>
              <p className="text-white/80 mb-0">
                Provide screenshots or evidence if available
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('helpSupport')}
            className="w-full mt-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all"
          >
            Contact Support Team
          </button>
        </div>

        {/* Fair Play Pledge */}
        <div className="bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 border border-[#e63946]/30 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Trophy className="w-6 h-6 text-[#e63946]" />
            </div>
            <div>
              <h3 className="text-white mb-2">Play Fair, Win Fair</h3>
              <p className="text-white/80 leading-relaxed mb-0">
                By using Fantasy11, you agree to play fairly and follow all rules and policies. 
                Together, we can maintain a fair and enjoyable platform for all fantasy sports enthusiasts. 
                Remember, true victory comes from skill, research, and fair competition!
              </p>
            </div>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center">
          <p className="text-white/50 text-sm mb-0">
            Last Updated: October 8, 2025
          </p>
        </div>
      </div>
    </div>
  );
}