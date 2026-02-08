import { ArrowLeft, Lock, Shield, Eye, Database, UserCheck, AlertCircle, Mail } from 'lucide-react';
import type { Screen } from '../App'; 

interface PrivacyPolicyScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function PrivacyPolicyScreen({ onNavigate }: PrivacyPolicyScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-40 left-0 w-80 h-80 bg-gradient-to-tr from-[#fcbf49]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-blue-500/15 to-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>
        
        <div className="relative flex items-center gap-4">
          <button
            onClick={() => onNavigate('home')}
            className="w-11 h-11 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center border border-purple-500/30 backdrop-blur-xl">
              <Lock className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h1 className="text-white mb-0 text-lg">Privacy Policy</h1>
              <p className="text-white/60 mb-0 text-xs">Last updated: October 7, 2025</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-6 pb-24">
        {/* Introduction */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center border border-blue-500/30 flex-shrink-0">
              <Lock className="w-7 h-7 text-blue-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-white mb-3 text-lg">Your Privacy Matters</h2>
              <p className="text-gray-300 mb-0 text-xs">
                We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you use our fantasy sports platform.
              </p>
            </div>
          </div>
        </div>

        {/* Information We Collect */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-xl flex items-center justify-center border border-[#e63946]/30">
              <Database className="w-6 h-6 text-[#e63946]" />
            </div>
            <h2 className="text-white mb-0 text-lg">1. Information We Collect</h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Personal Information</h3>
              <p className="text-sm text-gray-300 mb-2">We collect information you provide directly:</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Name, email address, phone number, and date of birth</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Payment information and transaction history</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Identity verification documents (as required by law)</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Profile information including team names and preferences</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Automatically Collected Information</h3>
              <p className="text-sm text-gray-300 mb-2">We automatically collect certain information:</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Device information (IP address, browser type, operating system)</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Usage data (pages viewed, features used, time spent)</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Location data (to comply with state-specific regulations)</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-[#e63946] rounded-full mt-2 flex-shrink-0"></div>
                  <span>Cookies and similar tracking technologies</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* How We Use Your Information */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-xl flex items-center justify-center border border-purple-500/30">
              <Eye className="w-6 h-6 text-purple-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">2. How We Use Your Information</h2>
          </div>

          <div className="space-y-3">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Service Delivery</h3>
              <p className="text-sm text-gray-300 mb-0">
                To provide, maintain, and improve our fantasy sports platform, process transactions, manage contests, and deliver customer support.
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Legal Compliance</h3>
              <p className="text-sm text-gray-300 mb-0">
                To verify your identity, age, and location to ensure compliance with applicable laws and regulations, including anti-money laundering and responsible gaming requirements.
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Communication</h3>
              <p className="text-sm text-gray-300 mb-0">
                To send you important updates, promotional offers, contest results, and other information related to your account and our services.
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Security & Fraud Prevention</h3>
              <p className="text-sm text-gray-300 mb-0">
                To detect, prevent, and address fraud, unauthorized access, and other illegal activities that may harm you or our platform.
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="text-white mb-2">Analytics & Improvements</h3>
              <p className="text-sm text-gray-300 mb-0">
                To analyze usage patterns, understand user preferences, and improve our features, content, and overall user experience.
              </p>
            </div>
          </div>
        </div>

        {/* Data Sharing */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 rounded-xl flex items-center justify-center border border-[#fcbf49]/30">
              <UserCheck className="w-6 h-6 text-[#fcbf49]" />
            </div>
            <h2 className="text-white mb-0 text-lg">3. Information Sharing</h2>
          </div>

          <div className="bg-blue-500/10 rounded-xl p-4 border border-blue-500/20 mb-4">
            <p className="text-sm text-blue-200 mb-0">
              We do not sell your personal information to third parties. We only share your data in the following limited circumstances:
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
              <div className="flex-1">
                <h4 className="text-white mb-1">Service Providers</h4>
                <p className="text-sm text-gray-300 mb-0">Payment processors, analytics providers, and customer support tools that help us operate our platform</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
              <div className="flex-1">
                <h4 className="text-white mb-1">Legal Requirements</h4>
                <p className="text-sm text-gray-300 mb-0">When required by law, court order, or government regulations</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
              <div className="flex-1">
                <h4 className="text-white mb-1">Business Transfers</h4>
                <p className="text-sm text-gray-300 mb-0">In connection with mergers, acquisitions, or sale of assets (with appropriate safeguards)</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full mt-2 flex-shrink-0"></div>
              <div className="flex-1">
                <h4 className="text-white mb-1">With Your Consent</h4>
                <p className="text-sm text-gray-300 mb-0">When you explicitly authorize us to share your information</p>
              </div>
            </div>
          </div>
        </div>

        {/* Data Security */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center border border-green-500/30">
              <Shield className="w-6 h-6 text-green-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">4. Data Security</h2>
          </div>

          <div className="space-y-4">
            <p className="text-gray-300">
              We implement industry-standard security measures to protect your personal information:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <h4 className="text-white mb-2">Encryption</h4>
                <p className="text-sm text-gray-300 mb-0">All sensitive data is encrypted in transit and at rest using advanced encryption standards</p>
              </div>

              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <h4 className="text-white mb-2">Access Controls</h4>
                <p className="text-sm text-gray-300 mb-0">Strict access controls limit who can view or process your personal information</p>
              </div>

              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <h4 className="text-white mb-2">Regular Audits</h4>
                <p className="text-sm text-gray-300 mb-0">We conduct regular security audits and vulnerability assessments</p>
              </div>

              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <h4 className="text-white mb-2">Secure Payments</h4>
                <p className="text-sm text-gray-300 mb-0">Payment information is processed through PCI-DSS compliant payment gateways</p>
              </div>
            </div>
          </div>
        </div>

        {/* Your Rights */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 rounded-xl flex items-center justify-center border border-cyan-500/30">
              <UserCheck className="w-6 h-6 text-cyan-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">5. Your Rights</h2>
          </div>

          <div className="space-y-3">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h4 className="text-white mb-2">Access & Correction</h4>
              <p className="text-sm text-gray-300 mb-0">You can access and update your personal information through your account settings</p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h4 className="text-white mb-2">Data Deletion</h4>
              <p className="text-sm text-gray-300 mb-0">You can request deletion of your account and associated data (subject to legal retention requirements)</p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h4 className="text-white mb-2">Opt-Out</h4>
              <p className="text-sm text-gray-300 mb-0">You can opt-out of promotional communications at any time through your account settings</p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h4 className="text-white mb-2">Data Portability</h4>
              <p className="text-sm text-gray-300 mb-0">You can request a copy of your data in a portable format</p>
            </div>
          </div>
        </div>

        {/* Cookies */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500/20 to-amber-600/20 rounded-xl flex items-center justify-center border border-amber-500/30">
              <Database className="w-6 h-6 text-amber-400" />
            </div>
            <h2 className="text-white mb-0 text-lg">6. Cookies & Tracking</h2>
          </div>

          <p className="text-gray-300 mb-4">
            We use cookies and similar technologies to enhance your experience, analyze usage, and deliver personalized content. You can control cookie preferences through your browser settings.
          </p>

          <div className="bg-amber-500/10 rounded-xl p-4 border border-amber-500/20">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-200 mb-0">
                Disabling certain cookies may limit functionality and affect your user experience on our platform.
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl border border-blue-500/20 p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center border border-blue-500/30 flex-shrink-0">
              <Mail className="w-6 h-6 text-blue-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-white mb-3">Questions About Privacy?</h3>
              <p className="text-gray-300 mb-0">
                If you have questions or concerns about our Privacy Policy or how we handle your data, please contact our privacy team through the Help & Support section.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}