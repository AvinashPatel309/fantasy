import { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Globe,
  Lock,
  User,
  Mail,
  Phone,
  Shield,
  Eye,
  Trash2,
  ChevronRight,
  Moon,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Screen } from '../App';

interface SettingsScreenProps {
  onNavigate: (screen: Screen) => void;
}

type ToggleSettingItem = {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value?: string;
  toggle: true;
  state: boolean;
  setState: React.Dispatch<React.SetStateAction<boolean>>;
  danger?: boolean;
};

type ActionSettingItem = {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value?: string;
  action: () => void;
  toggle?: false;
  danger?: boolean;
};

type SettingItem = ToggleSettingItem | ActionSettingItem;

interface SettingsSection {
  title: string;
  items: SettingItem[];
}

export function SettingsScreen({ onNavigate }: SettingsScreenProps) {
  const [notifications, setNotifications] = useState(true);
  const [soundEffects, setSoundEffects] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);

  const settingsSections: SettingsSection[] = [
    {
      title: 'Account',
      items: [
        {
          icon: User,
          label: 'Edit Profile',
          value: 'Update your personal information',
          action: () => onNavigate('profile'),
        },
        { icon: Mail, label: 'Email', value: 'user@example.com', action: () => { } },
        { icon: Phone, label: 'Phone Number', value: '+1 234 567 8900', action: () => { } },
        {
          icon: Lock,
          label: 'Change Password',
          value: 'Update your password',
          action: () => onNavigate('changePassword'),
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: Bell,
          label: 'Push Notifications',
          value: 'Get contest updates',
          toggle: true,
          state: notifications,
          setState: setNotifications,
        },
        {
          icon: soundEffects ? Volume2 : VolumeX,
          label: 'Sound Effects',
          value: 'App sound effects',
          toggle: true,
          state: soundEffects,
          setState: setSoundEffects,
        },
        {
          icon: darkMode ? Moon : Sun,
          label: 'Dark Mode',
          value: 'Toggle dark theme',
          toggle: true,
          state: darkMode,
          setState: setDarkMode,
        },
        { icon: Globe, label: 'Language', value: 'English', action: () => onNavigate('language') },
      ],
    },
    {
      title: 'Security',
      items: [
        {
          icon: Shield,
          label: 'Two-Factor Authentication',
          value: 'Add extra security',
          toggle: true,
          state: twoFactorAuth,
          setState: setTwoFactorAuth,
        },
        {
          icon: Eye,
          label: 'Privacy Settings',
          value: 'Manage your privacy',
          action: () => onNavigate('privacySettings'),
        },
        {
          icon: Lock,
          label: 'Security Questions',
          value: 'Set security questions',
          action: () => onNavigate('securityQuestions'),
        },
      ],
    },
    {
      title: 'Data',
      items: [
        {
          icon: Trash2,
          label: 'Clear Cache',
          value: 'Free up space',
          action: () => onNavigate('clearCache'),
          danger: true,
        },
        {
          icon: Trash2,
          label: 'Delete Account',
          value: 'Permanently delete',
          action: () => onNavigate('deleteAccount'),
          danger: true,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e]">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-[#e63946]/15 to-[#f77f00]/15 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '2s' }}
        ></div>
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>

        <div className="relative flex items-center gap-4">
          <button
            onClick={() => onNavigate('home')}
            className="w-11 h-11 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center border border-blue-500/30 backdrop-blur-xl">
              <Shield className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h1 className="text-white mb-0 text-lg">Settings</h1>
              <p className="text-white/60 mb-0 text-xs">Manage your preferences</p>
            </div>
          </div>
        </div>
      </div>

      {/* Settings List */}
      <div className="px-6 py-6 space-y-6">
        {settingsSections.map((section) => (
          <div key={section.title}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-5 bg-gradient-to-b from-[#e63946] to-[#f77f00] rounded-full"></div>
              <h3 className="text-white/80">{section.title}</h3>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 overflow-hidden">
              {section.items.map((item, index) => (
                <div key={index} className={index !== 0 ? 'border-t border-white/10' : ''}>
                  {'toggle' in item && item.toggle ? (
                    <div className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.danger ? 'bg-red-500/10' : 'bg-white/10'
                            }`}
                        >
                          <item.icon
                            className={`w-5 h-5 ${item.danger ? 'text-red-400' : 'text-white/60'
                              }`}
                          />
                        </div>
                        <div>
                          <p className={item.danger ? 'text-red-400' : 'text-white'}>
                            {item.label}
                          </p>
                          {item.value && <p className="text-white/50">{item.value}</p>}
                        </div>
                      </div>
                      <button
                        onClick={() => item.setState(!item.state)}
                        className={`relative w-12 h-6 rounded-full transition-all ${item.state
                          ? 'bg-gradient-to-r from-[#e63946] to-[#f77f00]'
                          : 'bg-white/20'
                          }`}
                      >
                        <div
                          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${item.state ? 'translate-x-6' : 'translate-x-0'
                            }`}
                        ></div>
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={item.action}
                      className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.danger ? 'bg-red-500/10' : 'bg-white/10'
                            }`}
                        >
                          <item.icon
                            className={`w-5 h-5 ${item.danger ? 'text-red-400' : 'text-white/60'
                              }`}
                          />
                        </div>
                        <div className="text-left">
                          <p className={item.danger ? 'text-red-400' : 'text-white'}>
                            {item.label}
                          </p>
                          {item.value && <p className="text-white/50">{item.value}</p>}
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-white/40" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* App Version */}
        <div className="text-center py-4">
          <p className="text-white/40">Version 1.0.0</p>
          <p className="text-white/30">© 2025 Fantasy Sports. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}