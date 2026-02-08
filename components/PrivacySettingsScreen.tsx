import { useState } from 'react';
import { ArrowLeft, Eye, Lock, Users, Activity, MapPin, Bell } from 'lucide-react';
import type { Screen } from '../App';

interface PrivacySettingsScreenProps {
  onNavigate: (screen: Screen) => void;
}
type ToggleSetting = {
  icon: any;
  label: string;
  description: string;
  type: 'toggle';
  value: boolean;
  setValue: React.Dispatch<React.SetStateAction<boolean>>;
};

type SelectSetting = {
  icon: any;
  label: string;
  description: string;
  type: 'select';
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  options: { value: string; label: string }[];
};

type Setting = ToggleSetting | SelectSetting;


export function PrivacySettingsScreen({ onNavigate }: PrivacySettingsScreenProps) {
  const [profileVisibility, setProfileVisibility] = useState('public');
  const [showStats, setShowStats] = useState(true);
  const [showActivity, setShowActivity] = useState(true);
  const [showLocation, setShowLocation] = useState(false);
  const [allowMessages, setAllowMessages] = useState(true);
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);

  const privacySections: {
    title: string;
    settings: Setting[];
  }[] = [
      {
        title: 'Profile Privacy',
        settings: [
          {
            icon: Eye,
            label: 'Profile Visibility',
            description: 'Who can see your profile',
            type: 'select',
            value: profileVisibility,
            setValue: setProfileVisibility,
            options: [
              { value: 'public', label: 'Everyone' },
              { value: 'friends', label: 'Friends Only' },
              { value: 'private', label: 'Only Me' }
            ]
          },
          {
            icon: Activity,
            label: 'Show Statistics',
            description: 'Display your game stats',
            type: 'toggle',
            value: showStats,
            setValue: setShowStats
          },
          {
            icon: Users,
            label: 'Show Activity',
            description: 'Show your recent activity',
            type: 'toggle',
            value: showActivity,
            setValue: setShowActivity
          }
        ]
      },
      {
        title: 'Location & Data',
        settings: [
          {
            icon: MapPin,
            label: 'Share Location',
            description: 'Allow location-based features',
            type: 'toggle',
            value: showLocation,
            setValue: setShowLocation
          }
        ]
      },
      {
        title: 'Communication',
        settings: [
          {
            icon: Bell,
            label: 'Allow Messages',
            description: 'Receive messages from other users',
            type: 'toggle',
            value: allowMessages,
            setValue: setAllowMessages
          },
          {
            icon: Activity,
            label: 'Online Status',
            description: 'Show when you\'re online',
            type: 'toggle',
            value: showOnlineStatus,
            setValue: setShowOnlineStatus
          }
        ]
      }
    ];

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
              <h1 className="text-white text-lg">Privacy Settings</h1>
              <p className="text-white/60 text-xs">Manage your privacy preferences</p>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Sections */}
      <div className="px-6 py-6 space-y-6">
        {privacySections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="space-y-3">
            <h3 className="text-white/70 px-2">{section.title}</h3>

            <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden">
              {section.settings.map((setting, settingIndex) => (
                <div
                  key={settingIndex}
                  className={`p-4 ${settingIndex !== section.settings.length - 1 ? 'border-b border-white/10' : ''
                    }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                        <setting.icon className="w-5 h-5 text-white/60" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white">{setting.label}</p>
                        <p className="text-white/50">{setting.description}</p>
                      </div>
                    </div>

                    {setting.type === 'toggle' && (
                      <button
                        onClick={() => setting.setValue(!setting.value)}
                        className={`relative w-12 h-6 rounded-full transition-all ${setting.value
                            ? 'bg-gradient-to-r from-[#f77f00] to-[#fcbf49]'
                            : 'bg-white/20'
                          }`}
                      >
                        <div
                          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${setting.value ? 'right-1' : 'left-1'
                            }`}
                        ></div>
                      </button>
                    )}

                    {setting.type === 'select' && (
                      <select
                        value={setting.value}
                        onChange={(e) => setting.setValue(e.target.value)}
                        className="px-3 py-2 bg-white/10 text-white rounded-lg border border-white/20 focus:border-[#f77f00] focus:outline-none"
                      >
                        {setting.options?.map((option) => (
                          <option key={option.value} value={option.value} className="bg-[#1a1a2e]">
                            {option.label}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Info Card */}
      <div className="mx-6 mb-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
        <div className="flex gap-3">
          <Lock className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-white/90">Your Privacy Matters</p>
            <p className="text-white/60">We respect your privacy and give you full control over your personal information. You can change these settings anytime.</p>
          </div>
        </div>
      </div>
    </div>
  );
}