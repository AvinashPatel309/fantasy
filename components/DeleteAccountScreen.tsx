import { useState } from 'react';
import { ArrowLeft, AlertTriangle, Trash2, Lock, X} from 'lucide-react';
import type { Screen } from '../App'; 

interface DeleteAccountScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function DeleteAccountScreen({ onNavigate }: DeleteAccountScreenProps) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const [password, setPassword] = useState('');
  const [deleting, setDeleting] = useState(false);

  const consequences = [
    'All your teams and contests will be permanently deleted',
    'Your account balance will be forfeited',
    'All your match history and statistics will be lost',
    'You will lose access to all ongoing contests',
    'This action cannot be undone'
  ];

  const handleDeleteAccount = async () => {
    if (confirmText !== 'DELETE' || !password) {
      return;
    }

    setDeleting(true);
    
    // Simulate account deletion
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Clear user data and redirect to login
    localStorage.removeItem('fantasyUser');
    setDeleting(false);
    setShowConfirmModal(false);
    onNavigate('login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e]">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-[#e63946]/15 to-red-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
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
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
              <Trash2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white text-lg">Delete Account</h1>
              <p className="text-white/60 text-xs">Permanently delete your account</p>
            </div>
          </div>
        </div>
      </div>

      {/* Warning Card */}
      <div className="px-6 pt-6">
        <div className="p-6 bg-red-500/10 border-2 border-red-500/30 rounded-xl">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <h3 className="text-red-400 mb-2">Warning: This action is permanent!</h3>
              <p className="text-white/70">Once you delete your account, there is no going back. Please be certain before proceeding.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Consequences List */}
      <div className="px-6 py-6">
        <h3 className="text-white mb-4">What you'll lose:</h3>
        <div className="space-y-3">
          {consequences.map((consequence, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl"
            >
              <X className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-white/80">{consequence}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Alternative Options */}
      <div className="px-6 pb-6">
        <h3 className="text-white mb-4">Consider these alternatives:</h3>
        <div className="space-y-3">
          <button
            onClick={() => onNavigate('settings')}
            className="w-full p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 transition-all text-left"
          >
            <p className="text-white">Update Privacy Settings</p>
            <p className="text-white/50">Control who can see your profile and activity</p>
          </button>
          
          <button
            onClick={() => onNavigate('settings')}
            className="w-full p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 transition-all text-left"
          >
            <p className="text-white">Take a Break</p>
            <p className="text-white/50">Temporarily deactivate your account instead</p>
          </button>
        </div>
      </div>

      {/* Delete Button */}
      <div className="px-6 pb-8">
        <button
          onClick={() => setShowConfirmModal(true)}
          className="w-full py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl hover:shadow-lg hover:shadow-red-500/30 transition-all"
        >
          <div className="flex items-center justify-center gap-2">
            <Trash2 className="w-5 h-5" />
            <span>Continue to Delete Account</span>
          </div>
        </button>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e] rounded-2xl max-w-md w-full p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h3 className="text-white">Confirm Deletion</h3>
                  <p className="text-white/60">This cannot be undone</p>
                </div>
              </div>
              <button
                onClick={() => setShowConfirmModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="text-white/70 mb-2 block">
                  Type "DELETE" to confirm
                </label>
                <input
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder="DELETE"
                  className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:border-red-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="text-white/70 mb-2 block">
                  Enter your password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full pl-12 pr-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:border-red-500 focus:outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={confirmText !== 'DELETE' || !password || deleting}
                className="flex-1 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl hover:shadow-lg hover:shadow-red-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {deleting ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Deleting...</span>
                  </div>
                ) : (
                  'Delete Account'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}