import { ArrowLeft, Book, Trophy, Users, Wallet, ChevronRight, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useState } from 'react';
import type { Screen } from '../App'; 

interface UserGuideScreenProps {
  onNavigate: (screen: Screen) => void;
}

interface GuideSection {
  id: string;
  title: string;
  icon: any;
  color: string;
  content: {
    subtitle: string;
    items: string[];
  }[];
}

const guideSections: GuideSection[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    icon: Book,
    color: 'from-blue-500 to-blue-600',
    content: [
      {
        subtitle: 'Create Your Account',
        items: [
          'Sign up with your email and create a secure password',
          'Verify your email address to activate your account',
          'Complete your profile with basic information',
          'Set up two-factor authentication for extra security'
        ]
      },
      {
        subtitle: 'Make Your First Deposit',
        items: [
          'Navigate to "My Assets" from the bottom navigation',
          'Tap on the "Deposit" button',
          'Choose your preferred cryptocurrency (USDT BEP-20 recommended)',
          'Minimum deposit is 2 USDT',
          'Follow the payment instructions and submit proof',
          'Funds are usually credited within 1-4 hours'
        ]
      }
    ]
  },
  {
    id: 'balance-types',
    title: 'Understanding Balance Types',
    icon: Wallet,
    color: 'from-green-500 to-emerald-600',
    content: [
      {
        subtitle: 'Deposit Balance',
        items: [
          'This is the amount you add to your account',
          'Can ONLY be used to join contests',
          'Cannot be withdrawn - it\'s for playing contests only',
          'Displayed in green in your wallet'
        ]
      },
      {
        subtitle: 'Winnings Balance',
        items: [
          'Money you earn from winning contests',
          'CAN be withdrawn anytime (minimum 5 USDT)',
          'Can also be used to join contests',
          'Withdrawals processed within 24 hours',
          'Displayed in blue in your wallet'
        ]
      },
      {
        subtitle: 'Bonus Balance',
        items: [
          'Promotional bonuses and rewards you receive',
          'Can be used ONLY in bonus-allowed contests',
          'Cannot be withdrawn directly',
          'Convert winnings from bonus contests to real money',
          'Check contest details to see if bonus is allowed',
          'Displayed in yellow in your wallet'
        ]
      }
    ]
  },
  {
    id: 'team-creation',
    title: 'Creating Your Team',
    icon: Users,
    color: 'from-purple-500 to-purple-600',
    content: [
      {
        subtitle: 'Player Selection Rules',
        items: [
          'Select exactly 11 players within 100 credits budget',
          'Minimum 4 and maximum 7 players from each team',
          'Wicketkeeper (WK): Minimum 1, Maximum 3',
          'Batsman (BAT): Minimum 2, Maximum 7',
          'All-rounder (AR): Minimum 1, Maximum 6',
          'Bowler (BOWL): Minimum 2, Maximum 7'
        ]
      },
      {
        subtitle: 'Captain & Vice-Captain',
        items: [
          'Captain earns 2x points - choose wisely!',
          'Vice-captain earns 1.5x points',
          'Select players who are likely to perform well',
          'Consider recent form, pitch conditions, and match-ups',
          'You can change captain/vice-captain until match starts'
        ]
      },
      {
        subtitle: 'Creating Multiple Teams',
        items: [
          'You can create up to 22 teams per match',
          'Different team combinations increase winning chances',
          'Use different captain/vice-captain choices',
          'Join multiple contests with different teams',
          'Clone existing teams and make small changes'
        ]
      }
    ]
  },
  {
    id: 'contests',
    title: 'Joining Contests',
    icon: Trophy,
    color: 'from-red-500 to-orange-600',
    content: [
      {
        subtitle: 'Contest Types',
        items: [
          'Practice Contests: Free entry to learn and practice',
          'Mega Contests: Large prize pools with many participants',
          'Head to Head (H2H): Compete against just one opponent',
          'Small Leagues: 3-10 participants for better odds',
          'Featured Contests: Special contests with guaranteed prizes',
          'Bonus Contests: Use your bonus balance to enter'
        ]
      },
      {
        subtitle: 'How to Join',
        items: [
          'Select a match from the home screen',
          'Browse available contests or filter by type',
          'Check entry fee, prize pool, and spots available',
          'Select your team (or create a new one)',
          'Confirm entry and payment',
          'You can join multiple contests with same/different teams'
        ]
      },
      {
        subtitle: 'Contest Details',
        items: [
          'Prize Pool: Total money distributed to winners',
          'Entry Fee: Cost to join the contest',
          'Spots: Total number of participants allowed',
          'Winners: Number of positions that win prizes',
          'Multi-Entry: Whether you can join with multiple teams',
          'Guaranteed: Contest runs even if not full'
        ]
      }
    ]
  },
  {
    id: 'withdrawals',
    title: 'Withdrawing Winnings',
    icon: Wallet,
    color: 'from-green-500 to-teal-600',
    content: [
      {
        subtitle: 'Withdrawal Process',
        items: [
          'Navigate to "My Assets" screen',
          'Tap "Withdraw" button from Total Winnings card',
          'Enter withdrawal amount (minimum 5 USDT)',
          'Select withdrawal method (USDT BEP-20 or TRC-20)',
          'Enter or verify your wallet address',
          'Complete OTP verification via email',
          'Confirm withdrawal details',
          'Funds processed within 24 hours'
        ]
      },
      {
        subtitle: 'Important Notes',
        items: [
          'Only Winnings Balance can be withdrawn',
          'Deposit Balance cannot be withdrawn',
          'Bonus Balance cannot be withdrawn',
          'Minimum withdrawal: 5 USDT',
          'Withdrawal fee: 1 USDT',
          'Verify your wallet address carefully',
          'Save verified addresses for faster future withdrawals'
        ]
      }
    ]
  }
];

export function UserGuideScreen({ onNavigate }: UserGuideScreenProps) {
  const [selectedSection, setSelectedSection] = useState<string>('getting-started');

  const currentSection = guideSections.find(s => s.id === selectedSection);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e]">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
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
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center border border-blue-500/30 backdrop-blur-xl">
              <Book className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h1 className="text-white mb-0 text-lg">User Guide</h1>
              <p className="text-white/60 mb-0 text-xs">Everything you need to know</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 pb-24">
        {/* Section Navigation */}
        <div className="mb-6 space-y-2">
          {guideSections.map((section) => {
            const Icon = section.icon;
            const isSelected = selectedSection === section.id;
            
            return (
              <button
                key={section.id}
                onClick={() => setSelectedSection(section.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-white/10 border-[#e63946]'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${section.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white mb-0">{section.title}</p>
                </div>
                <ChevronRight className={`w-5 h-5 text-white/40 transition-transform ${isSelected ? 'rotate-90' : ''}`} />
              </button>
            );
          })}
        </div>

        {/* Selected Section Content */}
        {currentSection && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-14 h-14 bg-gradient-to-br ${currentSection.color} rounded-2xl flex items-center justify-center`}>
                  <currentSection.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-white mb-0 text-lg">{currentSection.title}</h2>
                </div>
              </div>

              {currentSection.content.map((subsection, idx) => (
                <div key={idx} className={idx > 0 ? 'mt-8' : ''}>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-1 h-5 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
                    <h3 className="text-white">{subsection.subtitle}</h3>
                  </div>

                  <div className="space-y-3 ml-3">
                    {subsection.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <p className="text-white/80 leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Important Note for Balance Types */}
            {currentSection.id === 'balance-types' && (
              <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-orange-400 mb-1">Important</h3>
                    <p className="text-sm text-gray-400 mb-0">
                      Always check which balance type will be used when joining contests. 
                      Deposit and bonus balances cannot be withdrawn - only winnings can be withdrawn to your crypto wallet.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Need More Help */}
        <div className="mt-6 bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 backdrop-blur-xl rounded-2xl border border-[#e63946]/20 p-6">
          <div className="flex items-center gap-3 mb-3">
            <Info className="w-6 h-6 text-[#e63946]" />
            <h3 className="text-white mb-0">Need More Help?</h3>
          </div>
          <p className="text-white/70 mb-4">
            If you have any questions or need assistance, our support team is available 24/7.
          </p>
          <button
            onClick={() => onNavigate('helpSupport')}
            className="w-full py-3 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white rounded-xl hover:shadow-lg hover:shadow-[#e63946]/30 transition-all flex items-center justify-center gap-2"
          >
            Contact Support
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}