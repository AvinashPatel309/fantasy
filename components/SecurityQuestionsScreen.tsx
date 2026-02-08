import { useState } from 'react';
import { ArrowLeft, Lock, AlertCircle, Check } from 'lucide-react';
import type { Screen } from '../App'; 

interface SecurityQuestionsScreenProps {
  onNavigate: (screen: Screen) => void;
}

const securityQuestions = [
  "What was the name of your first pet?",
  "What is your mother's maiden name?",
  "What was the name of your first school?",
  "In what city were you born?",
  "What is your favorite book?",
  "What was your childhood nickname?",
  "What is the name of your favorite teacher?",
  "What street did you grow up on?",
  "What is your favorite sports team?",
  "What was the make of your first car?"
];

export function SecurityQuestionsScreen({ onNavigate }: SecurityQuestionsScreenProps) {
  const [question1, setQuestion1] = useState('');
  const [answer1, setAnswer1] = useState('');
  const [question2, setQuestion2] = useState('');
  const [answer2, setAnswer2] = useState('');
  const [question3, setQuestion3] = useState('');
  const [answer3, setAnswer3] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    if (!question1 || !answer1 || !question2 || !answer2 || !question3 || !answer3) {
      return;
    }

    // Save security questions logic here
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      onNavigate('settings');
    }, 2000);
  };

  const isFormValid = question1 && answer1 && question2 && answer2 && question3 && answer3;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e]">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-[#e63946]/15 to-[#f77f00]/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>
        
        <div className="relative flex items-center gap-4">
          <button
            onClick={() => onNavigate('settings')}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f77f00] to-[#fcbf49] flex items-center justify-center">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white text-lg">Security Questions</h1>
              <p className="text-white/60 text-xs">Set up recovery questions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-gradient-to-r from-[#06d6a0] to-[#1b9aaa] rounded-full shadow-2xl animate-slide-in-up">
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-white" />
            <p className="text-white">Security questions saved successfully</p>
          </div>
        </div>
      )}

      {/* Form */}
      <div className="px-6 py-6 space-y-6">
        {/* Info Card */}
        <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-white/90">Why Security Questions?</p>
              <p className="text-white/60">Security questions help you recover your account if you forget your password. Choose questions only you know the answers to.</p>
            </div>
          </div>
        </div>

        {/* Question 1 */}
        <div className="space-y-3">
          <label className="text-white/70">Security Question 1</label>
          <select
            value={question1}
            onChange={(e) => setQuestion1(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:border-[#f77f00] focus:outline-none transition-all"
          >
            <option value="" className="bg-[#1a1a2e]">Select a question</option>
            {securityQuestions.map((q, index) => (
              <option key={index} value={q} className="bg-[#1a1a2e]">{q}</option>
            ))}
          </select>
          
          <input
            type="text"
            placeholder="Your answer"
            value={answer1}
            onChange={(e) => setAnswer1(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:border-[#f77f00] focus:outline-none transition-all"
          />
        </div>

        {/* Question 2 */}
        <div className="space-y-3">
          <label className="text-white/70">Security Question 2</label>
          <select
            value={question2}
            onChange={(e) => setQuestion2(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:border-[#f77f00] focus:outline-none transition-all"
          >
            <option value="" className="bg-[#1a1a2e]">Select a question</option>
            {securityQuestions.filter(q => q !== question1).map((q, index) => (
              <option key={index} value={q} className="bg-[#1a1a2e]">{q}</option>
            ))}
          </select>
          
          <input
            type="text"
            placeholder="Your answer"
            value={answer2}
            onChange={(e) => setAnswer2(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:border-[#f77f00] focus:outline-none transition-all"
          />
        </div>

        {/* Question 3 */}
        <div className="space-y-3">
          <label className="text-white/70">Security Question 3</label>
          <select
            value={question3}
            onChange={(e) => setQuestion3(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:border-[#f77f00] focus:outline-none transition-all"
          >
            <option value="" className="bg-[#1a1a2e]">Select a question</option>
            {securityQuestions.filter(q => q !== question1 && q !== question2).map((q, index) => (
              <option key={index} value={q} className="bg-[#1a1a2e]">{q}</option>
            ))}
          </select>
          
          <input
            type="text"
            placeholder="Your answer"
            value={answer3}
            onChange={(e) => setAnswer3(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:border-[#f77f00] focus:outline-none transition-all"
          />
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={!isFormValid}
          className={`w-full py-4 rounded-xl transition-all text-center ${
            isFormValid
              ? 'bg-gradient-to-r from-[#f77f00] to-[#fcbf49] text-white hover:shadow-lg hover:shadow-[#f77f00]/30'
              : 'bg-white/10 text-white/40 cursor-not-allowed'
          }`}
        >
          Save Security Questions
        </button>

        {/* Warning Card */}
        <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-white/90">Important Reminder</p>
              <p className="text-white/60">Remember your answers exactly as you enter them. They are case-sensitive and will be required for account recovery.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}