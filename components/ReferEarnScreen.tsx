import { useState, useEffect } from 'react';
import { ArrowLeft, Gift, Share2, Copy, CheckCircle2, Users, Trophy, Sparkles, Star, ChevronRight, DollarSign, UserPlus, TrendingUp, Award, Target } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Screen } from '../App';

interface ReferEarnScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function ReferEarnScreen({ onNavigate }: ReferEarnScreenProps) {
  const [copied, setCopied] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const user = JSON.parse(localStorage.getItem('fantasyUser') || '{}');

  // Get or generate referral code - persists in localStorage
  const getUserReferralCode = () => {
    const savedProfile = localStorage.getItem('userProfile');
    const profileInfo = savedProfile ? JSON.parse(savedProfile) : {};

    // Check if user has a custom referral code saved
    if (profileInfo.referralCode) {
      return profileInfo.referralCode;
    }

    // Generate a default referral code based on email
    const defaultCode = user.email
      ? `FAN${user.email.substring(0, 3).toUpperCase()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`
      : 'FANTASY2024';

    // Save the default code to profile
    const updatedProfile = {
      ...profileInfo,
      referralCode: defaultCode
    };
    localStorage.setItem('userProfile', JSON.stringify(updatedProfile));

    return defaultCode;
  };

  const [referralCode, setReferralCode] = useState(getUserReferralCode());

  // Update referral code if it changes in localStorage (when edited in profile)
  useEffect(() => {
    const handleStorageChange = () => {
      const savedProfile = localStorage.getItem('userProfile');
      const profileInfo = savedProfile ? JSON.parse(savedProfile) : {};
      if (profileInfo.referralCode) {
        setReferralCode(profileInfo.referralCode);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const referralLink = `https://fantasy11.app/ref/${referralCode}`;

  // Mock data for rewards
  const totalReferrals = 12;
  const totalEarned = 360;
  const pendingRewards = 90;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    toast.success('Referral code copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    toast.success('Referral link copied!');
  };

  // API call to generate shareable link from backend
  const generateShareLink = async (code: string) => {
    try {
      // ====================================================================
      // PRODUCTION BACKEND INTEGRATION:
      // ====================================================================
      // Replace the mock code below with your actual backend API endpoint
      // 
      // Example API Request:
      // POST https://your-api-domain.com/api/referral/generate-link
      // Headers: {
      //   'Content-Type': 'application/json',
      //   'Authorization': 'Bearer YOUR_USER_TOKEN'
      // }
      // Body: {
      //   referralCode: string,
      //   userId: string (optional),
      //   platform: string (optional - 'web', 'ios', 'android')
      // }
      //
      // Expected API Response:
      // {
      //   success: boolean,
      //   shareLink: string,  // The full shareable URL
      //   message: string,    // Pre-formatted invitation message
      //   metadata: {         // Optional metadata
      //     expiresAt: string,
      //     trackingId: string
      //   }
      // }
      // ====================================================================

      // PRODUCTION CODE (Uncomment and configure):
      /*
      const response = await fetch('https://your-api-domain.com/api/referral/generate-link', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userToken}` // Get from user context/localStorage
        },
        body: JSON.stringify({ 
          referralCode: code,
          userId: user.id,
          platform: 'web'
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.message || 'Failed to generate share link');
      }

      return {
        shareLink: data.shareLink,
        message: data.message
      };
      */

      // ====================================================================
      // MOCK API CALL - FOR DEMO PURPOSES ONLY
      // Remove this section when integrating with real backend
      // ====================================================================
      const response = await new Promise<{ shareLink: string, message: string }>((resolve) => {
        setTimeout(() => {
          resolve({
            shareLink: `https://fantasy11.app/join?ref=${code}`,
            message: `🏆 Join me on Fantasy11!\n\nUse my referral code "${code}" and get amazing bonuses:\n\n💰 10 USDT signup bonus\n🎁 10% bonus on first deposit\n⚡ Lifetime earnings when you play!\n\nStart winning today! 🚀`
          });
        }, 1000); // Simulate API delay
      });

      return response;
      // ====================================================================
    } catch (error) {
      console.error('Error generating share link:', error);
      throw error;
    }
  };

  const handleShare = async () => {
    setIsSharing(true);

    try {
      // Call backend API to generate shareable link
      toast.loading('Generating share link...', { id: 'share-loading' });
      const { shareLink, message } = await generateShareLink(referralCode);
      toast.dismiss('share-loading');

      const shareData = {
        title: 'Join Fantasy11 - Fantasy Sports Platform',
        text: message,
        url: shareLink,
      };

      // Check if Web Share API is supported
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          toast.success('Shared successfully!');
        } catch (err: any) {
          // User cancelled share or error occurred
          if (err.name !== 'AbortError') {
            console.log('Share error:', err);
            // Fallback to copying link
            navigator.clipboard.writeText(`${message}\n\n${shareLink}`);
            toast.success('Link copied to clipboard!');
          }
        }
      } else {
        // Fallback: Copy to clipboard if share is not supported
        navigator.clipboard.writeText(`${message}\n\n${shareLink}`);
        toast.success('Link copied to clipboard!');
      }
    } catch (error) {
      toast.dismiss('share-loading');
      toast.error('Failed to generate share link. Please try again.');
      console.error('Share error:', error);
    } finally {
      setIsSharing(false);
    }
  };

  const benefits = [
    { icon: DollarSign, title: '30 USDT per Referral', desc: 'Earn for each friend who joins' },
    { icon: UserPlus, title: '50 USDT Friend Bonus', desc: 'Your friend gets a bonus too' },
    { icon: Trophy, title: 'Unlimited Referrals', desc: 'No cap on your earnings' },
    { icon: Star, title: 'Instant Rewards', desc: 'Credited to your wallet' },
  ];

  const referralHistory = [
    { name: 'John D.', earned: 30, date: '2 days ago', status: 'completed' },
    { name: 'Sarah M.', earned: 30, date: '5 days ago', status: 'completed' },
    { name: 'Mike R.', earned: 30, date: '1 week ago', status: 'pending' },
    { name: 'Emma W.', earned: 30, date: '1 week ago', status: 'completed' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 left-0 w-80 h-80 bg-gradient-to-tr from-[#fcbf49]/20 to-[#f77f00]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] backdrop-blur-xl border-b border-[#e63946]/20 shadow-xl">
          <div className="relative overflow-hidden">
            {/* Animated Background Gradients */}
            <div className="absolute inset-0 overflow-hidden">
              <motion.div
                animate={{
                  x: [0, 100, 0],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute top-0 left-0 w-40 h-40 bg-[#e63946]/20 rounded-full blur-3xl"
              />
              <motion.div
                animate={{
                  x: [100, 0, 100],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute top-0 right-0 w-40 h-40 bg-[#fcbf49]/20 rounded-full blur-3xl"
              />
            </div>

            <div className="relative flex items-center justify-between p-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('home')}
                className="w-11 h-11 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl flex items-center justify-center hover:from-white/20 hover:to-white/10 transition-all border border-white/20 shadow-lg"
              >
                <ArrowLeft className="w-5 h-5 text-white" />
              </motion.button>

              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-[#fcbf49]/30 to-[#f77f00]/20 rounded-xl flex items-center justify-center border border-[#fcbf49]/30">
                  <Gift className="w-4 h-4 text-[#fcbf49]" />
                </div>
                <h1 className="text-lg text-white mb-0 bg-gradient-to-r from-white via-[#fcbf49] to-white bg-clip-text text-transparent">
                  Refer & Earn
                </h1>
              </motion.div>

              <div className="w-11 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 bg-[#06d6a0] rounded-full shadow-lg shadow-[#06d6a0]/50"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="px-4 pt-6 pb-24">
          {/* Premium Hero Section with Image Background */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden mb-6 shadow-2xl"
          >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1647221598272-9aa015392c81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaWZ0JTIwcmV3YXJkcyUyMGVhcm5pbmd8ZW58MXx8fHwxNzU5OTU5MjE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Rewards"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f1e]/95 via-[#1a1a2e]/90 to-[#e63946]/80"></div>
            </div>

            {/* Animated Particles */}
            <div className="absolute inset-0 overflow-hidden">
              <motion.div
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute top-10 right-10 w-20 h-20 bg-[#fcbf49]/20 rounded-full blur-2xl"
              />
              <motion.div
                animate={{
                  y: [0, 20, 0],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute bottom-10 left-10 w-32 h-32 bg-[#f77f00]/20 rounded-full blur-3xl"
              />
            </div>

            {/* Content */}
            <div className="relative z-10 p-8 text-center">
              {/* Floating Animated Money Symbols */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Dollar Signs */}
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 10, 0]
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-10 left-8 text-[#fcbf49]/20 text-4xl"
                >
                  $
                </motion.div>
                <motion.div
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, -10, 0]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute top-20 right-12 text-[#06d6a0]/25 text-3xl"
                >
                  $
                </motion.div>
                <motion.div
                  animate={{
                    y: [0, -25, 0],
                    rotate: [0, 15, 0]
                  }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-16 left-16 text-[#f77f00]/20 text-5xl"
                >
                  $
                </motion.div>

                {/* Percentage Symbols */}
                <motion.div
                  animate={{
                    y: [0, -18, 0],
                    x: [0, 10, 0]
                  }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  className="absolute top-32 right-20 text-[#fcbf49]/30"
                >
                  20%
                </motion.div>
                <motion.div
                  animate={{
                    y: [0, -22, 0],
                    x: [0, -10, 0]
                  }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                  className="absolute bottom-24 right-8 text-[#06d6a0]/25"
                >
                  10%
                </motion.div>

                {/* Sparkle Icons */}
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-16 right-24"
                >
                  <Sparkles className="w-6 h-6 text-[#fcbf49]/30" />
                </motion.div>
                <motion.div
                  animate={{
                    scale: [1, 1.4, 1],
                    rotate: [0, -180, -360]
                  }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                  className="absolute bottom-20 left-24"
                >
                  <Star className="w-5 h-5 text-[#06d6a0]/30" />
                </motion.div>

                {/* Coin Symbols */}
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 360, 720]
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  className="absolute top-24 left-20 w-8 h-8 rounded-full bg-gradient-to-br from-[#fcbf49]/30 to-[#f77f00]/30 border-2 border-[#fcbf49]/40 flex items-center justify-center"
                >
                  <span className="text-xs text-white/80">₮</span>
                </motion.div>
                <motion.div
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, -360, -720]
                  }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "linear", delay: 1 }}
                  className="absolute bottom-28 right-16 w-10 h-10 rounded-full bg-gradient-to-br from-[#06d6a0]/30 to-[#fcbf49]/30 border-2 border-[#06d6a0]/40 flex items-center justify-center"
                >
                  <span className="text-sm text-white/80">₮</span>
                </motion.div>
              </div>

              {/* Icon with Glow */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
                className="relative w-24 h-24 mx-auto mb-6"
              >
                {/* Animated Rings */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-gradient-to-br from-[#fcbf49]/40 to-[#f77f00]/40 rounded-full blur-xl"
                ></motion.div>
                <motion.div
                  animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0, 0.2] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute inset-0 bg-gradient-to-br from-[#06d6a0]/40 to-[#fcbf49]/40 rounded-full blur-xl"
                ></motion.div>

                <div className="relative w-24 h-24 bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] rounded-full border-2 border-[#fcbf49]/50 flex items-center justify-center shadow-xl">
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Gift className="w-12 h-12 text-[#fcbf49]" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Title */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h1 className="text-white mb-3 text-lg bg-gradient-to-r from-[#fcbf49] via-[#f77f00] to-[#e63946] bg-clip-text text-transparent">
                  Refer Once, Earn for Life!
                </h1>
                <p className="text-white/80 text-lg mb-2">
                  Get lifetime earnings from your referrals
                </p>
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#06d6a0]/20 border border-[#06d6a0]/40 rounded-full backdrop-blur-xl"
                >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-4 h-4 text-[#06d6a0]" />
                  </motion.div>
                  <span className="text-[#06d6a0] text-sm">Unlimited Earning Potential</span>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Lifetime Earnings Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-[#06d6a0]/20 via-[#1a1a2e]/80 to-[#0f0f1e]/90 backdrop-blur-xl border border-[#06d6a0]/30 p-6"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#06d6a0]/10 rounded-full blur-3xl"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-[#06d6a0]/30 to-[#06d6a0]/10 rounded-2xl flex items-center justify-center border border-[#06d6a0]/40">
                <TrendingUp className="w-7 h-7 text-[#06d6a0]" />
              </div>
              <div className="flex-1">
                <h3 className="text-white mb-1">Lifetime Passive Income</h3>
                <p className="text-white/70 text-sm mb-0">
                  Earn 20% of contest profit every time your referral plays - forever!
                </p>
              </div>
            </div>
          </motion.div>

          {/* Referral Code Card - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] backdrop-blur-xl rounded-2xl p-6 border border-white/20 mb-6"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#e63946]/10 to-transparent rounded-bl-full"></div>

            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white mb-0 flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-[#e63946]" />
                  Your Referral Code
                </h3>
                <div className="px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full">
                  <span className="text-xs text-green-400">Active</span>
                </div>
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-r from-[#e63946]/10 to-[#f77f00]/10 backdrop-blur-xl rounded-xl p-5 border border-[#e63946]/30 mb-4 cursor-pointer"
              >
                <p className="text-white/60 text-xs mb-2 text-center">TAP TO COPY</p>
                <p className="text-center text-3xl text-white mb-0 tracking-wider font-mono bg-gradient-to-r from-[#fcbf49] via-[#f77f00] to-[#e63946] bg-clip-text text-transparent">
                  {referralCode}
                </p>
              </motion.div>

              <div className="grid grid-cols-2 gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopyCode}
                  className="relative overflow-hidden flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-xl transition-all border border-white/20 group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  {copied ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                      <span className="text-sm">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-5 h-5" />
                      <span className="text-sm">Copy Code</span>
                    </>
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ scale: isSharing ? 1 : 1.05 }}
                  whileTap={{ scale: isSharing ? 1 : 0.95 }}
                  onClick={handleShare}
                  disabled={isSharing}
                  className={`relative overflow-hidden flex items-center justify-center gap-2 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white px-4 py-3 rounded-xl transition-all shadow-lg shadow-[#e63946]/30 group ${isSharing ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  {isSharing ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                      <span className="text-sm relative">Generating...</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-5 h-5 relative" />
                      <span className="text-sm relative">Share Now</span>
                    </>
                  )}
                </motion.button>
              </div>

              {/* Edit Code Hint */}
              <div className="mt-4 p-3 bg-white/5 rounded-xl border border-white/10">
                <p className="text-xs text-white/60 text-center mb-0">
                  💡 Want a custom code? Edit it in your{' '}
                  <button
                    onClick={() => onNavigate('profile')}
                    className="text-[#fcbf49] hover:text-[#f77f00] underline"
                  >
                    Profile Settings
                  </button>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Automatic Activation Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="relative overflow-hidden bg-gradient-to-r from-green-500/20 via-emerald-500/15 to-green-500/20 backdrop-blur-xl rounded-2xl p-5 border-2 border-green-500/40 mb-6"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"></div>

            <div className="relative flex items-start gap-4">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="w-14 h-14 bg-gradient-to-br from-green-500/30 to-emerald-500/30 rounded-2xl flex items-center justify-center border-2 border-green-500/50 flex-shrink-0"
              >
                <CheckCircle2 className="w-7 h-7  text-green-400" />
              </motion.div>

              <div className="flex-1">
                <div className="flex items-center gap-1 mb-2">
                  <div className="text-white mb-0">✨ Instant Activation</div>
                  <div className=" bg-green-500/30 border px-1 border-green-500/50 rounded-lg md:rounded-full text-center">
                    <span className="text-xs text-green-300 ">No Approval Needed</span>
                  </div>
                </div>
                <p className="text-white/80 text-sm mb-0 leading-relaxed">
                  This function works <span className="text-green-400">automatically</span> — no need for approval or activation! Just share your referral code with your friends and start earning with us instantly.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Earnings Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-3 gap-3 mb-6"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#e63946]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <Users className="w-6 h-6 text-[#e63946] mx-auto mb-2 relative" />
              <p className="text-2xl text-white mb-1 relative">{totalReferrals}</p>
              <p className="text-xs text-gray-400 mb-0 relative">Total Friends</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#06d6a0]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <Trophy className="w-6 h-6 text-[#06d6a0] mx-auto mb-2 relative" />
              <p className="text-2xl text-[#06d6a0] mb-1 relative">{totalEarned}</p>
              <p className="text-xs text-gray-400 mb-0 relative">USDT Earned</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#fcbf49]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <Sparkles className="w-6 h-6 text-[#fcbf49] mx-auto mb-2 relative" />
              <p className="text-2xl text-[#fcbf49] mb-1 relative">{pendingRewards}</p>
              <p className="text-xs text-gray-400 mb-0 relative">Pending</p>
            </motion.div>
          </motion.div>

          {/* Earning Breakdown - Premium Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-6"
          >
            <h3 className="text-white mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-[#fcbf49]" />
              How You Earn
            </h3>

            <div className="space-y-3">
              {/* Signup Bonus */}
              <motion.div
                whileHover={{ x: 5 }}
                className="relative overflow-hidden bg-gradient-to-r from-[#e63946]/20 to-[#f77f00]/10 backdrop-blur-xl rounded-2xl p-4 border border-[#e63946]/30 group cursor-pointer"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#e63946]/20 to-transparent rounded-bl-full"></div>
                <div className="relative flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#e63946]/30 to-[#f77f00]/20 rounded-xl flex items-center justify-center border border-[#e63946]/40 flex-shrink-0 group-hover:scale-110 transition-transform">
                    <UserPlus className="w-6 h-6 text-[#e63946]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white mb-0">Signup Bonus</h4>
                      <div className="px-3 py-1 bg-[#e63946]/20 rounded-full">
                        <span className="text-[#e63946] text-xs">+10 USDT</span>
                      </div>
                    </div>
                    <p className="text-white/60 text-sm mb-0">
                      Instant reward when your friend joins using your code
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* First Deposit Reward */}
              <motion.div
                whileHover={{ x: 5 }}
                className="relative overflow-hidden bg-gradient-to-r from-[#06d6a0]/20 to-[#fcbf49]/10 backdrop-blur-xl rounded-2xl p-4 border border-[#06d6a0]/30 group cursor-pointer"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#06d6a0]/20 to-transparent rounded-bl-full"></div>
                <div className="relative flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#06d6a0]/30 to-[#fcbf49]/20 rounded-xl flex items-center justify-center border border-[#06d6a0]/40 flex-shrink-0 group-hover:scale-110 transition-transform">
                    <DollarSign className="w-6 h-6 text-[#f77f00]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white mb-0">First Deposit Reward</h4>
                      <div className="px-3 py-1 bg-[#06d6a0]/20 rounded-full border border-[#06d6a0]/30">
                        <span className="text-[#06d6a0] text-xs">Real Money</span>
                      </div>
                    </div>
                    <p className="text-white/60 text-sm mb-2">
                      Get 10% of your referral's first deposit amount
                    </p>
                    <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                      <p className="text-xs text-white/50 mb-1">Example:</p>
                      <p className="text-xs text-white/80 mb-0">Friend deposits 100 USDT → You earn <span className="text-[#fcbf49]">10 USDT</span></p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Lifetime Contest Earnings - HIGHLIGHTED */}
              <motion.div
                whileHover={{ x: 5 }}
                className="relative overflow-hidden bg-gradient-to-r from-[#06d6a0]/20 to-[#06d6a0]/5 backdrop-blur-xl rounded-2xl p-5 border-2 border-[#06d6a0]/40 group cursor-pointer"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#06d6a0]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                {/* Lifetime Badge */}
                <div className="absolute top-3 right-3 px-3 py-1 bg-gradient-to-r from-[#06d6a0] to-[#06d6a0]/80 rounded-full shadow-lg">
                  <span className="text-white text-xs flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    LIFETIME
                  </span>
                </div>

                <div className="relative flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#06d6a0]/30 to-[#06d6a0]/10 rounded-xl flex items-center justify-center border-2 border-[#06d6a0]/40 flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all">
                    <Trophy className="w-7 h-7 text-[#06d6a0]" />
                  </div>
                  <div className="flex-1">
                    <div className="mb-2">
                      <h4 className="text-white mb-1 flex items-center gap-2">
                        Contest Profit Share
                        <motion.div
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Star className="w-4 h-4 text-[#fcbf49]" />
                        </motion.div>
                      </h4>
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#06d6a0]/20 rounded-full border border-[#06d6a0]/30">
                        <span className="text-[#06d6a0] text-sm">20% of every contest profit</span>
                      </div>
                    </div>
                    <p className="text-white/70 text-sm mb-3">
                      Earn 20% commission on platform profit every time your referral plays - <span className="text-[#06d6a0]">forever!</span>
                    </p>

                    {/* Example Card */}
                    <div className="bg-[#0f0f1e]/60 rounded-xl p-3 border border-[#06d6a0]/20">
                      <p className="text-xs text-white/50 mb-2 flex items-center gap-1">
                        <Target className="w-3 h-3" />
                        Example Calculation:
                      </p>
                      <div className="space-y-1.5 text-xs">
                        <div className="flex justify-between items-center">
                          <span className="text-white/60">Contest Entry Fee:</span>
                          <span className="text-white">100 USDT</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-white/60">Prize Pool:</span>
                          <span className="text-white">190 USDT</span>
                        </div>
                        <div className="h-px bg-white/10 my-1"></div>
                        <div className="flex justify-between items-center">
                          <span className="text-white/60">Platform Profit:</span>
                          <span className="text-[#f77f00]">10 USDT</span>
                        </div>
                        <div className="flex justify-between items-center pt-1 border-t border-[#06d6a0]/20">
                          <span className="text-[#06d6a0]">Your 20% Share:</span>
                          <span className="text-[#06d6a0]">2 USDT</span>
                        </div>
                      </div>
                      <div className="mt-2 pt-2 border-t border-white/10">
                        <p className="text-xs text-white/50 mb-0">
                          💡 If your referral plays 50 contests = <span className="text-[#06d6a0]">100 USDT</span> for you!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Why Refer Section with Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] backdrop-blur-xl rounded-2xl border border-white/10 mb-6"
          >
            <div className="absolute inset-0 opacity-10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1635231152840-bad680218fbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBncm93dGglMjBwcm9maXR8ZW58MXx8fHwxNzU5OTU4NjYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Growth"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="relative p-6">
              <h3 className="text-white mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#fcbf49]" />
                Why This is Amazing
              </h3>

              <div className="space-y-3">
                {[
                  {
                    icon: TrendingUp,
                    color: 'from-[#06d6a0]/20 to-[#06d6a0]/5 border-[#06d6a0]/30',
                    iconColor: 'text-[#06d6a0]',
                    title: 'Passive Income Forever',
                    desc: 'Keep earning as long as your referral plays - no limits!'
                  },
                  {
                    icon: DollarSign,
                    color: 'from-[#fcbf49]/20 to-[#fcbf49]/5 border-[#fcbf49]/30',
                    iconColor: 'text-[#fcbf49]',
                    title: 'Multiple Revenue Streams',
                    desc: 'Signup bonus + deposit bonus + lifetime contest earnings'
                  },
                  {
                    icon: Users,
                    color: 'from-[#e63946]/20 to-[#e63946]/5 border-[#e63946]/30',
                    iconColor: 'text-[#e63946]',
                    title: 'Unlimited Referrals',
                    desc: 'No cap on how many friends you can refer - scale infinitely'
                  }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + idx * 0.1 }}
                    className={`flex items-start gap-3 bg-gradient-to-r ${item.color} backdrop-blur-xl rounded-xl p-3 border`}
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-white/10 to-white/5 rounded-lg flex items-center justify-center border border-white/10 flex-shrink-0">
                      <item.icon className={`w-5 h-5 ${item.iconColor}`} />
                    </div>
                    <div>
                      <p className="text-white text-sm mb-1">{item.title}</p>
                      <p className="text-white/60 text-xs mb-0">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Referral History */}
          {referralHistory.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] backdrop-blur-xl rounded-2xl p-5 border border-white/10 mb-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white mb-0">Your Referrals</h3>
                <button className="text-sm text-[#e63946] flex items-center gap-1 hover:gap-2 transition-all">
                  <span>View All</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                {referralHistory.map((referral, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + idx * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#e63946] to-[#f77f00] rounded-full flex items-center justify-center">
                          <span className="text-white">{referral.name.charAt(0)}</span>
                        </div>
                        {referral.status === 'completed' && (
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#06d6a0] rounded-full border-2 border-[#0f0f1e] flex items-center justify-center">
                            <CheckCircle2 className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-white text-sm mb-0">{referral.name}</p>
                        <p className="text-xs text-gray-400 mb-0">{referral.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-green-400 text-sm mb-0">+{referral.earned} USDT</p>
                      <p className={`text-xs mb-0 ${referral.status === 'completed' ? 'text-green-400' : 'text-yellow-400'
                        }`}>
                        {referral.status === 'completed' ? 'Credited' : 'Pending'}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="relative overflow-hidden bg-gradient-to-r from-[#e63946] via-[#f77f00] to-[#fcbf49] rounded-2xl p-6 text-center mb-6"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-white/20 rounded-full blur-3xl"
            />

            <div className="relative">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 mx-auto mb-3 bg-white/20 rounded-full flex items-center justify-center"
              >
                <Gift className="w-6 h-6 text-white" />
              </motion.div>
              <h3 className="text-white mb-1.5">Start Earning Today!</h3>
              <p className="text-white/90 mb-3 text-sm">
                Share your code with friends and build your passive income stream
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleShare}
                className="px-6 py-2.5 bg-white text-[#e63946] rounded-xl shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                <span className="text-sm">Share & Earn Now</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Terms Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl"
          >
            <p className="text-xs text-blue-400 mb-0 text-center leading-relaxed">
              💎 Referral rewards are instant and automatic. Your friend must complete verification for bonus activation. Minimum deposit requirement: 10 USDT.
            </p>
          </motion.div>
        </main>
      </div>
    </div>
  );
}