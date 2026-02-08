import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { Eye, EyeOff, Trophy, Mail, Lock, User, Phone, Globe, CheckCircle2, ArrowRight, Shield, Gift, Crown, Search, AlertCircle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { useUserRegister, useUserRegisterVerify } from '../src/services/user.service';
import type { Screen } from '../App';

interface RegisterScreenProps {
  navigate: (screen: Screen) => void;
}

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  countryCode: string;
  country: string;
  mobile: string;
  agreeTerms: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  mobile?: string;
  agreeTerms?: string;
}


// Popular countries with codes and flags
const countries = [
  { code: '+1', country: 'United States', flag: '🇺🇸' },
  { code: '+1', country: 'Canada', flag: '🇨🇦' },
  { code: '+44', country: 'United Kingdom', flag: '🇬🇧' },
  { code: '+91', country: 'India', flag: '🇮🇳' },
  { code: '+61', country: 'Australia', flag: '🇦🇺' },
  { code: '+86', country: 'China', flag: '🇨🇳' },
  { code: '+49', country: 'Germany', flag: '🇩🇪' },
  { code: '+33', country: 'France', flag: '🇫🇷' },
  { code: '+81', country: 'Japan', flag: '🇯🇵' },
  { code: '+82', country: 'South Korea', flag: '🇰🇷' },
  { code: '+55', country: 'Brazil', flag: '🇧🇷' },
  { code: '+52', country: 'Mexico', flag: '🇲🇽' },
  { code: '+7', country: 'Russia', flag: '🇷🇺' },
  { code: '+27', country: 'South Africa', flag: '🇿🇦' },
  { code: '+34', country: 'Spain', flag: '🇪🇸' },
  { code: '+39', country: 'Italy', flag: '🇮🇹' },
  { code: '+31', country: 'Netherlands', flag: '🇳🇱' },
  { code: '+46', country: 'Sweden', flag: '🇸🇪' },
  { code: '+47', country: 'Norway', flag: '🇳🇴' },
  { code: '+65', country: 'Singapore', flag: '🇸🇬' },
  { code: '+971', country: 'UAE', flag: '🇦🇪' },
  { code: '+966', country: 'Saudi Arabia', flag: '🇸🇦' },
  { code: '+64', country: 'New Zealand', flag: '🇳🇿' },
  { code: '+60', country: 'Malaysia', flag: '🇲🇾' },
  { code: '+63', country: 'Philippines', flag: '🇵🇭' },
  { code: '+66', country: 'Thailand', flag: '🇹🇭' },
  { code: '+62', country: 'Indonesia', flag: '🇮🇩' },
  { code: '+84', country: 'Vietnam', flag: '🇻🇳' },
  { code: '+880', country: 'Bangladesh', flag: '🇧🇩' },
  { code: '+92', country: 'Pakistan', flag: '🇵🇰' },
];

export function RegisterScreen({ navigate }: RegisterScreenProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    countryCode: '+1',
    country: 'United States',
    mobile: '',
    agreeTerms: false,
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showCountrySelector, setShowCountrySelector] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const countrySelectorRef = useRef<HTMLDivElement>(null);
  const { mutateAsync: register, isPending } = useUserRegister();
  const [showOtpForm, setShowOtpForm] = useState(false);
  const [otp, setOtp] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const [token, setToken] = useState('');
  const { mutateAsync: verifyOtp, isPending: isVerifying } = useUserRegisterVerify();

  // Validation functions
  const validateEmail = useCallback((email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }, []);

  const validatePassword = useCallback((password: string): { isValid: boolean; strength: number; message: string } => {
    const minLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    let strength = 0;
    if (minLength) strength += 1;
    if (hasUpperCase) strength += 1;
    if (hasLowerCase) strength += 1;
    if (hasNumbers) strength += 1;
    if (hasSpecialChar) strength += 1;

    const isValid = minLength && hasUpperCase && hasLowerCase && hasNumbers;
    let message = '';

    if (!minLength) message = 'Password must be at least 8 characters';
    else if (!hasUpperCase) message = 'Password must contain uppercase letter';
    else if (!hasLowerCase) message = 'Password must contain lowercase letter';
    else if (!hasNumbers) message = 'Password must contain numbers';
    else if (!hasSpecialChar) message = 'Add special characters for better security';
    else message = 'Strong password!';

    return { isValid, strength, message };
  }, []);

  const validateForm = useCallback((): boolean => {
    const errors: FormErrors = {};

    if (!formData.name.trim()) {
      errors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      errors.name = 'Full name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!formData.mobile.trim()) {
      errors.mobile = 'Mobile number is required';
    } else if (!/^\d{10,15}$/.test(formData.mobile.replace(/\D/g, ''))) {
      errors.mobile = 'Please enter a valid mobile number';
    }

    const passwordValidation = validatePassword(formData.password);
    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (!passwordValidation.isValid) {
      errors.password = passwordValidation.message;
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeTerms) {
      errors.agreeTerms = 'You must agree to the terms and conditions';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }, [formData, validateEmail, validatePassword]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const newValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    // Clear error when user starts typing
    if (formErrors[name as keyof FormErrors]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }

    // Update password strength
    if (name === 'password') {
      const validation = validatePassword(value);
      setPasswordStrength(validation.strength);
    }
  }, [formErrors, validatePassword]);

  const selectCountry = useCallback((countryCode: string, countryName: string) => {
    setFormData((prev) => ({
      ...prev,
      countryCode,
      country: countryName,
    }));
    setShowCountrySelector(false);
    setCountrySearch('');
  }, []);

  // Filtered countries based on search
  const filteredCountries = useMemo(() => {
    if (!countrySearch) return countries;
    return countries.filter(country =>
      country.country.toLowerCase().includes(countrySearch.toLowerCase()) ||
      country.code.includes(countrySearch)
    );
  }, [countrySearch]);


  // Close country selector when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (countrySelectorRef.current && !countrySelectorRef.current.contains(event.target as Node)) {
        setShowCountrySelector(false);
        setCountrySearch('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsLoading(true);

    try {
      const registrationData = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        country: formData.country,
        countryCode: formData.countryCode,
        mobile: formData.mobile,
        agreeTerms: formData.agreeTerms,
      };

      const response = await register(registrationData);

      if (Array.isArray(response) && response[0]?.status === 1) {
        setToken(response[0]?.token);
        toast.success(response[0]?.data || 'Registered successfully. Check your email for OTP.');
        setShowOtpForm(true);
      } else if (response?.status === 1) {
        setToken(response?.token);
        toast.success(response?.data || 'Registered successfully. Check your email for OTP.');
        setShowOtpForm(true);
      } else {
        toast.error(response?.data || 'Registration failed. Please try again.');
      }
    } catch (error: any) {
      console.error('Registration error:', error);

      if (error.response?.status === 409) {
        toast.error('Email already registered. Please use a different email.');
      } else if (error.response?.status === 400) {
        toast.error('Invalid data provided. Please check your information.');
      } else {
        toast.error('Registration failed. Please try again later.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [formData, validateForm, register, navigate]);

  const selectedCountryData = countries.find((c) => c.code === formData.countryCode && c.country === formData.country);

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
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-bl from-[#fcbf49] to-[#f77f00] rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.03, 0.05, 0.03],
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-[#e63946] to-[#f77f00] rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center"
        >
          {/* Left Side - Benefits */}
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
                  <div className="absolute inset-0 bg-gradient-to-br from-[#fcbf49] to-[#f77f00] rounded-2xl blur-xl opacity-50" />
                  <div className="relative w-16 h-16 bg-gradient-to-br from-[#fcbf49] to-[#f77f00] rounded-2xl flex items-center justify-center shadow-2xl">
                    <Trophy className="w-9 h-9 text-white" />
                  </div>
                </div>
                <div>
                  <h1 className="text-white mb-1">Fantasy11</h1>
                  <p className="text-[#fcbf49] text-sm mb-0">Join the Winning Team</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <h2 className="text-white/90 mb-3">Start Your Journey Today</h2>
                <p className="text-white/60 text-sm mb-0">
                  Join millions of players and win incredible prizes in USDT
                </p>
              </motion.div>
            </div>

            {/* Sign Up Benefits */}
            <div className="space-y-4">
              {[
                {
                  icon: Gift,
                  title: '100 USDT Welcome Bonus',
                  description: 'Get instant bonus when you create your account',
                  color: '#fcbf49',
                },
                {
                  icon: Crown,
                  title: 'Premium Features',
                  description: 'Access exclusive contests and tournaments',
                  color: '#f77f00',
                },
                {
                  icon: Shield,
                  title: 'Secure & Safe',
                  description: 'Your data protected with military-grade encryption',
                  color: '#e63946',
                },
                {
                  icon: CheckCircle2,
                  title: 'Instant Withdrawals',
                  description: 'Withdraw your winnings directly to your wallet',
                  color: '#009C1A',
                },
              ].map((benefit, index) => (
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
                      background: `linear-gradient(135deg, ${benefit.color}22, ${benefit.color}11)`,
                      border: `1px solid ${benefit.color}33`,
                    }}
                  >
                    <benefit.icon className="w-6 h-6" style={{ color: benefit.color }} />
                  </div>
                  <div>
                    <h4 className="text-white mb-1">{benefit.title}</h4>
                    <p className="text-white/60 text-sm mb-0">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Registration Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#fcbf49]/20 via-[#f77f00]/20 to-[#e63946]/20 rounded-3xl blur-2xl opacity-30" />

            {/* Glass Card */}
            <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 shadow-2xl max-h-[90vh] overflow-y-auto scrollbar-hide">
              {/* Mobile Logo */}
              <div className="lg:hidden flex items-center gap-3 mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#fcbf49] to-[#f77f00] rounded-2xl blur-lg opacity-50" />
                  <div className="relative w-12 h-12 bg-gradient-to-br from-[#fcbf49] to-[#f77f00] rounded-2xl flex items-center justify-center">
                    <User className="w-7 h-7 text-white" />
                  </div>
                </div>
                <div>
                  <h2 className="text-white mb-0">Create Account</h2>
                  <p className="text-white/60 text-xs mb-0">Get 100 USDT Bonus</p>
                </div>
              </div>

              <div className="mb-6 hidden lg:block">
                <h2 className="text-white mb-2">Create Your Account</h2>
                <p className="text-white/60 text-sm mb-0">Get 100 USDT bonus on sign up</p>
              </div>
              {showOtpForm ? (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      const res = await verifyOtp({ token, otp, email: formData.email });

                      if (res?.access_token) {
                        localStorage.setItem("authToken", `Bearer ${res.access_token}`);
                        toast.success("Account verified successfully! 🎉");
                        navigate("home");
                      } else if (res?.status === 1 || res[0]?.status === 1) {
                        toast.success("Account verified successfully! 🎉");
                        navigate("home");
                      } else {
                        toast.error(res?.msg || "Invalid OTP. Please try again.");
                      }
                    } catch (err: any) {
                      console.error("Verification error:", err);
                      toast.error("Verification failed. Please try again.");
                    }
                  }}

                  className="space-y-6"
                >
                  <div>
                    <label className="block text-white/80 mb-2 text-sm">Enter OTP</label>
                    <div className="relative">
                      <Shield className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                      <input
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:bg-white/10 focus:border-[#fcbf49]/50 focus:outline-none transition-all text-center tracking-widest"
                        placeholder="000000"
                        maxLength={4}
                        required
                      />
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isVerifying || otp.length !== 4}
                    className="w-full relative group overflow-hidden rounded-xl py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#fcbf49] to-[#f77f00]" />
                    <div className="relative flex items-center justify-center gap-2 text-white font-medium">
                      {isVerifying ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Verifying...</span>
                        </>
                      ) : (
                        <>
                          <Mail className="w-5 h-5" />
                          <span>Verify OTP</span>
                        </>
                      )}
                    </div>
                  </motion.button>
                </form>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-white/80 mb-2 text-sm">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                      <input
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full pl-12 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder-white/30 focus:bg-white/10 focus:outline-none transition-all ${formErrors.name
                          ? 'border-red-500/50 focus:border-red-500/50'
                          : 'border-white/10 focus:border-[#fcbf49]/50'
                          }`}
                        placeholder="John Doe"
                        required
                      />
                      {formErrors.name && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                          <AlertCircle className="w-5 h-5 text-red-500" />
                        </div>
                      )}
                    </div>
                    {formErrors.name && (
                      <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-white/80 mb-2 text-sm">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                      <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full pl-12 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder-white/30 focus:bg-white/10 focus:outline-none transition-all ${formErrors.email
                          ? 'border-red-500/50 focus:border-red-500/50'
                          : 'border-white/10 focus:border-[#fcbf49]/50'
                          }`}
                        placeholder="you@example.com"
                        required
                      />
                      {formErrors.email && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                          <AlertCircle className="w-5 h-5 text-red-500" />
                        </div>
                      )}
                    </div>
                    {formErrors.email && (
                      <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  {/* Country & Mobile Number */}
                  <div>
                    <label className="block text-white/80 mb-2 text-sm">Mobile Number</label>
                    <div className="flex gap-2">
                      {/* Country Code Selector */}
                      <div className="relative w-32" ref={countrySelectorRef}>
                        <button
                          type="button"
                          onClick={() => setShowCountrySelector(!showCountrySelector)}
                          className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:bg-white/10 focus:border-[#fcbf49]/50 focus:outline-none transition-all flex items-center justify-between"
                        >
                          <span className="flex items-center gap-2">
                            <span>{selectedCountryData?.flag}</span>
                            <span className="text-sm">{formData.countryCode}</span>
                          </span>
                          <Globe className="w-4 h-4 text-white/40" />
                        </button>

                        {/* Country Dropdown */}
                        <AnimatePresence>
                          {showCountrySelector && (
                            <motion.div
                              initial={{ opacity: 0, y: -10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -10, scale: 0.95 }}
                              transition={{ duration: 0.2 }}
                              className="absolute top-full left-0 right-0 mt-2 bg-[#1a1a2e] border border-white/10 rounded-xl shadow-2xl max-h-64 overflow-hidden z-50"
                            >
                              {/* Search Input */}
                              <div className="p-3 border-b border-white/10">
                                <div className="relative">
                                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                                  <input
                                    type="text"
                                    value={countrySearch}
                                    onChange={(e) => setCountrySearch(e.target.value)}
                                    className="w-full pl-10 pr-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:bg-white/10 focus:border-[#fcbf49]/50 focus:outline-none transition-all text-sm"
                                    placeholder="        Search ..."
                                  />
                                </div>
                              </div>

                              {/* Country List */}
                              <div className="max-h-48 overflow-y-auto scrollbar-hide">
                                {filteredCountries.map((country, index) => (
                                  <button
                                    key={index}
                                    type="button"
                                    onClick={() => selectCountry(country.code, country.country)}
                                    className="w-full px-4 py-2.5 text-left hover:bg-white/10 transition-colors flex items-center gap-3 border-b border-white/5 last:border-0"
                                  >
                                    {/* <span className="text-lg">{country.flag}</span> */}
                                    <span className="text-white text-sm flex-1">{country.country}</span>
                                    <span className="text-white/60 text-sm">{country.code}</span>
                                  </button>
                                ))}
                                {filteredCountries.length === 0 && (
                                  <div className="p-4 text-center text-white/60 text-sm">
                                    No countries found
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Phone Number */}
                      <div className="relative flex-1">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <input
                          name="mobile"
                          type="tel"
                          value={formData.mobile}
                          onChange={handleChange}
                          className={`w-full pl-12 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder-white/30 focus:bg-white/10 focus:outline-none transition-all ${formErrors.mobile
                            ? 'border-red-500/50 focus:border-red-500/50'
                            : 'border-white/10 focus:border-[#fcbf49]/50'
                            }`}
                          placeholder="1234567890"
                          required
                        />
                        {formErrors.mobile && (
                          <div className="absolute right-4 top-1/2 -translate-y-1/2">
                            <AlertCircle className="w-5 h-5 text-red-500" />
                          </div>
                        )}
                      </div>
                    </div>
                    {formErrors.mobile && (
                      <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {formErrors.mobile}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-white/80 mb-2 text-sm">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                      <input
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={handleChange}
                        className={`w-full pl-12 pr-12 py-3 bg-white/5 border rounded-xl text-white placeholder-white/30 focus:bg-white/10 focus:outline-none transition-all ${formErrors.password
                          ? 'border-red-500/50 focus:border-red-500/50'
                          : 'border-white/10 focus:border-[#fcbf49]/50'
                          }`}
                        placeholder="Create a strong password"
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

                    {/* Password Strength Indicator */}
                    {formData.password && (
                      <div className="mt-2">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                            <div
                              className={`h-full transition-all duration-300 ${passwordStrength <= 2 ? 'bg-red-500' :
                                passwordStrength <= 3 ? 'bg-yellow-500' :
                                  passwordStrength <= 4 ? 'bg-blue-500' : 'bg-green-500'
                                }`}
                              style={{ width: `${(passwordStrength / 5) * 100}%` }}
                            />
                          </div>
                          <span className={`text-xs ${passwordStrength <= 2 ? 'text-red-400' :
                            passwordStrength <= 3 ? 'text-yellow-400' :
                              passwordStrength <= 4 ? 'text-blue-400' : 'text-green-400'
                            }`}>
                            {passwordStrength <= 2 ? 'Weak' :
                              passwordStrength <= 3 ? 'Fair' :
                                passwordStrength <= 4 ? 'Good' : 'Strong'}
                          </span>
                        </div>
                      </div>
                    )}

                    {formErrors.password && (
                      <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {formErrors.password}
                      </p>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-white/80 mb-2 text-sm">Confirm Password</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                      <input
                        name="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className={`w-full pl-12 pr-12 py-3 bg-white/5 border rounded-xl text-white placeholder-white/30 focus:bg-white/10 focus:outline-none transition-all ${formErrors.confirmPassword
                          ? 'border-red-500/50 focus:border-red-500/50'
                          : formData.confirmPassword && formData.password === formData.confirmPassword
                            ? 'border-green-500/50 focus:border-green-500/50'
                            : 'border-white/10 focus:border-[#fcbf49]/50'
                          }`}
                        placeholder="Confirm your password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                      {formData.confirmPassword && formData.password === formData.confirmPassword && (
                        <div className="absolute right-12 top-1/2 -translate-y-1/2">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        </div>
                      )}
                    </div>
                    {formErrors.confirmPassword && (
                      <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {formErrors.confirmPassword}
                      </p>
                    )}
                  </div>

                  {/* Terms Checkbox */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleChange}
                        className={`w-5 h-5 mt-0.5 rounded border-white/20 bg-white/5 text-[#fcbf49] focus:ring-[#fcbf49]/50 ${formErrors.agreeTerms ? 'border-red-500/50' : ''
                          }`}
                        required
                      />
                      <span className="text-sm text-white/60 group-hover:text-white/80 transition-colors">
                        I agree to the{' '}
                        <button
                          type="button"
                          onClick={() => navigate('terms')}
                          className="text-[#fcbf49] hover:text-[#f77f00] transition-colors underline"
                        >
                          Terms & Conditions
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          onClick={() => navigate('privacy')}
                          className="text-[#fcbf49] hover:text-[#f77f00] transition-colors underline"
                        >
                          Privacy Policy
                        </button>
                      </span>
                    </label>
                    {formErrors.agreeTerms && (
                      <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {formErrors.agreeTerms}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    whileHover={!isPending ? { scale: 1.02 } : {}}
                    whileTap={!isPending ? { scale: 0.98 } : {}}
                    type="submit"
                    disabled={isPending}
                    className="w-full relative group overflow-hidden rounded-xl py-4 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#fcbf49]/50"
                    aria-label={isPending ? "Creating account, please wait..." : "Create account and get bonus"}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#fcbf49] to-[#f77f00] transition-transform group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#f77f00] to-[#e63946] opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative flex items-center justify-center gap-2 text-white font-medium">
                      {isPending ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Creating Account...</span>
                        </>
                      ) : (
                        <>
                          <span>Create Account & Get Bonus</span>
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </div>
                  </motion.button>
                </form>
              )}

              {/* Divider */}
              <div className="my-6 flex items-center gap-4">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-white/40 text-xs">OR</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              {/* Login Link */}
              <div className="text-center">
                <p className="text-white/60 text-sm">
                  Already have an account?{' '}
                  <button
                    onClick={() => navigate('login')}
                    className="text-[#fcbf49] hover:text-[#f77f00] transition-colors underline focus:outline-none focus:ring-2 focus:ring-[#fcbf49]/50 rounded"
                    aria-label="Navigate to login page"
                  >
                    Login
                  </button>
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
