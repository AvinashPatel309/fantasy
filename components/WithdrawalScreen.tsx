import { ArrowLeft, Wallet, Shield, CheckCircle2, Info, AlertCircle, Copy, Check, Mail, Edit2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { Screen } from '../App'; 

interface WithdrawalScreenProps {
  onNavigate: (screen: Screen) => void;
}

interface VerifiedAddresses {
  'usdt-bep20'?: string;
  'usdt-trc20'?: string;
}

export function WithdrawalScreen({ onNavigate }: WithdrawalScreenProps) {
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [step, setStep] = useState<'amount' | 'method' | 'details' | 'confirm' | 'success'>('amount');
  const [copied, setCopied] = useState(false);
  const [verifiedAddresses, setVerifiedAddresses] = useState<VerifiedAddresses>({});
  const [isAddressVerified, setIsAddressVerified] = useState(false);
  const [isChangingAddress, setIsChangingAddress] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  const availableBalance = 2500; // Total winnings from MyAssetsScreen
  const quickAmounts = [100, 500, 1000, 2000];

  const withdrawalMethods = [
    {
      id: 'usdt-bep20',
      name: 'USDT (BEP20)',
      icon: Wallet,
      fee: '2%',
      processingTime: 'Within 24 hours',
      color: 'from-green-500/20 to-emerald-500/20',
      iconColor: 'text-green-400',
      borderColor: 'border-green-500/30',
      recommended: true,
      requiresAddress: true
    },
    {
      id: 'usdt-trc20',
      name: 'USDT (TRC20)',
      icon: Wallet,
      fee: '2%',
      processingTime: 'Within 24 hours',
      color: 'from-green-500/20 to-emerald-500/20',
      iconColor: 'text-green-400',
      borderColor: 'border-green-500/30',
      recommended: false,
      requiresAddress: true
    }
  ];

  // Load verified addresses from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('verifiedWithdrawalAddresses');
    if (saved) {
      setVerifiedAddresses(JSON.parse(saved));
    }
  }, []);

  // Timer for OTP resend
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  // Check if current method has verified address
  useEffect(() => {
    if (selectedMethod && verifiedAddresses[selectedMethod as keyof VerifiedAddresses]) {
      setIsAddressVerified(true);
      setWalletAddress(verifiedAddresses[selectedMethod as keyof VerifiedAddresses] || '');
    } else {
      setIsAddressVerified(false);
    }
  }, [selectedMethod, verifiedAddresses]);

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString());
  };

  const handleMaxAmount = () => {
    setAmount(availableBalance.toString());
  };

  const handleSendOTP = () => {
    // Simulate sending OTP to email
    setOtpSent(true);
    setResendTimer(60); // 60 seconds cooldown
    // In production, this would call an API to send OTP to user's email
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerifyOTP = () => {
    const otpCode = otp.join('');
    // In production, verify OTP with backend
    // For demo, accept any 6-digit code
    if (otpCode.length === 6) {
      // Save verified address to localStorage
      const updatedAddresses = {
        ...verifiedAddresses,
        [selectedMethod]: walletAddress
      };
      setVerifiedAddresses(updatedAddresses);
      localStorage.setItem('verifiedWithdrawalAddresses', JSON.stringify(updatedAddresses));
      setIsAddressVerified(true);
      setIsChangingAddress(false);
      setStep('confirm');
    }
  };

  const handleChangeAddress = () => {
    setIsChangingAddress(true);
    setWalletAddress('');
    setIsAddressVerified(false);
    setOtp(['', '', '', '', '', '']);
    setOtpSent(false);
  };

  const handleContinue = () => {
    if (step === 'amount' && amount) {
      setStep('method');
    } else if (step === 'method' && selectedMethod) {
      setStep('details');
    } else if (step === 'details') {
      if (walletAddress) {
        // Check if address is already verified
        if (isAddressVerified && !isChangingAddress) {
          setStep('confirm');
        } else if (otpSent && isOtpComplete) {
          // OTP entered, verify it
          handleVerifyOTP();
        }
      }
    }
  };

  const handleConfirmWithdrawal = () => {
    // Simulate withdrawal processing
    setStep('success');
  };

  const handleGoBack = () => {
    if (step === 'method') {
      setStep('amount');
    } else if (step === 'details') {
      setStep('method');
      setIsChangingAddress(false);
      setOtpSent(false);
      setOtp(['', '', '', '', '', '']);
    } else if (step === 'confirm') {
      setStep('details');
    } else {
      onNavigate('myAssets');
    }
  };

  const handleCopyAddress = () => {
    const demoAddress = 'TXYZabcd1234567890ABCDEFGHIJKLMNOPQRS';
    navigator.clipboard.writeText(demoAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const selectedMethodData = withdrawalMethods.find(m => m.id === selectedMethod);
  const withdrawalAmount = parseFloat(amount) || 0;
  const fee = withdrawalAmount * 0.02; // 2% network fee
  const totalAmount = withdrawalAmount - fee;
  const isOtpComplete = otp.every(digit => digit !== '');

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-40 left-0 w-80 h-80 bg-gradient-to-tr from-[#f77f00]/10 to-[#fcbf49]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-[#f77f00]/15 to-[#fcbf49]/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>
        
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handleGoBack}
              className="w-11 h-11 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-2xl flex items-center justify-center border border-[#e63946]/30 backdrop-blur-xl">
                <Wallet className="w-5 h-5 text-[#e63946]" />
              </div>
              <div>
                <h1 className="text-white mb-0 text-lg">Withdraw Funds</h1>
                <p className="text-white/60 mb-0 text-xs">Transfer USDT from your winnings</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2.5 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">
            <Shield className="w-4 h-4 text-green-400" />
            <span className="text-sm text-white/80">Secure Transfer</span>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2 flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
              step === 'amount' ? 'bg-gradient-to-br from-[#e63946] to-[#f77f00] border-[#e63946]' : 
              'bg-white/10 border-white/20'
            }`}>
              <span className="text-white">1</span>
            </div>
            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className={`h-full bg-gradient-to-r from-[#e63946] to-[#f77f00] transition-all duration-500 ${
                step === 'method' || step === 'details' || step === 'confirm' || step === 'success' ? 'w-full' : 'w-0'
              }`}></div>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
              step === 'method' || step === 'details' || step === 'confirm' || step === 'success' ? 'bg-gradient-to-br from-[#e63946] to-[#f77f00] border-[#e63946]' : 
              'bg-white/10 border-white/20'
            }`}>
              <span className="text-white">2</span>
            </div>
            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className={`h-full bg-gradient-to-r from-[#e63946] to-[#f77f00] transition-all duration-500 ${
                step === 'details' || step === 'confirm' || step === 'success' ? 'w-full' : 'w-0'
              }`}></div>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
              step === 'details' || step === 'confirm' || step === 'success' ? 'bg-gradient-to-br from-[#e63946] to-[#f77f00] border-[#e63946]' : 
              'bg-white/10 border-white/20'
            }`}>
              <span className="text-white">3</span>
            </div>
            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className={`h-full bg-gradient-to-r from-[#e63946] to-[#f77f00] transition-all duration-500 ${
                step === 'confirm' || step === 'success' ? 'w-full' : 'w-0'
              }`}></div>
            </div>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
            step === 'confirm' || step === 'success' ? 'bg-gradient-to-br from-[#e63946] to-[#f77f00] border-[#e63946]' : 
            'bg-white/10 border-white/20'
          }`}>
            <span className="text-white">4</span>
          </div>
        </div>

        {/* Step 1: Enter Amount */}
        {step === 'amount' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
                <h2 className="text-white mb-0 text-lg">Enter Amount</h2>
              </div>

              <div className="bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 border border-[#e63946]/30 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Available Balance</span>
                  <span className="text-white text-xl">{availableBalance.toLocaleString()} USDT</span>
                </div>
              </div>

              <div className="mb-6">
                <label className="text-sm text-gray-400 mb-2 block">Withdrawal Amount</label>
                <div className="relative">
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white text-2xl focus:border-[#e63946] focus:outline-none transition-all pr-16"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">USDT</span>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-3 mb-6">
                {quickAmounts.map((value) => (
                  <button
                    key={value}
                    onClick={() => handleQuickAmount(value)}
                    className={`py-3 rounded-xl border transition-all text-center ${
                      amount === value.toString()
                        ? 'bg-gradient-to-br from-[#e63946] to-[#f77f00] border-[#e63946] text-white'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                    }`}
                  >
                    {value}
                  </button>
                ))}
                <button
                  onClick={handleMaxAmount}
                  className={`py-3 rounded-xl border transition-all text-center ${
                    amount === availableBalance.toString()
                      ? 'bg-gradient-to-br from-[#e63946] to-[#f77f00] border-[#e63946] text-white'
                      : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                  }`}
                >
                  MAX
                </button>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 flex items-start gap-3 mb-4">
                <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-400 mb-1">Minimum Withdrawal & Network Fee</p>
                  <p className="text-xs text-gray-400 mb-0">The minimum withdrawal amount is 5 USDT. A 2% network fee will be deducted from your withdrawal amount.</p>
                </div>
              </div>

              {/* Withdrawal Information */}
              <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-green-400 mb-2">Winnings Balance Only</p>
                    <p className="text-xs text-gray-400 mb-0">
                      Only your <span className="text-white">Winnings Balance</span> can be withdrawn. 
                      Deposit and Bonus balances cannot be withdrawn and can only be used to join contests.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleContinue}
              disabled={!amount || parseFloat(amount) < 5 || parseFloat(amount) > availableBalance}
              className="w-full py-4 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white text-center rounded-xl hover:shadow-lg hover:shadow-[#e63946]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Select Withdrawal Method */}
        {step === 'method' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
                <h2 className="text-white mb-0 text-lg">Select Withdrawal Method</h2>
              </div>

              <div className="space-y-3">
                {withdrawalMethods.map((method) => {
                  const Icon = method.icon;
                  const hasVerifiedAddress = verifiedAddresses[method.id as keyof VerifiedAddresses];
                  
                  return (
                    <button
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`w-full p-4 rounded-xl border transition-all text-left ${
                        selectedMethod === method.id
                          ? 'bg-white/10 border-[#e63946]'
                          : 'bg-white/5 border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${method.color} rounded-xl flex items-center justify-center border ${method.borderColor}`}>
                          <Icon className={`w-6 h-6 ${method.iconColor}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-white mb-0">{method.name}</p>
                            {method.recommended && (
                              <span className="px-2 py-0.5 bg-green-500/20 border border-green-500/30 rounded-full text-xs text-green-400">
                                Recommended
                              </span>
                            )}
                            {hasVerifiedAddress && (
                              <span className="px-2 py-0.5 bg-blue-500/20 border border-blue-500/30 rounded-full text-xs text-blue-400 flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" />
                                Verified
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-4">
                            <p className="text-xs text-gray-400 mb-0">Network Fee: {method.fee}</p>
                            <p className="text-xs text-gray-400 mb-0">• {method.processingTime}</p>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedMethod === method.id ? 'border-[#e63946]' : 'border-white/20'
                        }`}>
                          {selectedMethod === method.id && (
                            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#e63946] to-[#f77f00]"></div>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={handleContinue}
              disabled={!selectedMethod}
              className="w-full py-4 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white text-center rounded-xl hover:shadow-lg hover:shadow-[#e63946]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 3: Enter Details / Wallet Address */}
        {step === 'details' && selectedMethodData && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
                <h2 className="text-white mb-0 text-lg">Wallet Address</h2>
              </div>

              <div className="space-y-4">
                {isAddressVerified && !isChangingAddress ? (
                  // Show verified address (read-only)
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm text-gray-400">Verified Wallet Address</label>
                      <button
                        onClick={handleChangeAddress}
                        className="flex items-center gap-1 text-xs text-[#e63946] hover:text-[#f77f00] transition-colors"
                      >
                        <Edit2 className="w-3 h-3" />
                        Change Address
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type="text"
                        value={walletAddress}
                        readOnly
                        className="w-full bg-white/5 border border-green-500/30 rounded-xl px-4 py-3 text-white focus:outline-none cursor-not-allowed"
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 px-2 py-1 bg-green-500/20 border border-green-500/30 rounded-lg">
                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                        <span className="text-xs text-green-400">Verified</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Show editable address input with OTP verification
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-gray-400 mb-2 block">
                        {isChangingAddress ? 'New Wallet Address' : 'Wallet Address'}
                      </label>
                      <input
                        type="text"
                        value={walletAddress}
                        onChange={(e) => setWalletAddress(e.target.value)}
                        placeholder={`Enter your ${selectedMethodData.name} address`}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#e63946] focus:outline-none transition-all"
                        disabled={otpSent}
                      />
                    </div>

                    {!otpSent ? (
                      <button
                        onClick={handleSendOTP}
                        disabled={!walletAddress}
                        className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <Mail className="w-4 h-4" />
                        Send OTP to Email
                      </button>
                    ) : (
                      <div className="space-y-4 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-xl p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center border border-blue-500/30">
                              <Mail className="w-4 h-4 text-blue-400" />
                            </div>
                            <div>
                              <p className="text-sm text-white mb-0">OTP Sent</p>
                              <p className="text-xs text-gray-400 mb-0">Check your email</p>
                            </div>
                          </div>
                          {resendTimer > 0 ? (
                            <span className="text-xs text-gray-500">Resend in {resendTimer}s</span>
                          ) : (
                            <button
                              onClick={handleSendOTP}
                              className="text-xs text-[#e63946] hover:text-[#f77f00] transition-colors"
                            >
                              Resend OTP
                            </button>
                          )}
                        </div>

                        <div className="bg-blue-500/10 border border-blue-400/20 rounded-lg p-2.5">
                          <p className="text-xs text-blue-300 mb-0 text-center">
                            <Info className="w-3 h-3 inline mr-1 mb-0.5" />
                            Please check your spam or other folders if you don't see the email
                          </p>
                        </div>

                        <div>
                          <label className="text-xs text-gray-400 mb-2 block text-center">Enter 6-Digit OTP</label>
                          <div className="flex items-center justify-center gap-2">
                            {otp.map((digit, index) => (
                              <input
                                key={index}
                                id={`otp-${index}`}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleOtpChange(index, e.target.value)}
                                onKeyDown={(e) => handleOtpKeyDown(index, e)}
                                className="w-10 h-12 bg-white/5 border border-white/10 rounded-lg text-white text-center focus:border-[#e63946] focus:outline-none transition-all"
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {(!isAddressVerified || isChangingAddress) && !otpSent && (
                  <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-amber-400 mb-1">Important</p>
                      <p className="text-xs text-gray-400 mb-0">
                        {isChangingAddress 
                          ? 'Changing your wallet address requires OTP verification. Click "Send OTP" to receive a verification code via email.'
                          : 'This address will be verified via OTP. Click "Send OTP" to receive a verification code via email. Once verified, it will be saved for future withdrawals.'}
                      </p>
                    </div>
                  </div>
                )}

                {isAddressVerified && !isChangingAddress && (
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-blue-400 mb-1">Verified Address</p>
                      <p className="text-xs text-gray-400 mb-0">This address has been verified and will be used for this withdrawal. Click "Change Address" to use a different wallet.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={handleContinue}
              disabled={isAddressVerified && !isChangingAddress ? !walletAddress : !isOtpComplete}
              className="w-full py-4 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white text-center rounded-xl hover:shadow-lg hover:shadow-[#e63946]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {otpSent && !isAddressVerified ? 'Verify & Continue' : 'Continue'}
            </button>
          </div>
        )}



        {/* Step 4: Confirm Withdrawal */}
        {step === 'confirm' && selectedMethodData && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
                <h2 className="text-white mb-0 text-lg">Confirm Withdrawal</h2>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-gray-400">Withdrawal Amount</span>
                  <span className="text-white">{withdrawalAmount.toLocaleString()} USDT</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-gray-400">Withdrawal Method</span>
                  <span className="text-white">{selectedMethodData.name}</span>
                </div>
                <div className="p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Wallet Address</span>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      <span className="text-xs text-green-400">Verified</span>
                    </div>
                  </div>
                  <span className="text-white text-sm break-all">{walletAddress}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-gray-400">Network Fee (2%)</span>
                  <span className="text-white">{Math.floor(fee)} USDT</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white">You Will Receive</span>
                  <span className="text-white text-xl">{Math.floor(totalAmount)} USDT</span>
                </div>
              </div>

              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-amber-400 mb-1">Important Notice</p>
                  <p className="text-xs text-gray-400 mb-0">Please verify all details carefully. A 2% network fee has been deducted. Withdrawal requests cannot be cancelled once confirmed. Processing time: {selectedMethodData.processingTime}</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleConfirmWithdrawal}
              className="w-full py-4 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white text-center rounded-xl hover:shadow-lg hover:shadow-[#e63946]/30 transition-all"
            >
              Confirm Withdrawal
            </button>
          </div>
        )}

        {/* Step 5: Success */}
        {step === 'success' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full flex items-center justify-center border border-green-500/30 mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-400" />
              </div>
              <h2 className="text-white mb-3 text-lg">Withdrawal Initiated!</h2>
              <p className="text-gray-400 mb-6 text-xs">Your withdrawal request has been submitted successfully</p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-gray-400">Amount</span>
                  <span className="text-white">{Math.floor(totalAmount)} USDT</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-gray-400">Transaction ID</span>
                  <div className="flex items-center gap-2">
                    <span className="text-white text-sm">TXN{Date.now().toString().slice(-8)}</span>
                    <button
                      onClick={handleCopyAddress}
                      className="p-1 hover:bg-white/10 rounded transition-all"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-gray-400">Status</span>
                  <span className="text-amber-400">Processing</span>
                </div>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-6">
                <p className="text-sm text-blue-400 mb-0">Your funds will be transferred within {selectedMethodData?.processingTime}. You'll receive a notification once the transfer is completed.</p>
              </div>

              <button
                onClick={() => onNavigate('myAssets')}
                className="w-full py-4 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white text-center rounded-xl hover:shadow-lg hover:shadow-[#e63946]/30 transition-all"
              >
                Back to My Assets
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}