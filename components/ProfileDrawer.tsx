import { useState, useEffect } from 'react';
import { X, Wallet, Trophy, User, Star, Gift, Edit, Award, TrendingUp, ArrowRight, HelpCircle, Settings, LogOut, ShieldCheck, CheckCircle2, Clock } from 'lucide-react';
import { useGetProfile } from "../src/services/user.service";
import { useWalletDetails } from "../src/services/payment.service";
import { toast } from 'sonner';

interface ProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToProfile: () => void;
  onNavigateToAssets: () => void;
  onNavigateToSupport: () => void;
  onNavigateToSettings: () => void;
  onNavigateToVerification: () => void;
  onNavigateToDeposit: () => void;
  onLogout: () => void;
}

export function ProfileDrawer({ isOpen, onClose, onNavigateToProfile, onNavigateToAssets, onNavigateToSupport, onNavigateToSettings, onNavigateToVerification, onNavigateToDeposit, onLogout }: ProfileDrawerProps) {
  const { mutateAsync: fetchProfile } = useGetProfile();
  const { data, isLoading, isError } = useWalletDetails();
  const [totalAssets, setTotalAssets] = useState(0);
   const [totalWinnings, setTotalWinnings] = useState(0);
   const [totalJoinedContest, setTotalJoinedContest] = useState(0);
   const [totalAmountWon, setTotalAmountWon] = useState(0);
   const [totalWonContest, setTotalWonContest] = useState(0);
   const [winRate, setWinRate] = useState(0);

   useEffect(() => {
       if (data && data.length > 0) {
         const wallet = data[0];
         setTotalAssets(wallet.totalamount);
         setTotalWinnings(wallet.winning);
         setTotalJoinedContest(wallet.totaljoinedcontest);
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
   

  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    mobile: '',
    team: 'Team Champions',
    image: '',
    referralCode: '',
  });

  // Fetch profile when drawer opens
  useEffect(() => {
    if (isOpen) {
      fetchProfile()
        .then((data) => {
          setProfileData({
            name: data.data.name || '',
            email: data.data.email || '',
            mobile: data.data.mobile || '',
            team: data.data.team || 'Team Champions',
            image: data.data.image || '',
            referralCode: data.data.referralCode || '',
          });
        })
        .catch((err) => console.error('Profile fetch failed', err));
    }
  }, [isOpen]);

  // Get verification status
  const savedVerification = localStorage.getItem('userVerification');
  const verificationData = savedVerification ? JSON.parse(savedVerification) : null;
  const verificationStatus = verificationData?.overallStatus || 'not_started';

  return (
    <div className="fixed inset-0 z-50 animate-fade-in">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* Drawer */}
      <div className="absolute left-0 top-0 bottom-0 w-full max-w-md bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] shadow-2xl animate-slide-in-right overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-20 right-0 w-64 h-64 bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 left-0 w-56 h-56 bg-gradient-to-tr from-[#fcbf49]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

        {/* Scrollable Content */}
        <div className="relative h-full overflow-y-auto scrollbar-hide">
          {/* Header */}
          <div className="sticky top-0 z-20 bg-gradient-to-b from-[#1a1a2e] to-[#1a1a2e]/90 backdrop-blur-xl border-b border-white/10 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-[#e63946] via-[#f77f00] to-[#fcbf49] rounded-full"></div>
                <h2 className="text-white mb-0 text-lg">My Profile</h2>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:rotate-90 duration-300"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Profile Avatar Section */}
          <div className="px-6 pt-6">
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 relative overflow-hidden group">
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#e63946]/10 via-transparent to-[#f77f00]/10 opacity-50 group-hover:opacity-70 transition-opacity"></div>

              <div className="relative flex flex-col items-center">
                {/* Avatar */}
                <div className="relative mb-4">
                  {/* Animated Ring */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#e63946] via-[#f77f00] to-[#fcbf49] rounded-full animate-pulse"></div>
                  <div className="relative m-1 w-24 h-24 bg-gradient-to-br from-white to-gray-100 rounded-full flex items-center justify-center shadow-2xl overflow-hidden">
                    {profileData.image ? (
                      <img
                        src={profileData.image}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-12 h-12 text-[#e63946]" />
                    )}
                  </div>
                  {/* Online Status */}
                  <div className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 rounded-full border-3 border-[#1a1a2e] shadow-lg"></div>
                </div>

                {/* User Info */}
                <div className="text-center mb-4">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <h3 className="text-white mb-0">{profileData.name}</h3>
                    <div className="px-2 py-1 bg-gradient-to-r from-[#fcbf49]/20 to-[#f77f00]/20 rounded-lg border border-[#fcbf49]/30">
                      <Star className="w-3 h-3 text-[#fcbf49] inline" />
                      <span className="text-xs text-[#fcbf49] ml-1">Pro Player</span>
                    </div>
                  </div>
                  <p className="text-white/60 text-sm mb-3">{profileData.team}</p>

                  {/* Quick Stats */}
                  <div className="flex items-center justify-center gap-4">
                    <div className="flex items-center gap-1">
                      <Trophy className="w-4 h-4 text-[#fcbf49]" />
                      <span className="text-sm text-white/80">{totalWonContest.toLocaleString()} Wins</span>
                    </div>
                    <div className="w-1 h-1 bg-white/30 rounded-full"></div>
                    <div className="flex items-center gap-1">
                      <Award className="w-4 h-4 text-purple-400" />
                      <span className="text-sm text-white/80">Rank #127</span>
                    </div>
                  </div>
                </div>

                {/* Edit/Save Button */}
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToProfile();
                  }}
                  className="w-full px-4 py-2.5 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white rounded-xl hover:from-[#f77f00] hover:to-[#fcbf49] transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              </div>
            </div>
          </div>

          {/* Wallet Balance Card */}
          <div className="px-6 pt-4">
            <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-4 overflow-hidden group hover:border-green-500/30 transition-all">
              {/* Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-emerald-500/10 opacity-50 group-hover:opacity-70 transition-opacity"></div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/20 rounded-full blur-3xl"></div>

              <div className="relative flex items-center justify-between gap-3">
                {/* Wallet Icon & Info */}
                <div className="flex items-center gap-3 flex-1">
                  <div className="relative flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl blur opacity-50"></div>
                    <div className="relative w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Wallet className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-xs text-gray-400 mb-0">Total Balance</p>
                      <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                      <p className="text-xs text-green-400 mb-0">Available</p>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <p className="text-2xl text-white mb-0">{totalAssets.toLocaleString()} USDT</p>
                      <div className="px-2 py-0.5 bg-green-500/20 rounded-full border border-green-500/30">
                        <span className="text-xs text-green-400">+500</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Add Cash Button */}
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToDeposit();
                  }}
                  className="flex-shrink-0 relative px-4 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-500 hover:to-emerald-500 transition-all shadow-lg shadow-green-600/30 hover:shadow-green-600/50 hover:scale-105 active:scale-95 overflow-hidden group/btn"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
                  <span className="relative text-sm">Deposit</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="px-6 pt-4">
            <div className="grid grid-cols-2 gap-3">
              {/* Go to My Assets Button */}
              <button
                onClick={() => {
                  onClose();
                  onNavigateToAssets();
                }}
                className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 group hover:border-[#fcbf49]/30 transition-all overflow-hidden hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#fcbf49]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative flex flex-col items-center text-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 rounded-xl flex items-center justify-center border border-[#fcbf49]/30">
                    <Trophy className="w-5 h-5 text-[#fcbf49]" />
                  </div>
                  <div>
                    <p className="text-sm text-white mb-0">My Assets</p>
                    <p className="text-xs text-gray-400 mb-0">View winnings</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#fcbf49] group-hover:translate-x-1 transition-all" />
                </div>
              </button>

              {/* Quick Support Button */}
              <button
                onClick={() => {
                  onClose();
                  onNavigateToSupport();
                }}
                className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 group hover:border-blue-500/30 transition-all overflow-hidden hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative flex flex-col items-center text-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-xl flex items-center justify-center border border-blue-500/30">
                    <HelpCircle className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-white mb-0">Quick Support</p>
                    <p className="text-xs text-gray-400 mb-0">Get help now</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                </div>
              </button>
            </div>
          </div>

          {/* Performance Stats */}
          <div className="px-6 pt-4 pb-8">
            <div className="grid grid-cols-3 gap-3">
              <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center overflow-hidden group hover:border-[#e63946]/30 transition-all">
                <div className="absolute inset-0 bg-gradient-to-br from-[#e63946]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative">
                  <Trophy className="w-6 h-6 text-[#e63946] mx-auto mb-2" />
                  <p className="text-xs text-gray-400 mb-1">Contests</p>
                  <p className="text-white mb-0">{totalJoinedContest.toLocaleString()}</p>
                </div>
              </div>
              <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center overflow-hidden group hover:border-[#fcbf49]/30 transition-all">
                <div className="absolute inset-0 bg-gradient-to-br from-[#fcbf49]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative">
                  <TrendingUp className="w-6 h-6 text-[#fcbf49] mx-auto mb-2" />
                  <p className="text-xs text-gray-400 mb-1">Win Rate</p>
                  <p className="text-white mb-0">{winRate.toLocaleString()}</p>
                </div>
              </div>
              <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center overflow-hidden group hover:border-green-500/30 transition-all">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative">
                  <Gift className="w-6 h-6 text-green-400 mx-auto mb-2" />
                  <p className="text-xs text-gray-400 mb-1">Earnings</p>
                  <p className="text-white mb-0">{totalWinnings.toLocaleString()} USDT</p>
                </div>
              </div>
            </div>
          </div>

          {/* Settings & Logout Section */}
          <div className="px-6 pt-4">
            {/* Account Verification Button - Full Width */}
            <button
              onClick={() => {
                onClose();
                onNavigateToVerification();
              }}
              className="relative w-full bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 group hover:border-green-500/30 transition-all overflow-hidden hover:scale-105 active:scale-95 mb-3"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 bg-gradient-to-br rounded-xl flex items-center justify-center border ${verificationStatus === 'approved'
                    ? 'from-green-500/20 to-emerald-500/20 border-green-500/30'
                    : verificationStatus === 'pending'
                      ? 'from-yellow-500/20 to-orange-500/20 border-yellow-500/30'
                      : 'from-gray-500/20 to-gray-600/20 border-gray-500/30'
                    }`}>
                    <ShieldCheck className={`w-5 h-5 ${verificationStatus === 'approved'
                      ? 'text-green-400'
                      : verificationStatus === 'pending'
                        ? 'text-yellow-400'
                        : 'text-gray-400'
                      }`} />
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-white mb-0">Account Verification</p>
                      {verificationStatus === 'approved' && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mb-0">
                      {verificationStatus === 'approved'
                        ? 'Verified'
                        : verificationStatus === 'pending'
                          ? 'Under Review'
                          : 'Verify your identity'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {verificationStatus === 'not_started' && (
                    <div className="px-2 py-1 bg-[#e63946]/20 border border-[#e63946]/30 rounded-lg">
                      <span className="text-xs text-[#e63946]">Required</span>
                    </div>
                  )}
                  {verificationStatus === 'pending' && (
                    <Clock className="w-4 h-4 text-yellow-400" />
                  )}
                  {verificationStatus === 'approved' && (
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                  )}
                  <ArrowRight className={`w-4 h-4 group-hover:translate-x-1 transition-all ${verificationStatus === 'approved'
                    ? 'text-green-400'
                    : verificationStatus === 'pending'
                      ? 'text-yellow-400'
                      : 'text-gray-400'
                    }`} />
                </div>
              </div>
            </button>

            <div className="grid grid-cols-2 gap-3">
              {/* Settings Button */}
              <button
                onClick={() => {
                  onClose();
                  onNavigateToSettings();
                }}
                className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 group hover:border-purple-500/30 transition-all overflow-hidden hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative flex flex-col items-center text-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-xl flex items-center justify-center border border-purple-500/30">
                    <Settings className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-white mb-0">Settings</p>
                    <p className="text-xs text-gray-400 mb-0">Preferences</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                </div>
              </button>

              {/* Logout Button */}
              <button
                onClick={() => {
                  onClose();
                  onLogout();
                }}
                className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 group hover:border-red-500/30 transition-all overflow-hidden hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative flex flex-col items-center text-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-xl flex items-center justify-center border border-red-500/30">
                    <LogOut className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <p className="text-sm text-white mb-0">Logout</p>
                    <p className="text-xs text-gray-400 mb-0">Sign out</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-red-400 group-hover:translate-x-1 transition-all" />
                </div>
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 pb-6 pt-4">
            <div className="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 p-4 text-center">
              <p className="text-xs text-gray-400 mb-0">
                Fantasy11 Premium • v1.0.0
              </p>
              <p className="text-xs text-gray-500 mb-0 mt-1">
                © 2025 All rights reserved
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}