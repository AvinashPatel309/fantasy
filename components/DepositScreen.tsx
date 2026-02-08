import { useState } from 'react';
import { ArrowLeft, Wallet, Shield, CheckCircle2, Info, AlertCircle, Copy, Download, Check } from 'lucide-react';
import { toast } from 'sonner';
import type { Screen } from '../App'; 

interface DepositScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function DepositScreen({ onNavigate }: DepositScreenProps) {
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('');
  const [step, setStep] = useState<'amount' | 'method' | 'deposit' | 'submitProof' | 'success'>('amount');
  const [copied, setCopied] = useState(false);
  
  // Transaction proof form state
  const [txHash, setTxHash] = useState('');
  const [sentAmount, setSentAmount] = useState('');
  const [paymentDate, setPaymentDate] = useState('');
  const [paymentTime, setPaymentTime] = useState('');
  const [referenceNumber, setReferenceNumber] = useState('');

  const quickAmounts = [100, 500, 1000, 2000, 5000, 10000];

  const paymentMethods = [
    {
      id: 'usdt-bep20',
      name: 'USDT (BEP-20)',
      icon: Wallet,
      fee: '0%',
      processingTime: 'Up to 4 hours',
      color: 'from-green-500/20 to-emerald-500/20',
      iconColor: 'text-green-400',
      borderColor: 'border-green-500/30',
      recommended: true,
      network: 'Binance Smart Chain (BSC)',
      address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb1'
    },
    {
      id: 'usdt-trc20',
      name: 'USDT (TRC-20)',
      icon: Wallet,
      fee: '0%',
      processingTime: 'Up to 4 hours',
      color: 'from-teal-500/20 to-cyan-500/20',
      iconColor: 'text-teal-400',
      borderColor: 'border-teal-500/30',
      recommended: false,
      network: 'Tron Network (TRX)',
      address: 'TXYZqSjvQBfG5h3N9Km8a7bC3dE2fG1hIj'
    },
    {
      id: 'btc',
      name: 'Bitcoin (BTC)',
      icon: Wallet,
      fee: '0%',
      processingTime: 'Up to 4 hours',
      color: 'from-orange-500/20 to-amber-500/20',
      iconColor: 'text-orange-400',
      borderColor: 'border-orange-500/30',
      recommended: false,
      network: 'Bitcoin Network',
      address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh'
    },
    {
      id: 'eth',
      name: 'Ethereum (ETH)',
      icon: Wallet,
      fee: '0%',
      processingTime: 'Up to 4 hours',
      color: 'from-blue-500/20 to-cyan-500/20',
      iconColor: 'text-blue-400',
      borderColor: 'border-blue-500/30',
      recommended: false,
      network: 'Ethereum Network',
      address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb1'
    }
  ];

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString());
  };

  const handleContinue = () => {
    if (step === 'amount' && amount) {
      setStep('method');
    } else if (step === 'method' && selectedMethod) {
      setStep('deposit');
    } else if (step === 'deposit') {
      setStep('submitProof');
    }
  };

  const handleSubmitProof = () => {
    if (txHash && sentAmount && paymentDate && paymentTime) {
      setStep('success');
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  const handleGoBack = () => {
    if (step === 'method') {
      setStep('amount');
    } else if (step === 'deposit') {
      setStep('method');
    } else if (step === 'submitProof') {
      setStep('deposit');
    } else {
      onNavigate('myAssets');
    }
  };

  const handleCopyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    toast.success('Address copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQR = (address: string, methodName: string) => {
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(address)}`;
    const link = document.createElement('a');
    link.href = qrUrl;
    link.download = `${methodName.replace(/\s+/g, '_')}_QR.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('QR Code downloaded!');
  };

  const selectedMethodData = paymentMethods.find(m => m.id === selectedMethod);
  const depositAmount = parseFloat(amount) || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-40 left-0 w-80 h-80 bg-gradient-to-tr from-[#e63946]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-cyan-500/15 to-blue-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-[#fcbf49]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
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
              <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center border border-green-500/30 backdrop-blur-xl">
                <Wallet className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <h1 className="text-white mb-0 text-lg">Deposit Funds</h1>
                <p className="text-white/60 mb-0 text-xs">Add crypto to your account</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2.5 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">
            <Shield className="w-4 h-4 text-green-400" />
            <span className="text-sm text-white/80">Secure Payment</span>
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
                step !== 'amount' ? 'w-full' : 'w-0'
              }`}></div>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
              step === 'method' || step === 'deposit' || step === 'submitProof' || step === 'success' ? 'bg-gradient-to-br from-[#e63946] to-[#f77f00] border-[#e63946]' : 
              'bg-white/10 border-white/20'
            }`}>
              <span className="text-white">2</span>
            </div>
            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className={`h-full bg-gradient-to-r from-[#e63946] to-[#f77f00] transition-all duration-500 ${
                step === 'deposit' || step === 'submitProof' || step === 'success' ? 'w-full' : 'w-0'
              }`}></div>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
              step === 'deposit' || step === 'submitProof' || step === 'success' ? 'bg-gradient-to-br from-[#e63946] to-[#f77f00] border-[#e63946]' : 
              'bg-white/10 border-white/20'
            }`}>
              <span className="text-white">3</span>
            </div>
            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className={`h-full bg-gradient-to-r from-[#e63946] to-[#f77f00] transition-all duration-500 ${
                step === 'submitProof' || step === 'success' ? 'w-full' : 'w-0'
              }`}></div>
            </div>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
            step === 'submitProof' || step === 'success' ? 'bg-gradient-to-br from-[#e63946] to-[#f77f00] border-[#e63946]' : 
            'bg-white/10 border-white/20'
          }`}>
            <span className="text-white">4</span>
          </div>
          <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden ml-2">
            <div className={`h-full bg-gradient-to-r from-[#e63946] to-[#f77f00] transition-all duration-500 ${
              step === 'success' ? 'w-full' : 'w-0'
            }`}></div>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
            step === 'success' ? 'bg-gradient-to-br from-[#e63946] to-[#f77f00] border-[#e63946]' : 
            'bg-white/10 border-white/20'
          }`}>
            <span className="text-white">5</span>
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

              <div className="mb-6">
                <label className="text-sm text-gray-400 mb-2 block">Deposit Amount</label>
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

              <div className="grid grid-cols-3 gap-3 mb-6">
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
                    {value} USDT
                  </button>
                ))}
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 flex items-start gap-3 mb-4">
                <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-400 mb-1">Minimum Deposit</p>
                  <p className="text-xs text-gray-400 mb-0">The minimum deposit amount is 2 USDT</p>
                </div>
              </div>

              {/* Balance Types Information */}
              <div className="bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border border-orange-500/30 rounded-xl p-4">
                <div className="flex items-start gap-3 mb-3">
                  <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-orange-400 mb-1">Important: Balance Usage Rules</p>
                  </div>
                </div>
                <div className="space-y-3 ml-8">
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="text-xs text-white mb-0.5">Deposit Balance</p>
                      <p className="text-xs text-gray-400 mb-0">Can only be used to join contests. Cannot be withdrawn.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="text-xs text-white mb-0.5">Winnings Balance</p>
                      <p className="text-xs text-gray-400 mb-0">Can be withdrawn anytime (min. 5 USDT) or used in contests.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="text-xs text-white mb-0.5">Bonus Balance</p>
                      <p className="text-xs text-gray-400 mb-0">Can only be used in bonus-allowed contests. Cannot be withdrawn.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleContinue}
              disabled={!amount || parseFloat(amount) < 2}
              className="w-full py-4 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white rounded-xl hover:shadow-lg hover:shadow-[#e63946]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Select Payment Method */}
        {step === 'method' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
                <h2 className="text-white mb-0 text-lg">Select Cryptocurrency</h2>
              </div>

              <div className="space-y-3 mb-6">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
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
                          </div>
                          <p className="text-xs text-gray-400 mb-1">Network: {method.network}</p>
                          <div className="flex items-center gap-4">
                            <p className="text-xs text-gray-400 mb-0">Fee: {method.fee}</p>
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

              {/* Important Warnings */}
              <div className="space-y-3">
                {/* Critical Warning */}
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-red-400 mb-2">⚠️ Critical - Read Carefully</p>
                      <p className="text-xs text-gray-300 mb-0">
                        Only transfer the selected cryptocurrency type above. Do NOT transfer any other tokens or assets. Transferring incorrect assets will result in permanent loss and cannot be retrieved.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Processing Time Warning */}
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-amber-400 mb-2">Processing Time</p>
                      <p className="text-xs text-gray-300 mb-0">
                        Deposits may take up to a maximum of 4 hours to reflect in your wallet. Please be patient and check your transaction status.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Verification Reminder */}
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-blue-400 mb-2">Before You Transfer</p>
                      <ul className="text-xs text-gray-300 space-y-1 mb-0 list-disc list-inside">
                        <li>Verify the correct wallet address</li>
                        <li>Double-check the selected network matches your wallet</li>
                        <li>Ensure you're sending the correct cryptocurrency</li>
                        <li>Confirm the amount before finalizing the transaction</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleContinue}
              disabled={!selectedMethod}
              className="w-full py-4 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white rounded-xl hover:shadow-lg hover:shadow-[#e63946]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 3: Deposit Address & QR Code */}
        {step === 'deposit' && selectedMethodData && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
                <h2 className="text-white mb-0 text-lg">Deposit Address</h2>
              </div>

              {/* Selected Method Info */}
              <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 bg-gradient-to-br ${selectedMethodData.color} rounded-xl flex items-center justify-center border ${selectedMethodData.borderColor}`}>
                    <Wallet className={`w-5 h-5 ${selectedMethodData.iconColor}`} />
                  </div>
                  <div>
                    <p className="text-white mb-0">{selectedMethodData.name}</p>
                    <p className="text-xs text-gray-400 mb-0">Network: {selectedMethodData.network}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <span className="text-gray-400 text-sm">Amount to Deposit</span>
                  <span className="text-white">{depositAmount.toLocaleString()} USDT</span>
                </div>
              </div>

              {/* QR Code */}
              <div className="mb-6 flex justify-center">
                <div className="bg-white p-4 rounded-2xl">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(selectedMethodData.address)}`}
                    alt="Deposit QR Code"
                    className="w-64 h-64"
                  />
                </div>
              </div>

              {/* Deposit Address */}
              <div className="mb-6">
                <label className="text-sm text-gray-400 mb-2 block">Deposit Address</label>
                <div className="relative">
                  <input
                    type="text"
                    value={selectedMethodData.address}
                    readOnly
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-[#e63946] focus:outline-none transition-all pr-12"
                  />
                  <button
                    onClick={() => handleCopyAddress(selectedMethodData.address)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-lg transition-all"
                  >
                    {copied ? (
                      <Check className="w-5 h-5 text-green-400" />
                    ) : (
                      <Copy className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  onClick={() => handleCopyAddress(selectedMethodData.address)}
                  className="py-3 px-4 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                >
                  <Copy className="w-4 h-4" />
                  Copy Address
                </button>
                <button
                  onClick={() => handleDownloadQR(selectedMethodData.address, selectedMethodData.name)}
                  className="py-3 px-4 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download QR
                </button>
              </div>

              {/* Important Instructions */}
              <div className="space-y-3">
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-amber-400 mb-2">Important Instructions</p>
                      <ul className="text-xs text-gray-300 space-y-1 mb-0 list-disc list-inside">
                        <li>Send only {selectedMethodData.name} to this address</li>
                        <li>Ensure you select {selectedMethodData.network}</li>
                        <li>Minimum deposit: 2 USDT</li>
                        <li>Processing time: Up to 4 hours</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-red-400 mb-1">⚠️ Warning</p>
                      <p className="text-xs text-gray-300 mb-0">
                        Sending any other cryptocurrency or using wrong network will result in permanent loss of funds. This cannot be recovered.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleContinue}
              className="w-full py-4 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white rounded-xl hover:shadow-lg hover:shadow-[#e63946]/30 transition-all flex items-center justify-center"
            >
              I've Made the Payment
            </button>
          </div>
        )}

        {/* Step 4: Submit Transaction Proof */}
        {step === 'submitProof' && selectedMethodData && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
                <h2 className="text-white mb-0">Submit Transaction Details</h2>
              </div>

              <div className="space-y-4">
                {/* Transaction Hash */}
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">
                    Transaction Hash / ID <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={txHash}
                    onChange={(e) => setTxHash(e.target.value)}
                    placeholder="Enter transaction hash"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#e63946] focus:outline-none transition-all"
                  />
                  <p className="text-xs text-gray-500 mt-1">The unique transaction ID from your wallet</p>
                </div>

                {/* Amount Sent */}
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">
                    Amount Sent (USDT) <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="number"
                    value={sentAmount}
                    onChange={(e) => setSentAmount(e.target.value)}
                    placeholder="Enter amount sent"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#e63946] focus:outline-none transition-all"
                  />
                </div>

                {/* Payment Date and Time */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">
                      Payment Date <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="date"
                      value={paymentDate}
                      onChange={(e) => setPaymentDate(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#e63946] focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">
                      Payment Time <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="time"
                      value={paymentTime}
                      onChange={(e) => setPaymentTime(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#e63946] focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Reference Number (Optional) */}
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">
                    Reference Number <span className="text-gray-500">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={referenceNumber}
                    onChange={(e) => setReferenceNumber(e.target.value)}
                    placeholder="Enter reference number if available"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#e63946] focus:outline-none transition-all"
                  />
                </div>

                {/* Payment Method Info */}
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-sm text-gray-400 mb-2">Payment Method</p>
                  <p className="text-white mb-1">{selectedMethodData.name}</p>
                  <p className="text-xs text-gray-400 mb-0">Network: {selectedMethodData.network}</p>
                </div>
              </div>

              {/* Info Box */}
              <div className="mt-6 bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-blue-400 mb-2">Verification Process</p>
                    <ul className="text-xs text-gray-300 space-y-1 mb-0 list-disc list-inside">
                      <li>Your transaction will be verified within 4 hours</li>
                      <li>Ensure all details match your actual transaction</li>
                      <li>You'll receive a notification once verified</li>
                      <li>Contact support if you need assistance</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleSubmitProof}
              disabled={!txHash || !sentAmount || !paymentDate || !paymentTime}
              className="w-full py-4 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white rounded-xl hover:shadow-lg hover:shadow-[#e63946]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              Submit for Verification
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
              <h2 className="text-white mb-3 text-lg">Transaction Submitted!</h2>
              <p className="text-gray-400 mb-6 text-xs">Your deposit request has been submitted for verification</p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-gray-400">Amount</span>
                  <span className="text-white">{sentAmount} USDT</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-gray-400">Transaction Hash</span>
                  <span className="text-white text-sm truncate ml-2">{txHash.substring(0, 20)}...</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-gray-400">Status</span>
                  <span className="text-amber-400">Pending Verification</span>
                </div>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-6">
                <p className="text-sm text-blue-400 mb-0">Your funds will be credited to your account within 4 hours after verification</p>
              </div>

              <button
                onClick={() => onNavigate('myAssets')}
                className="w-full py-4 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white rounded-xl hover:shadow-lg hover:shadow-[#e63946]/30 transition-all flex items-center justify-center"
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