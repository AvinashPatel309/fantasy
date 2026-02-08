import { useState, useEffect } from 'react';
import { ArrowLeft, Mail, CheckCircle2, Shield, Clock, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import type { Screen } from '../App'; 

interface ForgotPasswordScreenProps {
  navigate?: (screen: Screen) => void;
}

export function ForgotPasswordScreen({ navigate }: ForgotPasswordScreenProps) {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [resendTimer, setResendTimer] = useState(0);

  // Timer countdown effect
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => {
        setResendTimer(resendTimer - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!otpSent) {
      // Generate and send OTP
      setTimeout(() => {
        const generatedOtpCode = Math.floor(100000 + Math.random() * 900000).toString();
        setGeneratedOtp(generatedOtpCode);
        setOtpSent(true);
        setResendTimer(60); // Start 60 second timer
        setIsLoading(false);
        toast.success(`OTP sent to ${email}! (Demo OTP: ${generatedOtpCode})`);
      }, 1500);
    } else {
      // Verify OTP
      setTimeout(() => {
        if (otp === generatedOtp) {
          setIsLoading(false);
          setIsSuccess(true);
          toast.success('OTP verified successfully!');
        } else {
          setIsLoading(false);
          toast.error('Invalid OTP. Please try again.');
        }
      }, 1000);
    }
  };

  const handleResendOtp = () => {
    setIsLoading(true);
    setTimeout(() => {
      const newOtpCode = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(newOtpCode);
      setResendTimer(60); // Restart 60 second timer
      setIsLoading(false);
      toast.success(`OTP resent! (Demo OTP: ${newOtpCode})`);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.05, 0.03],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#e63946] to-[#f77f00] rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.03, 0.05, 0.03],
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
          className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-[#fcbf49] to-[#f77f00] rounded-full blur-3xl"
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.3,
            }}
            className="absolute w-24 h-24 rounded-full"
            style={{
              background: `radial-gradient(circle, ${
                i % 2 === 0 ? '#e63946' : '#fcbf49'
              }11, transparent)`,
              top: `${15 + i * 15}%`,
              left: `${10 + i * 20}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-lg"
        >
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => navigate?.('login')}
            className="flex items-center gap-2 text-white/60 hover:text-white mb-6 transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Login</span>
          </motion.button>

          {/* Main Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#e63946]/20 via-[#f77f00]/20 to-[#fcbf49]/20 rounded-3xl blur-2xl opacity-30" />

            {/* Glass Card */}
            <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 sm:p-10 shadow-2xl">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Icon */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.4 }}
                      className="relative w-20 h-20 mx-auto mb-6"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-[#e63946] to-[#f77f00] rounded-2xl blur-xl opacity-50" />
                      <div className="relative w-full h-full bg-gradient-to-br from-[#e63946] to-[#f77f00] rounded-2xl flex items-center justify-center">
                        <Shield className="w-10 h-10 text-white" />
                      </div>
                    </motion.div>

                    {/* Title */}
                    <div className="text-center mb-8">
                      <h2 className="text-white mb-3">
                        {!otpSent ? 'Forgot Password?' : 'Enter OTP'}
                      </h2>
                      <p className="text-white/60 mb-0">
                        {!otpSent 
                          ? "Enter your email and we'll send you an OTP"
                          : `Enter the 6-digit OTP sent to ${email}`
                        }
                      </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Email Field */}
                      <div>
                        <label className="block text-white/80 mb-2 text-sm">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={otpSent}
                            className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:bg-white/10 focus:border-[#e63946]/50 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            placeholder="you@example.com"
                            required
                          />
                        </div>
                      </div>

                      {/* OTP Field - Only show after OTP is sent */}
                      {otpSent && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <label className="block text-white/80 mb-2 text-sm">Enter OTP</label>
                          <div className="relative">
                            <Shield className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                            <input
                              type="text"
                              value={otp}
                              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                              className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:bg-white/10 focus:border-[#fcbf49]/50 focus:outline-none transition-all text-center tracking-widest"
                              placeholder="000000"
                              maxLength={6}
                              required
                            />
                          </div>
                        </motion.div>
                      )}

                      {/* Info Box */}
                      {!otpSent ? (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                          className="flex items-start gap-3 p-4 rounded-xl bg-[#fcbf49]/10 border border-[#fcbf49]/20"
                        >
                          <AlertCircle className="w-5 h-5 text-[#fcbf49] flex-shrink-0 mt-0.5" />
                          <p className="text-white/70 text-sm mb-0">
                            OTP will be valid for 10 minutes. Check your spam folder if you don't see the email.
                          </p>
                        </motion.div>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center justify-between p-4 rounded-xl bg-[#009C1A]/10 border border-[#009C1A]/20"
                        >
                          <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#009C1A]" />
                            <p className="text-white/80 text-sm mb-0">OTP sent successfully!</p>
                          </div>
                          <button
                            type="button"
                            onClick={handleResendOtp}
                            disabled={isLoading || resendTimer > 0}
                            className="text-[#fcbf49] hover:text-[#f77f00] text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
                          >
                            {resendTimer > 0 ? (
                              <>
                                <Clock className="w-3.5 h-3.5" />
                                <span>{resendTimer}s</span>
                              </>
                            ) : (
                              'Resend'
                            )}
                          </button>
                        </motion.div>
                      )}

                      {/* Submit Button */}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isLoading || (otpSent && otp.length !== 6)}
                        className="w-full relative group overflow-hidden rounded-xl py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-[#e63946] to-[#f77f00] transition-transform group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#f77f00] to-[#fcbf49] opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="relative flex items-center justify-center gap-2 text-white">
                          {isLoading ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              <span>{!otpSent ? 'Sending OTP...' : 'Verifying...'}</span>
                            </>
                          ) : (
                            <>
                              <Mail className="w-5 h-5" />
                              <span>{!otpSent ? 'Send OTP' : 'Verify OTP'}</span>
                            </>
                          )}
                        </div>
                      </motion.button>
                    </form>

                    {/* Additional Help */}
                    <div className="mt-8 pt-6 border-t border-white/10">
                      <p className="text-white/60 text-sm text-center">
                        Remember your password?{' '}
                        <button
                          onClick={() => navigate?.('login')}
                          className="text-[#fcbf49] hover:text-[#f77f00] transition-colors"
                        >
                          Back to Login
                        </button>
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    {/* Success Icon */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                      className="relative w-24 h-24 mx-auto mb-6"
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-gradient-to-br from-[#009C1A] to-[#fcbf49] rounded-full blur-xl"
                      />
                      <div className="relative w-full h-full bg-gradient-to-br from-[#009C1A] to-[#fcbf49] rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-12 h-12 text-white" />
                      </div>
                    </motion.div>

                    {/* Success Message */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h2 className="text-white mb-3">OTP Verified Successfully!</h2>
                      <p className="text-white/60 mb-6">
                        You can now reset your password for <br />
                        <span className="text-[#fcbf49]">{email}</span>
                      </p>
                    </motion.div>

                    {/* Next Steps */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="space-y-4 mt-8"
                    >
                      <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 text-left">
                        <div className="w-8 h-8 rounded-lg bg-[#fcbf49]/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-[#fcbf49]">1</span>
                        </div>
                        <div>
                          <p className="text-white text-sm mb-1">OTP Verified</p>
                          <p className="text-white/60 text-xs mb-0">Your identity has been confirmed</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 text-left">
                        <div className="w-8 h-8 rounded-lg bg-[#f77f00]/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-[#f77f00]">2</span>
                        </div>
                        <div>
                          <p className="text-white text-sm mb-1">Create new password</p>
                          <p className="text-white/60 text-xs mb-0">Choose a strong and unique password</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 text-left">
                        <div className="w-8 h-8 rounded-lg bg-[#e63946]/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-[#e63946]">3</span>
                        </div>
                        <div>
                          <p className="text-white text-sm mb-1">Back in the game</p>
                          <p className="text-white/60 text-xs mb-0">Login with your new password</p>
                        </div>
                      </div>
                    </motion.div>

                    {/* Action Buttons */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="mt-8 space-y-3"
                    >
                      <button
                        onClick={() => navigate?.('login')}
                        className="w-full px-6 py-3 bg-gradient-to-r from-[#fcbf49] to-[#f77f00] rounded-xl text-white hover:shadow-lg hover:shadow-[#fcbf49]/25 transition-all"
                      >
                        Back to Login
                      </button>
                      <button
                        onClick={() => {
                          setIsSuccess(false);
                          setOtpSent(false);
                          setOtp('');
                          setEmail('');
                        }}
                        className="w-full px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white/80 hover:bg-white/10 transition-all"
                      >
                        Reset Another Account
                      </button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Help Section */}
          {!isSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-6 text-center"
            >
              <p className="text-white/40 text-sm">
                Need more help?{' '}
                <button
                  onClick={() => navigate?.('helpSupport')}
                  className="text-[#fcbf49] hover:text-[#f77f00] transition-colors"
                >
                  Contact Support
                </button>
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
