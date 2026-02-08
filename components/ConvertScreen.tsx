import { useState } from 'react';
import { ArrowLeft, TrendingUp, CheckCircle2, Info, AlertCircle, Trophy, Wallet, ArrowRightLeft } from 'lucide-react';
import type { Screen } from '../App'; 

interface ConvertScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function ConvertScreen({ onNavigate }: ConvertScreenProps) {
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState<'amount' | 'confirm' | 'success'>('amount');

  const availableWinnings = 2500; // Total winnings from MyAssetsScreen
  const quickAmounts = [50, 100, 500, 1000];
  const bonusPercentage = 3;

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString());
  };

  const handleMaxAmount = () => {
    setAmount(availableWinnings.toString());
  };

  const handleContinue = () => {
    if (step === 'amount' && amount) {
      setStep('confirm');
    }
  };

  const handleConfirmConversion = () => {
    // Simulate conversion processing
    setStep('success');
  };

  const handleGoBack = () => {
    if (step === 'confirm') {
      setStep('amount');
    } else {
      onNavigate('myAssets');
    }
  };

  const convertAmount = parseFloat(amount) || 0;
  const bonusAmount = (convertAmount * bonusPercentage) / 100;
  const totalReceived = convertAmount + bonusAmount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-40 left-0 w-80 h-80 bg-gradient-to-tr from-[#fcbf49]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-[#fcbf49]/15 to-[#f77f00]/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>
        
        <div className="relative flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={handleGoBack}
              className="w-11 h-11 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center border border-green-500/30 backdrop-blur-xl">
                <ArrowRightLeft className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <h1 className="text-white mb-0 text-lg">Convert Winnings</h1>
                <p className="text-white/60 mb-0 text-xs">Get +3% bonus on conversion</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2.5 bg-green-500/20 backdrop-blur-xl rounded-2xl border border-green-500/30">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-sm text-green-400">+3% Bonus</span>
          </div>
        </div>
        
        {/* Main Message */}
        <div className="relative bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-xl rounded-2xl border border-green-500/30 p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500/30 to-emerald-500/30 rounded-xl flex items-center justify-center border border-green-500/40 flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h3 className="text-white mb-1">Convert and Take 3% Extra Money in Your Deposit Wallet</h3>
              <p className="text-sm text-gray-300 mb-0">Money will be deducted from your winnings and added to your deposit balance with 3% extra bonus. A transaction record will be generated for your reference.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-8 max-w-md mx-auto">
          <div className="flex items-center gap-2 flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
              step === 'amount' ? 'bg-gradient-to-br from-green-500 to-emerald-500 border-green-500' : 
              'bg-white/10 border-white/20'
            }`}>
              <span className="text-white">1</span>
            </div>
            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className={`h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-500 ${
                step === 'confirm' || step === 'success' ? 'w-full' : 'w-0'
              }`}></div>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
              step === 'confirm' || step === 'success' ? 'bg-gradient-to-br from-green-500 to-emerald-500 border-green-500' : 
              'bg-white/10 border-white/20'
            }`}>
              <span className="text-white">2</span>
            </div>
            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className={`h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-500 ${
                step === 'success' ? 'w-full' : 'w-0'
              }`}></div>
            </div>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
            step === 'success' ? 'bg-gradient-to-br from-green-500 to-emerald-500 border-green-500' : 
            'bg-white/10 border-white/20'
          }`}>
            <span className="text-white">3</span>
          </div>
        </div>

        {/* Step 1: Enter Amount */}
        {step === 'amount' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-green-500 to-emerald-500 rounded-full"></div>
                <h2 className="text-white mb-0 text-lg">Enter Amount to Convert</h2>
              </div>

              <div className="bg-gradient-to-br from-[#fcbf49]/10 to-[#f77f00]/10 border border-[#fcbf49]/30 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Available Winnings</span>
                  <span className="text-white text-xl">{availableWinnings.toLocaleString()} USDT</span>
                </div>
              </div>

              <div className="mb-6">
                <label className="text-sm text-gray-400 mb-2 block">Conversion Amount</label>
                <div className="relative">
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white text-2xl focus:border-green-500 focus:outline-none transition-all pr-16"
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
                        ? 'bg-gradient-to-br from-green-500 to-emerald-500 border-green-500 text-white'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                    }`}
                  >
                    {value}
                  </button>
                ))}
                <button
                  onClick={handleMaxAmount}
                  className={`py-3 rounded-xl border transition-all text-center ${
                    amount === availableWinnings.toString()
                      ? 'bg-gradient-to-br from-green-500 to-emerald-500 border-green-500 text-white'
                      : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                  }`}
                >
                  MAX
                </button>
              </div>

              {amount && parseFloat(amount) >= 50 && (
                <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Conversion Amount</span>
                    <span className="text-white">{convertAmount.toLocaleString()} USDT</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Bonus ({bonusPercentage}%)</span>
                    <span className="text-green-400">+{Math.floor(bonusAmount)} USDT</span>
                  </div>
                  <div className="h-px bg-white/10 my-3"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-white">Total to Deposit Balance</span>
                    <span className="text-white text-xl">{Math.floor(totalReceived)} USDT</span>
                  </div>
                </div>
              )}

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-400 mb-1">How Conversion Works</p>
                  <div className="space-y-1 text-xs text-gray-400">
                    <p className="mb-0">• Amount will be deducted from your winnings balance</p>
                    <p className="mb-0">• You will receive the amount + 3% bonus in deposit wallet</p>
                    <p className="mb-0">• Transaction will be recorded in your transaction history</p>
                    <p className="mb-0">• Minimum conversion amount is 50 USDT</p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleContinue}
              disabled={!amount || parseFloat(amount) < 50 || parseFloat(amount) > availableWinnings}
              className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-center rounded-xl hover:shadow-lg hover:shadow-green-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Confirm Conversion */}
        {step === 'confirm' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-green-500 to-emerald-500 rounded-full"></div>
                <h2 className="text-white mb-0">Confirm Conversion</h2>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 rounded-lg flex items-center justify-center border border-[#fcbf49]/30">
                      <Trophy className="w-5 h-5 text-[#fcbf49]" />
                    </div>
                    <span className="text-gray-400">From Winnings</span>
                  </div>
                  <span className="text-white">-{convertAmount.toLocaleString()} USDT</span>
                </div>

                <div className="flex items-center justify-center py-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full flex items-center justify-center border border-green-500/30">
                    <ArrowRightLeft className="w-5 h-5 text-green-400" />
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center border border-blue-500/30">
                      <Wallet className="w-5 h-5 text-blue-400" />
                    </div>
                    <span className="text-gray-400">To Deposit Balance</span>
                  </div>
                  <span className="text-white">+{Math.floor(totalReceived)} USDT</span>
                </div>

                <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                    <span className="text-sm text-green-400">Conversion Breakdown</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">Conversion Amount</span>
                      <span className="text-white">{convertAmount.toLocaleString()} USDT</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">Bonus (3%)</span>
                      <span className="text-green-400">+{Math.floor(bonusAmount)} USDT</span>
                    </div>
                    <div className="h-px bg-white/10 my-2"></div>
                    <div className="flex items-center justify-between">
                      <span className="text-white">Total Added to Deposit</span>
                      <span className="text-white text-xl">{Math.floor(totalReceived)} USDT</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-amber-400 mb-1">Confirm Conversion Details</p>
                  <div className="space-y-1 text-xs text-gray-400">
                    <p className="mb-0">• {convertAmount.toLocaleString()} USDT will be deducted from your winnings</p>
                    <p className="mb-0">• {Math.floor(totalReceived)} USDT (including 3% bonus) will be added to deposit</p>
                    <p className="mb-0">• A transaction record will be generated</p>
                    <p className="mb-0">• This action cannot be reversed once confirmed</p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleConfirmConversion}
              className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-center rounded-xl hover:shadow-lg hover:shadow-green-500/30 transition-all"
            >
              Confirm Conversion
            </button>
          </div>
        )}

        {/* Step 3: Success */}
        {step === 'success' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full flex items-center justify-center border border-green-500/30 mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-400" />
              </div>
              <h2 className="text-white mb-3 text-lg">Conversion Successful!</h2>
              <p className="text-gray-400 mb-6 text-xs">Your winnings have been converted to deposit balance with 3% bonus</p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-gray-400">Deducted from Winnings</span>
                  <span className="text-white">-{convertAmount.toLocaleString()} USDT</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-gray-400">Bonus Earned (3%)</span>
                  <span className="text-green-400">+{Math.floor(bonusAmount)} USDT</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl border border-green-500/30">
                  <span className="text-white">Added to Deposit</span>
                  <span className="text-white text-xl">+{Math.floor(totalReceived)} USDT</span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/30 rounded-xl p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div className="text-left">
                    <p className="text-sm text-blue-400 mb-1">Transaction Generated</p>
                    <p className="text-xs text-gray-400 mb-0">This conversion has been recorded in your transaction history. You can now use this balance to join contests and win more!</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => onNavigate('home')}
                  className="py-4 bg-white/10 text-white text-center rounded-xl hover:bg-white/20 transition-all border border-white/10"
                >
                  Browse Contests
                </button>
                <button
                  onClick={() => onNavigate('myAssets')}
                  className="py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-center rounded-xl hover:shadow-lg hover:shadow-green-500/30 transition-all"
                >
                  View My Assets
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}