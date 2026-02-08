import { ChevronLeft, ChevronRight, Star, Wallet, TrendingUp, Settings, HelpCircle, Shield, FileText, Lock, LogOut, Trophy, Handshake } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Screen } from '../App'; 

interface MoreScreenProps {
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

export function MoreScreen({ onNavigate, onLogout }: MoreScreenProps) {
  const menuSections = [
    {
      title: 'Quick Actions',
      items: [
        {
          icon: Handshake,
          label: 'Become A Partner',
          description: 'Earn rewards by referring friends',
          onClick: () => onNavigate('referEarn'),
          gradient: 'from-teal-500 to-cyan-500',
          iconBg: 'from-teal-500/20 to-cyan-500/20',
          iconColor: 'text-teal-400',
          borderColor: 'border-teal-500/30',
        },
        {
          icon: Star,
          label: 'My Matches',
          description: 'View your joined contests',
          onClick: () => onNavigate('myMatches'),
          gradient: 'from-[#e63946] to-[#f77f00]',
          iconBg: 'from-[#e63946]/20 to-[#f77f00]/20',
          iconColor: 'text-[#e63946]',
          borderColor: 'border-[#e63946]/30',
        },
        {
          icon: Wallet,
          label: 'Transactions',
          description: 'View transaction history',
          onClick: () => onNavigate('transactions'),
          gradient: 'from-green-500 to-emerald-500',
          iconBg: 'from-green-500/20 to-emerald-500/20',
          iconColor: 'text-green-400',
          borderColor: 'border-green-500/30',
        },
        {
          icon: Trophy,
          label: 'My Assets',
          description: 'Manage your winnings',
          onClick: () => onNavigate('myAssets'),
          gradient: 'from-[#fcbf49] to-[#f77f00]',
          iconBg: 'from-[#fcbf49]/20 to-[#f77f00]/20',
          iconColor: 'text-[#fcbf49]',
          borderColor: 'border-[#fcbf49]/30',
        },
      ],
    },
    {
      title: 'App Information',
      items: [
        {
          icon: TrendingUp,
          label: 'Fantasy Point System',
          description: 'Learn how points work',
          onClick: () => onNavigate('pointSystem'),
          gradient: 'from-purple-500 to-purple-600',
          iconBg: 'from-purple-500/20 to-purple-600/20',
          iconColor: 'text-purple-400',
          borderColor: 'border-purple-500/30',
        },
        {
          icon: Settings,
          label: 'Settings',
          description: 'App preferences',
          onClick: () => onNavigate('settings'),
          gradient: 'from-blue-500 to-blue-600',
          iconBg: 'from-blue-500/20 to-blue-600/20',
          iconColor: 'text-blue-400',
          borderColor: 'border-blue-500/30',
        },
        {
          icon: HelpCircle,
          label: 'Help & Support',
          description: 'Get help and support',
          onClick: () => onNavigate('helpSupport'),
          gradient: 'from-indigo-500 to-indigo-600',
          iconBg: 'from-indigo-500/20 to-indigo-600/20',
          iconColor: 'text-indigo-400',
          borderColor: 'border-indigo-500/30',
        },
      ],
    },
    {
      title: 'Legal Information',
      items: [
        {
          icon: Shield,
          label: 'Legality',
          description: 'Legal information',
          onClick: () => onNavigate('legality'),
          gradient: 'from-amber-500 to-amber-600',
          iconBg: 'from-amber-500/20 to-amber-600/20',
          iconColor: 'text-amber-400',
          borderColor: 'border-amber-500/30',
        },
        {
          icon: FileText,
          label: 'Terms & Conditions',
          description: 'Read our terms',
          onClick: () => onNavigate('terms'),
          gradient: 'from-cyan-500 to-cyan-600',
          iconBg: 'from-cyan-500/20 to-cyan-600/20',
          iconColor: 'text-cyan-400',
          borderColor: 'border-cyan-500/30',
        },
        {
          icon: Lock,
          label: 'Privacy Policy',
          description: 'Your privacy matters',
          onClick: () => onNavigate('privacy'),
          gradient: 'from-pink-500 to-pink-600',
          iconBg: 'from-pink-500/20 to-pink-600/20',
          iconColor: 'text-pink-400',
          borderColor: 'border-pink-500/30',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] text-white">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#e63946] rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse-soft"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-[#f77f00] rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse-soft" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-[#fcbf49] rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse-soft" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <header className="relative sticky top-0 z-50 backdrop-blur-xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] border-b border-white/10">
        <div className="px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('home')}
              className="w-11 h-11 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center hover:bg-white/20 transition-all hover:scale-105 active:scale-95 border border-white/10"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-1 h-8 bg-gradient-to-b from-[#e63946] via-[#f77f00] to-[#fcbf49] rounded-full"></div>
              <h1 className="text-lg text-white mb-0">More</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative pb-24 px-4 pt-6">
        {menuSections.map((section, sectionIdx) => (
          <div key={section.title} className="mb-8">
            {/* Section Title */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-5 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
              <h3 className="text-white mb-0">{section.title}</h3>
            </div>

            {/* Menu Items */}
            <div className="space-y-3">
              {section.items.map((item, idx) => (
                <motion.button
                  key={item.label}
                  onClick={item.onClick}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: sectionIdx * 0.1 + idx * 0.05 }}
                  className="w-full relative bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-4 group hover:border-white/20 transition-all overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                  
                  <div className="relative flex items-center gap-4">
                    {/* Icon */}
                    <div className={`w-12 h-12 bg-gradient-to-br ${item.iconBg} rounded-xl flex items-center justify-center border ${item.borderColor} shrink-0`}>
                      <item.icon className={`w-6 h-6 ${item.iconColor}`} strokeWidth={2.5} />
                    </div>

                    {/* Text */}
                    <div className="flex-1 text-left min-w-0">
                      <p className="text-white mb-0">{item.label}</p>
                      <p className="text-xs text-white/60 mb-0">{item.description}</p>
                    </div>

                    {/* Arrow */}
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        ))}

        {/* Logout Button */}
        <div className="mt-8">
          <motion.button
            onClick={onLogout}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            className="w-full relative bg-red-500/10 backdrop-blur-xl rounded-2xl border border-red-500/30 p-4 group hover:bg-red-500/20 hover:border-red-500/50 transition-all overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="relative flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-xl flex items-center justify-center border border-red-500/30">
                <LogOut className="w-6 h-6 text-red-400" strokeWidth={2.5} />
              </div>
              <div className="flex-1 text-left">
                <span className="text-red-400">Logout</span>
              </div>
              <ChevronRight className="w-5 h-5 text-red-400 group-hover:translate-x-1 transition-all" />
            </div>
          </motion.button>
        </div>

        {/* Footer */}
        <div className="mt-8">
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-4 text-center">
            <p className="text-xs text-gray-400 mb-0">
              Fantasy11 Premium • v1.0.0
            </p>
            <p className="text-xs text-gray-500 mb-0 mt-1">
              © 2025 All rights reserved
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}