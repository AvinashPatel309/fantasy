import React, { useState, useEffect } from 'react';
import { ArrowLeft, User, Mail, Phone, Calendar, Shield, Camera, Save, X, Globe, ChevronDown, Share2 } from 'lucide-react';
import { toast } from 'sonner';
import { useGetProfile, useEditProfile } from "../src/services/user.service";
import type { Screen } from '../App';

interface ProfileScreenProps {
  onNavigate: (screen: Screen) => void;
}

// Cricket-playing nations with their country codes
const cricketCountries = [
  { name: 'India', code: '+91' },
  { name: 'Australia', code: '+61' },
  { name: 'England', code: '+44' },
  { name: 'Pakistan', code: '+92' },
  { name: 'South Africa', code: '+27' },
  { name: 'New Zealand', code: '+64' },
  { name: 'West Indies', code: '+1' },
  { name: 'Sri Lanka', code: '+94' },
  { name: 'Bangladesh', code: '+880' },
  { name: 'Afghanistan', code: '+93' },
  { name: 'Zimbabwe', code: '+263' },
  { name: 'Ireland', code: '+353' },
  { name: 'Scotland', code: '+44' },
  { name: 'Netherlands', code: '+31' },
  { name: 'UAE', code: '+971' },
  { name: 'Nepal', code: '+977' },
  { name: 'Oman', code: '+968' },
  { name: 'Papua New Guinea', code: '+675' },
  { name: 'Namibia', code: '+264' },
  { name: 'USA', code: '+1' },
];

export function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const { mutateAsync: fetchProfile } = useGetProfile();
  const { mutateAsync: saveProfile } = useEditProfile();

  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    country: '',
    countryCode: '',
    mobile: '',
    dob: '',
    team: 'Team Champions',
    image: '',
    referralCode: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const [imagePreview, setImagePreview] = useState(profileData.image);

  useEffect(() => {
    fetchProfile()
      .then((res) => {
        const data = res.data;
        setProfileData({
          name: data.name || "",
          email: data.email || "",
          country: data.country || "",
          countryCode: profileData.countryCode || "",
          mobile: data.mobile || "",
          dob: data.dob || "",
          team: data.team || "Team Champions",
          image: data.image || "",
          referralCode: data.refercode || "",
          address: data.address || "",
          city: data.city || "",
          pincode: data.pincode || "",
          state: data.state || "",
        });
        setImagePreview(data.image || "");
      })
      .catch(() => {
        toast.error("Failed to fetch profile data");
      });
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setProfileData({ ...profileData, image: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    try {
      const res = await saveProfile({
        name: profileData.name,
        email: profileData.email,
        country: profileData.country,
        mobile: profileData.mobile,
        dob: profileData.dob,
        team: profileData.team,
        image: profileData.image,
        refercode: profileData.referralCode,
        state: profileData.state,
        city: profileData.city,
        address: profileData.address,
        pincode: profileData.pincode,
      });

      if (Array.isArray(res) && res[0].status === 1) {
        toast.success(res[0].msg);
        setTimeout(() => onNavigate('home'), 1500);
      } else {
        toast.error(res[0]?.msg || "Failed to save profile"); // Show failure message
      }
    } catch (err) {
      // If saveProfile throws an error (network/server)
      toast.error("Failed to save profile");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-40 left-0 w-80 h-80 bg-gradient-to-tr from-[#fcbf49]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      {/* Header */}
      <div className="sticky top-0 z-20 bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-purple-500/15 to-pink-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>

        <div className="relative max-w-2xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('home')}
                className="w-11 h-11 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="w-5 h-5 text-white" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#009C1A]/20 to-[#007A15]/20 rounded-2xl flex items-center justify-center border border-[#009C1A]/30 backdrop-blur-xl">
                  <User className="w-5 h-5 text-[#009C1A]" />
                </div>
                <div>
                  <h2 className="text-white mb-0 text-lg">Edit Profile</h2>
                  <p className="text-white/60 mb-0 text-xs">Update your personal information</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleSave}
              className="px-4 py-2 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white text-sm rounded-2xl hover:from-[#f77f00] hover:to-[#fcbf49] transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 flex items-center gap-1.5 whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>

          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-6 py-8 relative">
        {/* Profile Picture Section */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 mb-4 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#e63946]/10 via-transparent to-[#f77f00]/10 opacity-20 group-hover:opacity-30 transition-opacity"></div>

          <div className="relative flex flex-col items-center">
            <div className="relative mb-6">
              {/* Profile Picture */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#e63946] via-[#f77f00] to-[#fcbf49] rounded-full animate-pulse"></div>
                <div className="relative m-1 w-32 h-32 bg-gradient-to-br from-white to-gray-100 rounded-full flex items-center justify-center shadow-2xl overflow-hidden">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-16 h-16 text-[#009C1A]" />
                  )}
                </div>
              </div>

              {/* Upload Button */}
              <label className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-br from-[#e63946] to-[#f77f00] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer">
                <Camera className="w-5 h-5 text-white" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              {/* Remove Picture Button */}
              {imagePreview && (
                <button
                  onClick={() => {
                    setImagePreview('');
                    setProfileData({ ...profileData, image: '' });
                  }}
                  className="absolute top-0 right-0 w-8 h-8 bg-red-500/90 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              )}
            </div>

            <p className="text-sm text-gray-400 text-center">
              Click the camera icon to upload a profile picture
            </p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          {/* Full Name */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-5 hover:border-white/20 transition-all">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-lg flex items-center justify-center border border-blue-500/30">
                <User className="w-5 h-5 text-blue-400" />
              </div>
              <span className="text-sm text-gray-400">Full Name</span>
            </label>
            <input
              type="text"
              value={profileData.name}
              onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
              className="w-full bg-white/10 text-white px-4 py-3 rounded-xl border border-white/20 focus:border-[#e63946] focus:outline-none transition-all"
              placeholder="Enter your full name"
            />
          </div>

          {/* Email */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-5 hover:border-white/20 transition-all">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-lg flex items-center justify-center border border-purple-500/30">
                <Mail className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-sm text-gray-400">Email Address</span>
            </label>
            <input
              type="email"
              value={profileData.email}
              onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
              className="w-full bg-white/10 text-white px-4 py-3 rounded-xl border border-white/20 focus:border-[#e63946] focus:outline-none transition-all"
              placeholder="Enter your email"
            />
          </div>

          {/* Country */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-5 hover:border-white/20 transition-all">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 rounded-lg flex items-center justify-center border border-cyan-500/30">
                <Globe className="w-5 h-5 text-cyan-400" />
              </div>
              <span className="text-sm text-gray-400">Country</span>
            </label>
            <div className="relative">
              <select
                value={profileData.country}
                onChange={(e) => {
                  const selectedCountry = cricketCountries.find(c => c.name === e.target.value);
                  setProfileData({
                    ...profileData,
                    country: e.target.value,
                    countryCode: selectedCountry?.code || ''
                  });
                }}
                className="w-full bg-white/10 text-white px-4 py-3 rounded-xl border border-white/20 focus:border-[#e63946] focus:outline-none transition-all appearance-none cursor-pointer"
              >
                {cricketCountries.map((country) => (
                  <option key={country.name} value={country.name} className="bg-[#1a1a2e] text-white">
                    {country.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Mobile Number */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-5 hover:border-white/20 transition-all">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-lg flex items-center justify-center border border-green-500/30">
                <Phone className="w-5 h-5 text-green-400" />
              </div>
              <span className="text-sm text-gray-400">Mobile Number</span>
            </label>
            <div className="flex gap-2">
              <div className="relative">
                <select
                  value={profileData.countryCode}
                  onChange={(e) => setProfileData({ ...profileData, countryCode: e.target.value })}
                  className="bg-white/10 text-white px-3 py-3 rounded-xl border border-white/20 focus:border-[#e63946] focus:outline-none transition-all appearance-none cursor-pointer pr-8"
                >
                  {cricketCountries.map((country) => (
                    <option key={country.code + country.name} value={country.code} className="bg-[#1a1a2e] text-white">
                      {country.code}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
              <input
                type="tel"
                value={profileData.mobile}
                onChange={(e) => setProfileData({ ...profileData, mobile: e.target.value.replace(/\D/g, '') })}
                className="flex-1 bg-white/10 text-white px-4 py-3 w-full rounded-xl border border-white/20 focus:border-[#e63946] focus:outline-none transition-all"
                placeholder="Enter mobile number"
              />
            </div>
          </div>

          {/* Date of Birth */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-5 hover:border-white/20 transition-all">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-lg flex items-center justify-center border border-orange-500/30">
                <Calendar className="w-5 h-5 text-orange-400" />
              </div>
              <span className="text-sm text-gray-400">Date of Birth</span>
            </label>
            <input
              type="date"
              value={profileData.dob}
              onChange={(e) => setProfileData({ ...profileData, dob: e.target.value })}
              className="w-full bg-white/10 text-white px-4 py-3 rounded-xl border border-white/20 focus:border-[#e63946] focus:outline-none transition-all"
            />
          </div>

          {/* Address */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-5 hover:border-white/20 transition-all">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-lg flex items-center justify-center border border-green-500/30">
                <Mail className="w-5 h-5 text-green-400" />
              </div>
              <span className="text-sm text-gray-400">Address</span>
            </label>
            <input
              type="text"
              value={profileData.address || ""}
              onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
              className="w-full bg-white/10 text-white px-4 py-3 rounded-xl border border-white/20 focus:border-[#e63946] focus:outline-none transition-all"
              placeholder="Enter your address"
            />
          </div>
          {/* City */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-5 hover:border-white/20 transition-all">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 rounded-lg flex items-center justify-center border border-cyan-500/30">
                <Globe className="w-5 h-5 text-cyan-400" />
              </div>
              <span className="text-sm text-gray-400">City</span>
            </label>
            <input
              type="text"
              value={profileData.city || ""}
              onChange={(e) => setProfileData({ ...profileData, city: e.target.value })}
              className="w-full bg-white/10 text-white px-4 py-3 rounded-xl border border-white/20 focus:border-[#e63946] focus:outline-none transition-all"
              placeholder="Enter your city"
            />
          </div>


          {/* State */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-5 hover:border-white/20 transition-all">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-lg flex items-center justify-center border border-purple-500/30">
                <Shield className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-sm text-gray-400">State</span>
            </label>
            <input
              type="text"
              value={profileData.state || ""}
              onChange={(e) => setProfileData({ ...profileData, state: e.target.value })}
              className="w-full bg-white/10 text-white px-4 py-3 rounded-xl border border-white/20 focus:border-[#e63946] focus:outline-none transition-all"
              placeholder="Enter your state"
            />
          </div>

          {/* Pincode */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-5 hover:border-white/20 transition-all">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-lg flex items-center justify-center border border-orange-500/30">
                <Calendar className="w-5 h-5 text-orange-400" />
              </div>
              <span className="text-sm text-gray-400">Pincode</span>
            </label>
            <input
              type="text"
              value={profileData.pincode || ""}
              onChange={(e) => setProfileData({ ...profileData, pincode: e.target.value.replace(/\D/g, '') })}
              className="w-full bg-white/10 text-white px-4 py-3 rounded-xl border border-white/20 focus:border-[#e63946] focus:outline-none transition-all"
              placeholder="Enter your pincode"
            />
          </div>

          {/* Team Name */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-5 hover:border-white/20 transition-all">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#fcbf49]/20 to-[#f77f00]/20 rounded-lg flex items-center justify-center border border-[#fcbf49]/30">
                <Shield className="w-5 h-5 text-[#fcbf49]" />
              </div>
              <div className="flex-1">
                <span className="text-sm text-gray-400">Team Name</span>
              </div>
            </label>
            <input
              type="text"
              value={profileData.team}
              onChange={(e) => setProfileData({ ...profileData, team: e.target.value })}
              className="w-full text-white px-4 py-3 rounded-xl border bg-white/10 border-white/20 focus:border-[#e63946] focus:outline-none transition-all"
              placeholder="Enter your team name"
              maxLength={20}
            />
          </div>

          {/* Referral Code */}
          <div className="bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/5 backdrop-blur-xl rounded-2xl border border-[#e63946]/30 p-5 hover:border-[#e63946]/50 transition-all">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#e63946]/20 to-[#f77f00]/20 rounded-lg flex items-center justify-center border border-[#e63946]/30">
                <Share2 className="w-5 h-5 text-[#e63946]" />
              </div>
              <div className="flex-1">
                <span className="text-sm text-gray-300">Your Referral Code</span>
                <p className="text-xs text-white/50 mb-0">Cannot be changed</p>
              </div>
            </label>
            <input
              type="text"
              value={profileData.referralCode}
              disabled
              className="w-full bg-white/10 text-white px-4 py-3 rounded-xl border border-white/20 cursor-not-allowed font-mono text-lg tracking-wider"
              placeholder="REFERRAL CODE"
            />
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8 pb-8">
          <button
            onClick={() => onNavigate('home')}
            className="flex-1 text-xs px-6 py-3 bg-white/10 backdrop-blur-xl text-white rounded-xl border border-white/20 hover:bg-white/20 transition-all hover:scale-105 active:scale-95"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 text-xs   px-6 py-3 rounded-xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white hover:from-[#f77f00] hover:to-[#fcbf49] shadow-lg hover:shadow-xl"
          >
            <Save className="w-5 h-5" />
            <span className=''>Save Changes</span>
          </button>
        </div>

      </div>
    </div>
  );
}