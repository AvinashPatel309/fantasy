import { ArrowLeft, Shield, CheckCircle, Scale, MapPin, FileText } from 'lucide-react';

interface LegalityScreenProps {
  onNavigate: (screen: any) => void;
}

const countries = [
  { name: 'Afghanistan', flag: '🇦🇫' },
  { name: 'Australia', flag: '🇦🇺' },
  { name: 'Bangladesh', flag: '🇧🇩' },
  { name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { name: 'India', flag: '🇮🇳' },
  { name: 'Ireland', flag: '🇮🇪' },
  { name: 'New Zealand', flag: '🇳🇿' },
  { name: 'Pakistan', flag: '🇵🇰' },
  { name: 'South Africa', flag: '🇿🇦' },
  { name: 'Sri Lanka', flag: '🇱🇰' },
  { name: 'West Indies', flag: '🌴' },
  { name: 'Zimbabwe', flag: '🇿🇼' },
];

export function LegalityScreen({ onNavigate }: LegalityScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-40 left-0 w-80 h-80 bg-gradient-to-tr from-[#fcbf49]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-blue-500/15 to-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>
        
        <div className="relative flex items-center gap-4">
          <button
            onClick={() => onNavigate('more')}
            className="w-11 h-11 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center border border-green-500/30 backdrop-blur-xl">
              <Scale className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h1 className="text-white mb-0 text-lg">Legality</h1>
              <p className="text-white/60 mb-0 text-xs">Understanding fantasy sports regulations</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-6 pb-24">
        {/* Main Info Card */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6 overflow-hidden">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center border border-green-500/30 flex-shrink-0">
              <Shield className="w-8 h-8 text-green-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-white mb-3">International Fantasy Sports Platform</h2>
              <p className="text-gray-300 mb-4">
                Our platform operates internationally, providing skill-based fantasy sports services to cricket enthusiasts worldwide. We maintain strict compliance with international gaming regulations and operate only in locations where fantasy sports are legally recognized as games of skill.
              </p>
              <div className="flex items-start gap-3 bg-green-500/10 rounded-xl p-4 border border-green-500/20">
                <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-300 mb-0">
                  We provide our services globally to users in countries where fantasy sports are legally permitted, enabling participants to compete in paid contests using their cricket knowledge, analytical skills, and strategic expertise.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Framework */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
            <h2 className="text-white mb-0 text-lg">Global Legal Framework</h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-lg flex items-center justify-center border border-blue-500/30 flex-shrink-0 mt-1">
                  <Scale className="w-5 h-5 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white mb-2">Skill-Based Competition</h3>
                  <p className="text-sm text-gray-300 mb-0">
                    Fantasy cricket is universally recognized as a game of skill that requires extensive knowledge of player statistics, match conditions, team compositions, pitch behavior, weather factors, and strategic decision-making. Success is determined by analytical ability and cricket expertise, not random chance.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-lg flex items-center justify-center border border-purple-500/30 flex-shrink-0 mt-1">
                  <FileText className="w-5 h-5 text-purple-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white mb-2">International Compliance</h3>
                  <p className="text-sm text-gray-300 mb-0">
                    We adhere to international best practices and legal frameworks governing skill-based gaming platforms. Our operations comply with regulations across multiple regions, ensuring lawful and transparent service delivery to our global user base.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 rounded-lg flex items-center justify-center border border-[#fcbf49]/30 flex-shrink-0 mt-1">
                  <Shield className="w-5 h-5 text-[#fcbf49]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white mb-2">Regional Awareness</h3>
                  <p className="text-sm text-gray-300 mb-0">
                    We implement geo-verification and comply with specific regulations in each operating territory. Service availability and features are tailored to meet local legal requirements, with restricted access in locations where fantasy sports are not permitted.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Reach */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center border border-green-500/30">
              <MapPin className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="text-white mb-0">Global Cricket Community</h3>
              <p className="text-sm text-gray-400 mb-0">Serving cricket fans across continents</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {countries.map((country, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white/5 rounded-xl p-3 border border-white/10 hover:border-green-500/30 transition-all"
              >
                <span className="text-2xl">{country.flag}</span>
                <span className="text-sm text-gray-300">{country.name}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 bg-blue-500/10 rounded-xl p-4 border border-blue-500/20">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-300 mb-0">
                We serve cricket enthusiasts across cricket-playing nations where fantasy sports participation is legally permitted. Our platform continuously evaluates regulatory developments to expand services responsibly to additional markets.
              </p>
            </div>
          </div>
        </div>

        {/* Responsible Gaming */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
            <h2 className="text-white mb-0 text-lg">Responsible Gaming Principles</h2>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3 bg-white/5 rounded-xl p-4 border border-white/10">
              <Shield className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-white mb-1">Age Verification</h4>
                <p className="text-sm text-gray-300 mb-0">
                  Participation in paid contests is restricted to individuals aged 18 years or above. We implement rigorous identity and age verification protocols aligned with international standards.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white/5 rounded-xl p-4 border border-white/10">
              <Shield className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-white mb-1">Fair Play & Transparency</h4>
                <p className="text-sm text-gray-300 mb-0">
                  Our platform operates with complete transparency through published rules, secure payment processing, audited random selection processes, and equitable competition structures for all participants worldwide.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white/5 rounded-xl p-4 border border-white/10">
              <Shield className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-white mb-1">User Protection Measures</h4>
                <p className="text-sm text-gray-300 mb-0">
                  We provide comprehensive responsible gaming tools including deposit limits, self-exclusion options, timeout features, and access to international gaming support resources to promote healthy participation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl border border-blue-500/20 p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center border border-blue-500/30 flex-shrink-0">
              <FileText className="w-6 h-6 text-blue-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-white mb-3">Legal Notice</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>This is an international fantasy sports platform serving users globally</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Minimum age requirement: 18 years or the legal age of majority in your location, whichever is higher</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Fantasy sports regulations and legality vary significantly across countries and regions</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Users are responsible for ensuring compliance with laws applicable in their country or region</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>We employ geo-verification and identity verification to ensure regulatory compliance</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Service features and availability may differ based on your country of residence</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Our policies are updated regularly to reflect evolving international regulations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}