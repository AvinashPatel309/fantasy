import { ArrowLeft, FileText, Shield, Users, CreditCard, AlertCircle, CheckCircle } from 'lucide-react';
import type { Screen } from '../App'; 

interface TermsConditionsScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function TermsConditionsScreen({ onNavigate }: TermsConditionsScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-40 left-0 w-80 h-80 bg-gradient-to-tr from-[#fcbf49]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-[#e63946]/15 to-[#f77f00]/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>
        
        <div className="relative flex items-center gap-4">
          <button
            onClick={() => onNavigate('more')}
            className="w-11 h-11 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center border border-blue-500/30 backdrop-blur-xl">
              <FileText className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h1 className="text-white mb-0 text-lg">Terms & Conditions</h1>
              <p className="text-white/60 mb-0 text-xs">Last updated: October 7, 2025</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-6 pb-24">
        {/* Introduction */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-2xl flex items-center justify-center border border-[#e63946]/30 flex-shrink-0">
              <FileText className="w-7 h-7 text-[#e63946]" />
            </div>
            <div className="flex-1">
              <h2 className="text-white mb-3">Terms and Conditions</h2>
              <p className="text-gray-300 mb-3">
                Welcome to Fantasy11. These Terms and Conditions ("Terms") constitute a legally binding agreement between you and Fantasy11 ("we," "us," or "our") governing your access to and use of our fantasy sports platform and services.
              </p>
              <p className="text-gray-300 mb-0">
                By creating an account, accessing our website, or participating in any contests, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree with any part of these Terms, you must not use our services.
              </p>
            </div>
          </div>
        </div>

        {/* Eligibility */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-xl flex items-center justify-center border border-blue-500/30">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">1. Eligibility</h2>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
              <p className="text-gray-300 mb-0">You must be at least 18 years of age or the legal age of majority in your location, whichever is higher</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
              <p className="text-gray-300 mb-0">You must provide accurate and complete registration information including your full name, email address, and contact details</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
              <p className="text-gray-300 mb-0">One account per person; creating or operating multiple accounts is strictly prohibited and may result in permanent suspension</p>
            </div>
          </div>
        </div>

        {/* Account Registration and Security */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-xl flex items-center justify-center border border-purple-500/30">
              <Shield className="w-6 h-6 text-purple-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">2. Account Registration and Security</h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Account Creation</h3>
              <p className="text-sm text-gray-300 mb-2">When creating an account, you agree to:</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Provide true, accurate, current, and complete information about yourself</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Maintain and promptly update your account information to keep it accurate and complete</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Complete identity verification procedures when requested</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Use your real identity and not impersonate any other person</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Account Security</h3>
              <p className="text-sm text-gray-300 mb-2">You are solely responsible for:</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Maintaining the confidentiality of your password and account credentials</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>All activities that occur under your account, whether or not authorized by you</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Notifying us immediately of any unauthorized use or security breach</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Logging out from your account at the end of each session</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Account Suspension and Termination</h3>
              <p className="text-sm text-gray-300 mb-2">We reserve the right to suspend or terminate your account if:</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>You violate any provision of these Terms</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>You provide false, inaccurate, or misleading information</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>You engage in fraudulent, abusive, or illegal activities</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Your account remains inactive for an extended period</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* User Conduct and Prohibited Activities */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-xl flex items-center justify-center border border-red-500/30">
              <AlertCircle className="w-6 h-6 text-red-400" />
            </div>
            <h2 className="text-white mb-0">3. User Conduct and Prohibited Activities</h2>
          </div>

          <div className="space-y-4">
            <p className="text-gray-300">You agree NOT to engage in any of the following prohibited activities:</p>
            
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Fraudulent Activities</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Using bots, scripts, automated tools, or any artificial intelligence to gain unfair advantages</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Engaging in collusion, coordinated play, or ring play with other users</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Creating multiple accounts to manipulate contests or exploit bonuses</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Sharing, selling, or transferring your account to another person</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Unfair Practices</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Using insider information or non-public information to gain advantages</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Manipulating or attempting to manipulate contest outcomes</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Exploiting bugs, glitches, or vulnerabilities in our platform</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Reverse engineering, decompiling, or disassembling our software</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Harmful Activities</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Harassing, threatening, or abusing other users or staff members</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Posting offensive, defamatory, or inappropriate content</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Attempting to hack, breach security, or disrupt platform operations</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Transmitting viruses, malware, or any harmful code</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Payments, Deposits, and Withdrawals */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center border border-green-500/30">
              <CreditCard className="w-6 h-6 text-green-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">4. Payments, Deposits, and Withdrawals</h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Deposits</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>All transactions are processed in USDT (Tether) cryptocurrency</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Minimum deposit amount is 2 USDT per transaction</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Deposits are credited to your account immediately upon blockchain confirmation</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>All deposits are non-refundable except in cases of technical errors or platform malfunctions</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>You are responsible for ensuring you deposit to the correct wallet address</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Withdrawals</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Minimum withdrawal amount is 5 USDT</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Withdrawal requests are processed within 24-48 hours on business days</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>You must complete identity verification (KYC) before making withdrawals</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Withdrawals can only be made to verified wallet addresses in your account</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>We may request additional documentation to verify withdrawal requests</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>A 2% network fee (processing fee) will be deducted from all withdrawal amounts</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Bonus Funds and Promotions</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Bonus funds are subject to specific terms, wagering requirements, and expiration dates</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Bonus funds cannot be withdrawn directly and must be used to enter contests</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Winnings from bonus-funded entries may be subject to withdrawal restrictions</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>We reserve the right to cancel bonuses if terms are violated</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Promotional offers cannot be combined unless explicitly stated</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Account Balance</h3>
              <p className="text-sm text-gray-300 mb-2">Your account consists of two balances:</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><span className="text-white">Deposit Balance:</span> Funds you have deposited, which can be withdrawn at any time</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span><span className="text-white">Bonus Balance:</span> Promotional funds that can only be used for contest entry</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contest Participation and Rules */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 rounded-xl flex items-center justify-center border border-[#fcbf49]/30">
              <Shield className="w-6 h-6 text-[#fcbf49]" />
            </div>
            <h2 className="text-white mb-0">5. Contest Participation and Rules</h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Team Creation Requirements</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Maximum 7 players and minimum 4 players from each competing team</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Wicket-keepers: Minimum 1, Maximum 3</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Batsmen: Minimum 2, Maximum 7</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>All-rounders: Minimum 1, Maximum 6</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Bowlers: Minimum 2, Maximum 7</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>You must select 1 Captain (2x points) and 1 Vice-Captain (1.5x points)</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Contest Entry</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Teams must be created and submitted before the match deadline (typically match start time)</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Once the match starts, teams are locked and cannot be modified</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>You can create multiple teams (up to 22) for a single match</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Entry fees are deducted immediately upon joining a contest</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Contest entries are non-refundable unless the contest is cancelled</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Scoring and Points</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Points are calculated based on actual player performance in real cricket matches</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Our scoring system is detailed in the Fantasy Point System section</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Captain earns 2x points, Vice-Captain earns 1.5x points</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Points are updated in real-time during matches</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Final scores are calculated after official match results are confirmed</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Contest Cancellation and Refunds</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>If a match is cancelled or abandoned, contests will be cancelled and entry fees refunded</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>For shortened matches (rain-affected), contests proceed if minimum overs are completed</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>We reserve the right to cancel contests for technical issues or irregularities</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Refunds are processed to the same source as the original payment</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Prize Distribution</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Winners are determined by final team scores after match completion</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Prizes are distributed according to the prize structure shown in each contest</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>In case of ties, prizes are divided equally among tied participants</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Winnings are credited to your account within 24 hours of match completion</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Our decisions regarding scoring and prize distribution are final</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Intellectual Property */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500/20 to-indigo-600/20 rounded-xl flex items-center justify-center border border-indigo-500/30">
              <FileText className="w-6 h-6 text-indigo-400" />
            </div>
            <h2 className="text-white mb-0">6. Intellectual Property Rights</h2>
          </div>

          <div className="space-y-3">
            <p className="text-gray-300">All content on our platform, including but not limited to text, graphics, logos, images, software, and data compilations, is the property of Fantasy11 or its licensors and is protected by international copyright and intellectual property laws.</p>
            
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>You may not copy, reproduce, distribute, or create derivative works without our permission</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>The Fantasy11 name, logo, and all related marks are our trademarks</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>You retain ownership of content you submit, but grant us a license to use it</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Unauthorized use of our intellectual property may result in legal action</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Disclaimers and Limitation of Liability */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500/20 to-amber-600/20 rounded-xl flex items-center justify-center border border-amber-500/30">
              <AlertCircle className="w-6 h-6 text-amber-400" />
            </div>
            <h2 className="text-white mb-0">7. Disclaimers and Limitation of Liability</h2>
          </div>

          <div className="space-y-4">
            <div className="bg-amber-500/10 rounded-xl p-4 border border-amber-500/20">
              <h3 className="text-amber-200 mb-2">Service Disclaimer</h3>
              <p className="text-sm text-amber-100 mb-0">
                Our platform is provided "AS IS" and "AS AVAILABLE" without warranties of any kind, either express or implied. We do not guarantee that our service will be uninterrupted, error-free, secure, or free from viruses or other harmful components.
              </p>
            </div>

            <div className="bg-amber-500/10 rounded-xl p-4 border border-amber-500/20">
              <h3 className="text-amber-200 mb-2">Limitation of Liability</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-amber-100">
                  <div className="w-1.5 h-1.5 bg-amber-300 rounded-full mt-2 flex-shrink-0"></div>
                  <span>We are not liable for indirect, incidental, special, consequential, or punitive damages</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-amber-100">
                  <div className="w-1.5 h-1.5 bg-amber-300 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Our total liability is limited to the amount in your account balance</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-amber-100">
                  <div className="w-1.5 h-1.5 bg-amber-300 rounded-full mt-2 flex-shrink-0"></div>
                  <span>We are not responsible for losses due to technical failures, network issues, or force majeure events</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-amber-100">
                  <div className="w-1.5 h-1.5 bg-amber-300 rounded-full mt-2 flex-shrink-0"></div>
                  <span>We are not liable for damages resulting from unauthorized account access</span>
                </li>
              </ul>
            </div>

            <div className="bg-amber-500/10 rounded-xl p-4 border border-amber-500/20">
              <h3 className="text-amber-200 mb-2">Third-Party Services</h3>
              <p className="text-sm text-amber-100 mb-0">
                We may use third-party payment processors and service providers. We are not responsible for their actions, errors, or omissions. Your use of third-party services is governed by their respective terms and conditions.
              </p>
            </div>
          </div>
        </div>

        {/* Dispute Resolution */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500/20 to-pink-600/20 rounded-xl flex items-center justify-center border border-pink-500/30">
              <Shield className="w-6 h-6 text-pink-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">8. Dispute Resolution</h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Complaints and Disputes</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-pink-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>All disputes must be reported within 7 days of the event giving rise to the dispute</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-pink-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Contact our support team through the Help & Support section for assistance</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-pink-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>We will investigate and respond to complaints within 14 business days</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-pink-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Our decisions on scoring, contest results, and rule interpretations are final and binding</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Privacy and Data Protection */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-500/20 to-teal-600/20 rounded-xl flex items-center justify-center border border-teal-500/30">
              <Shield className="w-6 h-6 text-teal-400" />
            </div>
            <h2 className="text-white mb-0">9. Privacy and Data Protection</h2>
          </div>

          <p className="text-gray-300">
            Your privacy is important to us. Our collection, use, and protection of your personal information is governed by our Privacy Policy. By using our services, you consent to our data practices as described in the Privacy Policy. We implement industry-standard security measures to protect your information, but cannot guarantee absolute security.
          </p>
        </div>

        {/* Modifications to Terms */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 rounded-xl flex items-center justify-center border border-cyan-500/30">
              <FileText className="w-6 h-6 text-cyan-400" />
            </div>
            <h2 className="text-white mb-0">10. Modifications to Terms</h2>
          </div>

          <div className="space-y-3">
            <p className="text-gray-300">
              We reserve the right to modify, amend, or update these Terms and Conditions at any time without prior notice. Changes will be effective immediately upon posting on our platform.
            </p>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Continued use of our services after changes constitutes acceptance of modified terms</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>We encourage you to review these Terms periodically</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>If you disagree with changes, you must stop using our services</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Material changes will be communicated through email or platform notifications</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Termination */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-xl flex items-center justify-center border border-red-500/30">
              <AlertCircle className="w-6 h-6 text-red-400" />
            </div>
            <h2 className="text-white mb-0">11. Termination</h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Termination by Us</h3>
              <p className="text-sm text-gray-300 mb-2">We may terminate or suspend your account immediately, without prior notice, for:</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Violation of these Terms and Conditions</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Fraudulent or illegal activities</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Abusive behavior towards other users or staff</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Failure to verify your identity when requested</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Termination by You</h3>
              <p className="text-sm text-gray-300">
                You may close your account at any time through the Settings section. Upon termination, you can withdraw your remaining balance (subject to verification). Bonus funds will be forfeited.
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Effect of Termination</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>All rights granted to you under these Terms will immediately cease</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>You must immediately stop using our services</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Outstanding contest entries will be honored</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Provisions regarding liability, indemnity, and dispute resolution survive termination</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* General Provisions */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-violet-500/20 to-violet-600/20 rounded-xl flex items-center justify-center border border-violet-500/30">
              <FileText className="w-6 h-6 text-violet-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">12. General Provisions</h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Entire Agreement</h3>
              <p className="text-sm text-gray-300 mb-0">
                These Terms, together with our Privacy Policy and any other policies referenced herein, constitute the entire agreement between you and Fantasy11 regarding your use of our services.
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Severability</h3>
              <p className="text-sm text-gray-300 mb-0">
                If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions will continue in full force and effect.
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Waiver</h3>
              <p className="text-sm text-gray-300 mb-0">
                Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Assignment</h3>
              <p className="text-sm text-gray-300 mb-0">
                You may not assign or transfer these Terms or your account without our written consent. We may assign our rights and obligations without restriction.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-gradient-to-r from-[#e63946]/10 to-[#f77f00]/10 rounded-2xl border border-[#e63946]/20 p-6">
          <h3 className="text-white mb-3">Questions About These Terms?</h3>
          <p className="text-gray-300 mb-4">
            If you have any questions, concerns, or need clarification about these Terms and Conditions, please don't hesitate to contact our support team.
          </p>
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <p className="text-sm text-gray-300 mb-2">
              <span className="text-white">Support:</span> Access Help & Support from your profile menu
            </p>
            <p className="text-sm text-gray-300 mb-0">
              <span className="text-white">Last Updated:</span> October 8, 2025
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}