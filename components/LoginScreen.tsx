import { useState } from 'react';
import { Eye, EyeOff, Trophy, TrendingUp, Shield, Mail, Lock, ArrowRight, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { useUserLogin } from '../src/services/user.service';
import type { Screen } from '../App'; 

interface LoginScreenProps {
  navigate: (screen: Screen, data?: any) => void;
}

export function LoginScreen({ navigate }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Use the API hook for login
  const { mutateAsync: loginMutation, isPending } = useUserLogin();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const loginData = { email, password };
      const response = await loginMutation(loginData);
      console.log(response, "response");

      // Check if access_token exists instead of success
      if (response?.access_token) {
        // Save tokens
        localStorage.setItem('authToken', response.access_token);
        localStorage.setItem('expiresIn', response.expires_in?.toString() || '');
        toast.success('Login successful!');
        navigate('home');
      } else {
        toast.error('Login failed. Invalid response from server.');
      }
    } catch (error: any) {
      console.error('Login error:', error);

      if (error.response?.status === 401) {
        toast.error('Invalid email or password');
      } else if (error.response?.status === 404) {
        toast.error('User not found');
      } else if (error.response?.status >= 500) {
        toast.error('Server error. Please try again later.');
      } else if (error.code === 'NETWORK_ERROR') {
        toast.error('Network error. Please check your connection.');
      } else {
        toast.error('Login failed. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.05, 0.03],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-[#e63946] to-[#f77f00] rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.03, 0.05, 0.03],
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-[#fcbf49] to-[#f77f00] rounded-full blur-3xl"
        />
      </div>

      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
            className="absolute w-32 h-32 rounded-full"
            style={{
              background: `radial-gradient(circle, ${i === 0 ? '#e63946' : i === 1 ? '#f77f00' : '#fcbf49'
                }22, transparent)`,
              top: `${20 + i * 25}%`,
              left: `${10 + i * 30}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center"
        >
          {/* Left Side - Branding & Features */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block"
          >
            {/* Logo & Title */}
            <div className="mb-12">
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-center gap-4 mb-6"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#e63946] to-[#f77f00] rounded-2xl blur-xl opacity-50" />
                  <div className="relative w-16 h-16 bg-gradient-to-br from-[#e63946] to-[#f77f00] rounded-2xl flex items-center justify-center shadow-2xl">
                    <Trophy className="w-9 h-9 text-white" />
                  </div>
                </div>
                <div>
                  <h1 className="text-white mb-1">Fantasy11</h1>
                  <p className="text-[#fcbf49] text-sm mb-0">Play. Win. Celebrate.</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <h2 className="text-white/90 mb-3">Welcome Back to the Game</h2>
                <p className="text-white/60 text-sm mb-0">
                  Join millions of players competing for incredible prizes every day
                </p>
              </motion.div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              {[
                {
                  icon: Zap,
                  title: 'Live Match Updates',
                  description: 'Real-time scores and instant notifications',
                  color: '#fcbf49',
                },
                {
                  icon: TrendingUp,
                  title: 'Win Big Prizes',
                  description: 'Daily contests with guaranteed prize pools in USDT',
                  color: '#f77f00',
                },
                {
                  icon: Shield,
                  title: '100% Secure',
                  description: 'Bank-level encryption for all transactions',
                  color: '#e63946',
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all group"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${feature.color}22, ${feature.color}11)`,
                      border: `1px solid ${feature.color}33`,
                    }}
                  >
                    <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
                  </div>
                  <div>
                    <h4 className="text-white mb-1">{feature.title}</h4>
                    <p className="text-white/60 text-sm mb-0">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Login Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#e63946]/20 via-[#f77f00]/20 to-[#fcbf49]/20 rounded-3xl blur-2xl opacity-30" />

            {/* Glass Card */}
            <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 shadow-2xl">
              {/* Mobile Logo */}
              <div className="lg:hidden flex items-center gap-3 mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#e63946] to-[#f77f00] rounded-2xl blur-lg opacity-50" />
                  <div className="relative w-12 h-12 bg-gradient-to-br from-[#e63946] to-[#f77f00] rounded-2xl flex items-center justify-center">
                    <Trophy className="w-7 h-7 text-white" />
                  </div>
                </div>
                <div>
                  <h2 className="text-white mb-0">Fantasy11</h2>
                  <p className="text-white/60 text-xs mb-0">Your Victory Awaits</p>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-white mb-2">Login to Continue</h2>
                <p className="text-white/60 text-sm mb-0">Access your account and start winning</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                {/* Email Field */}
                <div>
                  <label className="block text-white/80 mb-2 text-sm">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:bg-white/10 focus:border-[#e63946]/50 focus:outline-none transition-all"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-white/80 mb-2 text-sm">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:bg-white/10 focus:border-[#e63946]/50 focus:outline-none transition-all"
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Remember & Forgot */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-white/20 bg-white/5 text-[#e63946] focus:ring-[#e63946]/50"
                    />
                    <span className="text-sm text-white/60 group-hover:text-white/80 transition-colors">
                      Remember me
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => navigate('forgotPassword')}
                    className="text-sm text-[#fcbf49] hover:text-[#f77f00] transition-colors"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Login Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isPending}
                  className="w-full relative group overflow-hidden rounded-xl py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#e63946] to-[#f77f00] transition-transform group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#f77f00] to-[#fcbf49] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative flex items-center justify-center gap-2 text-white">
                    {isPending ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Logging in...</span>
                      </>
                    ) : (
                      <>
                        <span>Login to Account</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </div>
                </motion.button>
              </form>

              {/* Divider */}
              <div className="my-6 flex items-center gap-4">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-white/40 text-xs">OR</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              {/* Sign Up Link */}
              <div className="text-center">
                <p className="text-white/60 text-sm">
                  Don't have an account?{' '}
                  <button
                    onClick={() => navigate('register')}
                    className="text-[#fcbf49] hover:text-[#f77f00] transition-colors"
                  >
                    Sign Up Free
                  </button>
                </p>
              </div>

              {/* Terms */}
              <p className="mt-6 text-xs text-white/40 text-center">
                By continuing, you agree to our{' '}
                <span className="text-white/60">Terms</span> and{' '}
                <span className="text-white/60">Privacy Policy</span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
