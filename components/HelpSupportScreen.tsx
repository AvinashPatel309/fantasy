import React, { useState } from 'react';
import { ArrowLeft, Search, MessageCircle, Mail, Phone, ChevronDown, ChevronUp, HelpCircle, Book, Video, Shield, Trophy, X, Send, CheckCircle } from 'lucide-react';
import type { Screen } from '../App'; 

interface HelpSupportScreenProps {
  onNavigate: (screen: Screen) => void;
  data?: {
    openSupportForm?: boolean;
    returnScreen?: Screen;
  };
}

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQ[] = [
  {
    category: 'Getting Started',
    question: 'How do I create my first team?',
    answer: 'To create your first team, select a match from the home screen, tap on "Create Team", and select 11 players within your budget. Make sure to choose players following the required composition: 1-3 wicketkeepers, 2-7 batsmen, 1-6 all-rounders, and 2-7 bowlers. After selecting players, choose your captain (2x points) and vice-captain (1.5x points).'
  },
  {
    category: 'Getting Started',
    question: 'What resources are available to help me get started?',
    answer: 'We offer comprehensive resources to help you: User Guide (step-by-step instructions), Tips to Win (winning strategies), Fair Play Policy (rules and guidelines), and Fantasy Point System (detailed scoring breakdowns). Access all these from Help & Support.'
  },
  {
    category: 'Getting Started',
    question: 'How can I contact support?',
    answer: 'You can reach our 24/7 support team via Live Chat for instant assistance or Email Support at support@fantasysports.com. Both options are available in the Help & Support section.'
  },
  {
    category: 'Deposits',
    question: 'What is the minimum deposit amount?',
    answer: 'The minimum deposit amount is 2 USDT. You can deposit using various payment methods including USDT (TRC20), USDT (ERC20), and other cryptocurrency options.'
  },
  {
    category: 'Deposits',
    question: 'How long does it take for deposits to be credited?',
    answer: 'Cryptocurrency deposits are typically credited within 5-15 minutes after blockchain confirmation. The exact time depends on network congestion and the number of confirmations required.'
  },
  {
    category: 'Deposits',
    question: 'Can I get bonus on my first deposit?',
    answer: 'Yes! New users receive a welcome bonus on their first deposit. The bonus amount is credited to your Bonus Balance and can be used to join contests. Check the Deposit screen for current bonus offers.'
  },
  {
    category: 'Deposits',
    question: 'What payment methods are accepted?',
    answer: 'We accept USDT via TRC20 and ERC20 networks. All transactions are in USDT cryptocurrency for fast, secure, and international payments.'
  },
  {
    category: 'Contests',
    question: 'What are the different types of contests?',
    answer: 'We offer several contest types: Practice Contests (free entry to learn), Mega Contests (large prize pools with many participants), Head to Head (compete against one player), Featured Contests (special contests with guaranteed prizes), and Small Leagues (smaller groups for better winning chances).'
  },
  {
    category: 'Contests',
    question: 'Which balance is used when joining contests?',
    answer: 'Contest entry fees are deducted in this priority: 1) Bonus Balance (if available), 2) Deposit Balance, 3) Winnings Balance. You can see the balance usage breakdown before confirming entry.'
  },
  {
    category: 'Contests',
    question: 'Can I join multiple contests with the same team?',
    answer: 'Yes! You can use the same team to join multiple contests. This allows you to maximize your team\'s potential across different contest types and prize pools.'
  },
  {
    category: 'Team Selection',
    question: 'What are the player selection rules?',
    answer: 'You must select exactly 11 players within a 100 credit budget. The composition rules are: minimum 4 and maximum 7 players from each team, 1-3 wicketkeepers, 2-7 batsmen, 1-6 all-rounders, and 2-7 bowlers. Your captain earns 2x points and vice-captain earns 1.5x points.'
  },
  {
    category: 'Team Selection',
    question: 'Can I edit my team after joining a contest?',
    answer: 'Yes, you can edit your team until the match deadline. Once the match starts, team changes are locked. You can create multiple teams and switch between them before the deadline.'
  },
  {
    category: 'Team Selection',
    question: 'How many teams can I create for one match?',
    answer: 'You can create multiple teams for a single match (up to 22 teams). Creating multiple teams with different player combinations increases your chances of winning across various contests.'
  },
  {
    category: 'Winnings & Withdrawal',
    question: 'When are contest winnings credited to my account?',
    answer: 'Winnings are automatically credited to your Winnings Balance within 1 hour after the match is officially concluded and all scores are verified. You will receive a notification once winnings are credited.'
  },
  {
    category: 'Winnings & Withdrawal',
    question: 'How are winnings calculated and distributed?',
    answer: 'Winnings are calculated based on your final rank in the contest and the prize pool distribution. The prize breakdown is shown in each contest details before you join. Higher ranks receive larger portions of the prize pool.'
  },
  {
    category: 'Winnings & Withdrawal',
    question: 'What is the minimum withdrawal amount?',
    answer: 'The minimum withdrawal amount is 5 USDT. This ensures economical processing while covering blockchain transaction fees. You can withdraw any amount above 5 USDT from your Winnings Balance.'
  },
  {
    category: 'Winnings & Withdrawal',
    question: 'How do I withdraw my winnings?',
    answer: 'Navigate to My Assets, tap on "Withdraw" from the Total Winnings card, enter the amount (minimum 5 USDT), provide your wallet address, and confirm. Withdrawals are processed within 24 hours.'
  },
  {
    category: 'Winnings & Withdrawal',
    question: 'Are there any withdrawal fees?',
    answer: 'A 2% withdrawal processing fee is charged on all withdrawals. Additionally, blockchain network fees (gas fees) may apply depending on the network used. All fees are clearly displayed before you confirm the withdrawal.'
  },
  {
    category: 'Winnings & Withdrawal',
    question: 'Can I withdraw my deposit balance?',
    answer: 'Yes, you can withdraw your unused deposit balance anytime. However, bonus balance cannot be withdrawn - it can only be used to join contests. Only winnings earned from contests are withdrawable.'
  },
  {
    category: 'Winnings & Withdrawal',
    question: 'How long do withdrawals take to process?',
    answer: 'Cryptocurrency withdrawals are typically processed within 24 hours. Once processed, blockchain confirmation takes 5-15 minutes. You can track your withdrawal status in the Transactions screen.'
  },
  {
    category: 'Winnings & Withdrawal',
    question: 'Do I need to verify my account before withdrawing?',
    answer: 'Yes, account verification is mandatory for all withdrawals. Go to Settings > Account Verification and upload your ID proof and address proof. Verification typically takes 24-48 hours.'
  },
  {
    category: 'Balance Types',
    question: 'What are the different balance types?',
    answer: 'Your account has three balance types: 1) Deposit Balance (your deposits), 2) Bonus Balance (promotional bonuses), and 3) Winnings Balance (contest winnings). Each has different usage rules and withdrawal eligibility.'
  },
  {
    category: 'Balance Types',
    question: 'Can I convert between balance types?',
    answer: 'You can convert Deposit Balance to Winnings Balance through the Convert feature in My Assets. This is useful if you want to consolidate balances. Note: Bonus Balance cannot be converted or withdrawn.'
  },
  {
    category: 'Points System',
    question: 'How are fantasy points calculated?',
    answer: 'Points are awarded based on player performance: runs, wickets, catches, strike rate, economy rate, etc. Different actions have different point values. Check the Fantasy Point System screen for detailed point breakdowns.'
  },
  {
    category: 'Points System',
    question: 'Why is my captain important?',
    answer: 'Your captain earns 2x points (double points) for all actions, while vice-captain earns 1.5x points. Choosing the right captain can significantly boost your total score and improve your contest ranking.'
  },
  {
    category: 'Account',
    question: 'How do I verify my account?',
    answer: 'To verify your account, go to Settings > Account Verification and upload the required documents (ID proof and address proof). Verification is mandatory before making any withdrawals.'
  },
  {
    category: 'Account',
    question: 'Is my personal and financial information secure?',
    answer: 'Yes, we use bank-grade encryption and security protocols to protect your data. We never share your information with third parties. Read our Privacy Policy for detailed information on data protection.'
  }
];

const supportOptions = [
  {
    icon: MessageCircle,
    title: 'Live Chat',
    description: 'Chat with our support team',
    color: 'from-blue-500 to-blue-600',
    action: 'chat'
  },
  {
    icon: Mail,
    title: 'Email Support',
    description: 'support@fantasysports.com',
    color: 'from-purple-500 to-purple-600',
    action: 'email'
  }
];

const resourceCategories = [
  { icon: Book, label: 'User Guide', color: 'text-blue-400', action: 'userGuide' },
  { icon: Video, label: 'Video Tutorials', color: 'text-purple-400', action: 'tutorials' },
  { icon: Shield, label: 'Fair Play Policy', color: 'text-green-400', action: 'fairPlay' },
  { icon: Trophy, label: 'Tips to Win', color: 'text-[#fcbf49]', action: 'howToWin' }
];

export function HelpSupportScreen({ onNavigate, data }: HelpSupportScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showSupportForm, setShowSupportForm] = useState(data?.openSupportForm || false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    subject: '',
    message: ''
  });

  // Get user data
  const user = JSON.parse(localStorage.getItem('fantasyUser') || '{}');

  // Initialize form with user data
  useState(() => {
    setFormData(prev => ({
      ...prev,
      name: user.name || '',
      email: user.email || ''
    }));
  });

  const categories = ['All', ...Array.from(new Set(faqs.map(faq => faq.category)))];

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const issueCategories = [
    'Account Issue',
    'Payment & Withdrawal',
    'Team Creation',
    'Contest Related',
    'Technical Problem',
    'Point System Query',
    'Other'
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create support ticket
    const ticket = {
      id: `TICKET-${Date.now()}`,
      ...formData,
      userId: user.email,
      status: 'Open',
      priority: 'Medium',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Save to localStorage (simulating backend)
    const existingTickets = JSON.parse(localStorage.getItem('supportTickets') || '[]');
    existingTickets.push(ticket);
    localStorage.setItem('supportTickets', JSON.stringify(existingTickets));

    // Show success message
    setFormSubmitted(true);
    
    // Reset form and navigate back after 3 seconds
    setTimeout(() => {
      setShowSupportForm(false);
      setFormSubmitted(false);
      setFormData({
        name: user.name || '',
        email: user.email || '',
        category: '',
        subject: '',
        message: ''
      });
      // Navigate back to return screen if specified
      if (data?.returnScreen) {
        onNavigate(data.returnScreen);
      }
    }, 3000);
  };

  const handleCloseForm = () => {
    setShowSupportForm(false);
    // Navigate back to return screen if specified
    if (data?.returnScreen) {
      onNavigate(data.returnScreen);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e]">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-purple-500/15 to-blue-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-[#fcbf49]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>
        
        <div className="relative flex items-center gap-4 mb-6">
          <button
            onClick={() => onNavigate(data?.returnScreen || 'home')}
            className="w-11 h-11 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-2xl flex items-center justify-center border border-[#e63946]/30 backdrop-blur-xl">
              <HelpCircle className="w-5 h-5 text-[#e63946]" />
            </div>
            <div>
              <h1 className="text-white mb-0 text-lg">Help & Support</h1>
              <p className="text-white/60 mb-0 text-xs">We're here to help you 24/7</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
          <input
            type="text"
            placeholder="Search for help..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-12 py-3.5 text-white placeholder-white/50 focus:outline-none focus:border-[#e63946]/50 focus:bg-white/15 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
            >
              <X className="w-4 h-4 text-white/70" />
            </button>
          )}
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Contact Support Options */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-5 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
            <h3 className="text-white">Contact Us</h3>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {supportOptions.map((option, index) => (
              <button
                key={index}
                onClick={() => setShowSupportForm(true)}
                className="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 p-4 hover:border-white/20 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${option.color} rounded-lg flex items-center justify-center`}>
                    <option.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-white mb-1">{option.title}</p>
                    <p className="text-white/60">{option.description}</p>
                  </div>
                  <ChevronDown className="w-5 h-5 text-white/40 group-hover:translate-x-1 transition-transform rotate-[-90deg]" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-5 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
            <h3 className="text-white">Resources</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {resourceCategories.map((resource, index) => (
              <button
                key={index}
                onClick={() => {
                  if (resource.action === 'userGuide') onNavigate('userGuide');
                  if (resource.action === 'fairPlay') onNavigate('fairPlay');
                  if (resource.action === 'howToWin') onNavigate('tipsToWin');
                }}
                className="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 p-4 hover:border-white/20 transition-all group"
              >
                <resource.icon className={`w-8 h-8 ${resource.color} mb-2`} />
                <p className="text-white">{resource.label}</p>
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-5 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
            <h3 className="text-white">Frequently Asked Questions</h3>
          </div>

          {/* Category Filters */}
          <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="space-y-3">
            {filteredFAQs.length === 0 ? (
              <div className="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 p-8 text-center">
                <HelpCircle className="w-12 h-12 text-white/30 mx-auto mb-4" />
                <p className="text-white/60">No FAQs found</p>
              </div>
            ) : (
              filteredFAQs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                    className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-all"
                  >
                    <div className="flex items-start gap-3 flex-1 text-left">
                      <HelpCircle className="w-5 h-5 text-[#e63946] mt-1 flex-shrink-0" />
                      <p className="text-white">{faq.question}</p>
                    </div>
                    {expandedFAQ === index ? (
                      <ChevronUp className="w-5 h-5 text-white/60 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-white/60 flex-shrink-0" />
                    )}
                  </button>
                  {expandedFAQ === index && (
                    <div className="px-4 pb-4 pt-0">
                      <div className="pl-8 border-l-2 border-[#e63946]/30">
                        <p className="text-white/70 leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Still Need Help */}
        <div className="bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 backdrop-blur-xl rounded-xl border border-[#e63946]/20 p-6 text-center">
          <MessageCircle className="w-12 h-12 text-[#e63946] mx-auto mb-4" />
          <h3 className="text-white mb-2">Still need help?</h3>
          <p className="text-white/60 mb-4">Our support team is here to assist you 24/7</p>
          <button 
            onClick={() => setShowSupportForm(true)}
            className="bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-[#e63946]/20 transition-all"
          >
            Contact Support
          </button>
        </div>
      </div>

      {/* Support Form Modal */}
      {showSupportForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1a1a2e] rounded-2xl border border-white/10 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {!formSubmitted ? (
              <>
                {/* Modal Header */}
                <div className="sticky top-0 bg-gradient-to-r from-[#e63946] to-[#f77f00] px-6 py-4 flex items-center justify-between border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-white" />
                    </div>
                    <h2 className="text-white">Submit Support Request</h2>
                  </div>
                  <button
                    onClick={handleCloseForm}
                    className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>

                {/* Modal Body */}
                <form onSubmit={handleFormSubmit} className="p-6 space-y-5">
                  {/* User Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white mb-2">Your Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#e63946] transition-all"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label className="block text-white mb-2">Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#e63946] transition-all"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  {/* Issue Category */}
                  <div>
                    <label className="block text-white mb-2">Issue Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#e63946] transition-all"
                    >
                      <option value="" className="bg-[#1a1a2e]">Select a category</option>
                      {issueCategories.map((cat) => (
                        <option key={cat} value={cat} className="bg-[#1a1a2e]">
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-white mb-2">Subject</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#e63946] transition-all"
                      placeholder="Brief description of your issue"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-white mb-2">Detailed Message</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={6}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#e63946] transition-all resize-none"
                      placeholder="Please describe your issue in detail. Include any relevant information such as error messages, transaction IDs, or steps to reproduce the problem."
                    />
                  </div>

                  {/* Info Banner */}
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-blue-200 mb-1">Average Response Time: 2-4 hours</p>
                        <p className="text-blue-200/70">Our support team will review your request and get back to you via email.</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowSupportForm(false)}
                      className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-6 py-3 rounded-xl transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-[#e63946]/20 transition-all flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      Submit Request
                    </button>
                  </div>
                </form>
              </>
            ) : (
              /* Success Message */
              <div className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/30">
                  <CheckCircle className="w-10 h-10 text-green-400" />
                </div>
                <h2 className="text-white mb-3 text-lg">Request Submitted Successfully!</h2>
                <p className="text-white/70 mb-6 text-xs">
                  Your support ticket has been created. Our team will review your request and respond to your email within 2-4 hours.
                </p>
                <div className="bg-white/5 rounded-xl p-4 border border-white/10 mb-6">
                  <p className="text-white/60 mb-1">Your Ticket ID</p>
                  <p className="text-white">TICKET-{Date.now()}</p>
                </div>
                <button
                  onClick={() => {
                    setShowSupportForm(false);
                    setFormSubmitted(false);
                  }}
                  className="bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white px-8 py-3 rounded-xl hover:shadow-lg hover:shadow-[#e63946]/20 transition-all"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}