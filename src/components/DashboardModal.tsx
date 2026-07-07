import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { X, Trash2, Calendar, Download, Crown, Zap, Shield, Sparkles, AlertCircle, CheckCircle2, Loader2, Eye, EyeOff } from 'lucide-react';

interface HistoryItem {
  id: string;
  name: string;
  original: string;
  processed: string;
  timestamp: number;
}

interface DashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onSelectHistory: (item: HistoryItem) => void;
  onDeleteHistoryItem: (id: string) => void;
  onUpgradeClick: () => void;
}

export const DashboardModal: React.FC<DashboardModalProps> = ({
  isOpen,
  onClose,
  history,
  onSelectHistory,
  onDeleteHistoryItem,
  onUpgradeClick,
}) => {
  const { 
    user, 
    isPro, 
    credits, 
    updateProfile, 
    updateEmail, 
    updatePassword, 
    deleteAccount 
  } = useAuth();

  if (!isOpen || !user) return null;

  const [activeTab, setActiveTab] = useState<'overview' | 'settings'>('overview');
  const [fullName, setFullName] = useState(user.user_metadata?.full_name || '');
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  const [profileLoading, setProfileLoading] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [showSettingsPassword, setShowSettingsPassword] = useState(false);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [deleteConfirmInput, setDeleteConfirmInput] = useState('');

  const [settingsError, setSettingsError] = useState<string | null>(null);
  const [settingsSuccess, setSettingsSuccess] = useState<string | null>(null);

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }) + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    setProfileLoading(true);
    setSettingsError(null);
    setSettingsSuccess(null);

    try {
      await updateProfile(fullName);
      setSettingsSuccess('Profile updated successfully!');
    } catch (err: any) {
      setSettingsError(err.message || 'Failed to update profile.');
    } finally {
      setProfileLoading(false);
    }
  };

  const handleUpdateEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.trim() || newEmail === user.email) return;

    setEmailLoading(true);
    setSettingsError(null);
    setSettingsSuccess(null);

    try {
      await updateEmail(newEmail);
      setSettingsSuccess('Confirmation link sent! Please check your new email to verify changes.');
      setNewEmail('');
    } catch (err: any) {
      setSettingsError(err.message || 'Failed to update email address.');
    } finally {
      setEmailLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setSettingsError('Password must be at least 6 characters long.');
      return;
    }

    setPasswordLoading(true);
    setSettingsError(null);
    setSettingsSuccess(null);

    try {
      await updatePassword(newPassword);
      setSettingsSuccess('Password updated successfully!');
      setNewPassword('');
    } catch (err: any) {
      setSettingsError(err.message || 'Failed to update password.');
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirmInput !== 'DELETE') return;

    setDeleteLoading(true);
    setSettingsError(null);
    setSettingsSuccess(null);

    try {
      await deleteAccount();
      onClose();
    } catch (err: any) {
      setSettingsError(err.message || 'Failed to delete account.');
      setDeleteLoading(false);
    }
  };

  const totalCredits = isPro ? 100 : 5;
  const creditPercentage = (credits / totalCredits) * 100;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-2xl liquid-glass-highlight rounded-3xl overflow-hidden border border-white/10 p-6 sm:p-8 z-10 animate-fade-in shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-white/55 hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/5 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-white">
            <Crown className="w-5 h-5 text-white/80" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">User Dashboard</h2>
            <p className="text-xs text-white/40">Manage your subscription, credits, and processed history</p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-white/5 mb-6 text-xs font-semibold tracking-wider uppercase select-none">
          <button 
            onClick={() => {
              setActiveTab('overview');
              setSettingsError(null);
              setSettingsSuccess(null);
            }}
            className={`py-2.5 px-4 border-b-2 transition-all cursor-pointer ${
              activeTab === 'overview' 
                ? 'border-white text-white' 
                : 'border-transparent text-white/40 hover:text-white/75'
            }`}
          >
            Overview
          </button>
          <button 
            onClick={() => {
              setActiveTab('settings');
              setSettingsError(null);
              setSettingsSuccess(null);
              setFullName(user.user_metadata?.full_name || '');
              setNewEmail('');
              setNewPassword('');
              setShowDeleteConfirmation(false);
              setDeleteConfirmInput('');
            }}
            className={`py-2.5 px-4 border-b-2 transition-all cursor-pointer ${
              activeTab === 'settings' 
                ? 'border-white text-white' 
                : 'border-transparent text-white/40 hover:text-white/75'
            }`}
          >
            Settings
          </button>
        </div>

        {/* Tab Content Panels */}
        {activeTab === 'overview' ? (
          /* Overview Panel */
          <div className="flex-1 overflow-y-auto space-y-6 pr-1 custom-scrollbar">
            
            {/* Top Panel: Plan & Credits Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              
              {/* Card 1: Subscription Info */}
              <div className="liquid-glass border border-white/5 rounded-2xl p-5 flex flex-col justify-between hover:border-white/10 transition-all duration-300">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-white/40 uppercase">Your Plan</span>
                  <div className="flex items-center gap-2 mt-1.5">
                    {isPro ? (
                      <>
                        <div className="w-7 h-7 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400">
                          <Crown className="w-4 h-4" />
                        </div>
                        <span className="text-lg font-bold text-white tracking-tight">Pro Membership</span>
                      </>
                    ) : (
                      <>
                        <div className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/60">
                          <Zap className="w-4 h-4" />
                        </div>
                        <span className="text-lg font-bold text-white/80 tracking-tight">Free Tier Plan</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs text-white/40 mt-2 leading-relaxed">
                    {isPro 
                      ? 'Enjoy priority processing, unlimited HD downloads, and 100 monthly removals.'
                      : 'Get 5 free background removals monthly. Upgrade to Pro for high-priority processing.'}
                  </p>
                </div>

                {!isPro && (
                  <button
                    onClick={onUpgradeClick}
                    className="mt-4 w-full bg-white text-black hover:bg-white/95 active:scale-95 text-xs font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-white/5 cursor-pointer"
                  >
                    <Crown className="w-3.5 h-3.5 fill-current" />
                    Upgrade to Pro (₹99/mo)
                  </button>
                )}
              </div>

              {/* Card 2: Credits Left */}
              <div className="liquid-glass border border-white/5 rounded-2xl p-5 flex flex-col justify-between hover:border-white/10 transition-all duration-300">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-white/40 uppercase">Removals Credits</span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-3xl font-extrabold text-white">{credits}</span>
                    <span className="text-sm font-medium text-white/30">/ {totalCredits} left</span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-white/5 h-2 rounded-full mt-4 overflow-hidden border border-white/[0.02]">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        credits === 0 
                          ? 'bg-red-500' 
                          : isPro 
                          ? 'bg-gradient-to-r from-amber-400 to-yellow-500' 
                          : 'bg-white/40'
                      }`}
                      style={{ width: `${creditPercentage}%` }}
                    />
                  </div>
                </div>

                <div className="text-[10px] text-white/35 flex items-center gap-1.5 mt-4">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Credits reset monthly on billing date.</span>
                </div>
              </div>

            </div>

            {/* History List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white/50">Removed Background History</h3>
                <span className="text-xs text-white/30">{history.length} items</span>
              </div>

              {history.length === 0 ? (
                <div className="h-44 flex flex-col items-center justify-center text-center p-6 border border-dashed border-white/10 rounded-2xl bg-white/[0.01]">
                  <Sparkles className="w-6 h-6 text-white/20 mb-2" />
                  <p className="text-xs font-semibold text-white/50">No processed history yet</p>
                  <p className="text-[10px] text-white/30 mt-1 max-w-[220px]">
                    Images you background-remove will appear here for easy download tracking.
                  </p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-3 font-sans">
                  {history.map((item) => (
                    <div 
                      key={item.id}
                      className="group border border-white/5 hover:border-white/10 rounded-xl bg-white/[0.01] hover:bg-white/[0.03] p-2.5 transition-all duration-200 flex gap-3.5 items-center relative overflow-hidden"
                    >
                      {/* Thumbnail preview */}
                      <div 
                        onClick={() => {
                          onSelectHistory(item);
                          onClose();
                        }}
                        className="w-14 h-14 rounded-lg border border-white/10 overflow-hidden checkerboard shrink-0 cursor-pointer"
                      >
                        <img 
                          src={item.processed} 
                          alt="thumbnail" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-250"
                        />
                      </div>

                      {/* Metadata & Actions */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                        <div className="cursor-pointer" onClick={() => {
                          onSelectHistory(item);
                          onClose();
                        }}>
                          <h4 className="text-xs font-bold text-white/80 truncate group-hover:text-white transition-colors">
                            {item.name}
                          </h4>
                          <div className="flex items-center gap-1 text-[9px] text-white/30 mt-0.5">
                            <Calendar className="w-3 h-3" />
                            <span>{formatDate(item.timestamp)}</span>
                          </div>
                        </div>

                        {/* Bottom button tray */}
                        <div className="flex items-center gap-2 mt-2">
                          {/* Download */}
                          <a 
                            href={item.processed}
                            download={`${item.name.substring(0, item.name.lastIndexOf('.')) || item.name}_no_bg.png`}
                            className="text-[10px] text-white/50 hover:text-white flex items-center gap-0.5 transition-colors cursor-pointer"
                          >
                            <Download className="w-3 h-3" />
                            <span>Download</span>
                          </a>
                          <span className="text-white/10 text-[9px]">|</span>
                          {/* Delete */}
                          <button 
                            onClick={() => onDeleteHistoryItem(item.id)}
                            className="text-[10px] text-white/30 hover:text-red-400 flex items-center gap-0.5 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        ) : (
          /* Settings Panel */
          <div className="flex-1 overflow-y-auto space-y-6 pr-1 custom-scrollbar font-sans">
            {settingsError && (
              <div className="flex items-start gap-2 bg-red-500/10 border border-red-500/25 rounded-2xl p-3.5 text-xs text-red-400 animate-pulse">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{settingsError}</span>
              </div>
            )}
            {settingsSuccess && (
              <div className="flex items-start gap-2 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl p-3.5 text-xs text-emerald-400">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{settingsSuccess}</span>
              </div>
            )}

            {/* Profile Info Form */}
            <div className="liquid-glass border border-white/5 rounded-2xl p-5 space-y-4 font-sans">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Customize Profile</h3>
              <form onSubmit={handleUpdateProfile} className="space-y-3.5">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    disabled={profileLoading}
                    className="w-full bg-white/[0.02] border border-white/5 focus:border-white/20 text-white text-sm rounded-xl py-2.5 px-4 outline-none transition-all placeholder:text-white/20"
                  />
                </div>
                <button
                  type="submit"
                  disabled={profileLoading || fullName.trim() === (user.user_metadata?.full_name || '')}
                  className="bg-white text-black hover:bg-white/95 active:scale-95 disabled:opacity-50 disabled:active:scale-100 text-xs font-bold py-2.5 px-5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-white/5"
                >
                  {profileLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Save Changes'}
                </button>
              </form>
            </div>

            {/* Change Email Form */}
            <div className="liquid-glass border border-white/5 rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Change Email Address</h3>
              <form onSubmit={handleUpdateEmail} className="space-y-3.5">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">New Email</label>
                  <input
                    type="email"
                    placeholder="new-email@example.com"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    disabled={emailLoading}
                    className="w-full bg-white/[0.02] border border-white/5 focus:border-white/20 text-white text-sm rounded-xl py-2.5 px-4 outline-none transition-all placeholder:text-white/20"
                  />
                </div>
                <button
                  type="submit"
                  disabled={emailLoading || !newEmail.trim() || newEmail === user.email}
                  className="bg-white text-black hover:bg-white/95 active:scale-95 disabled:opacity-50 disabled:active:scale-100 text-xs font-bold py-2.5 px-5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-white/5"
                >
                  {emailLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Update Email'}
                </button>
              </form>
            </div>

            {/* Change Password Form */}
            <div className="liquid-glass border border-white/5 rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Change Password</h3>
              <form onSubmit={handleUpdatePassword} className="space-y-3.5">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">New Password</label>
                  <div className="relative">
                    <input
                      type={showSettingsPassword ? 'text' : 'password'}
                      placeholder="•••••••• (Min 6 characters)"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      disabled={passwordLoading}
                      className="w-full bg-white/[0.02] border border-white/5 focus:border-white/20 text-white text-sm rounded-xl py-2.5 pl-4 pr-11 outline-none transition-all placeholder:text-white/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSettingsPassword(!showSettingsPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/35 hover:text-white transition-colors cursor-pointer"
                    >
                      {showSettingsPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                    </button>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={passwordLoading || !newPassword || newPassword.length < 6}
                  className="bg-white text-black hover:bg-white/95 active:scale-95 disabled:opacity-50 disabled:active:scale-100 text-xs font-bold py-2.5 px-5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-white/5"
                >
                  {passwordLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Update Password'}
                </button>
              </form>
            </div>

            {/* Danger Zone: Delete Account */}
            <div className="border border-red-500/25 bg-red-500/[0.02] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider font-sans">Danger Zone</h3>
              <p className="text-xs text-white/40 leading-relaxed font-sans">
                Permanently delete your account. This action cannot be undone. All your background removal history, account settings, and remaining credits will be lost immediately.
              </p>
              
              {!showDeleteConfirmation ? (
                <button
                  onClick={() => setShowDeleteConfirmation(true)}
                  className="bg-red-500/10 hover:bg-red-500/20 active:scale-95 text-red-400 text-xs font-bold py-2.5 px-5 rounded-xl border border-red-500/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Delete Account
                </button>
              ) : (
                <div className="space-y-3 pt-2 border-t border-white/5">
                  <p className="text-xs font-bold text-red-400/90 font-sans">
                    Are you absolutely sure? Type <span className="font-mono bg-red-500/10 px-1.5 py-0.5 rounded text-white border border-red-500/25">DELETE</span> below to confirm.
                  </p>
                  <input
                    type="text"
                    placeholder="Type DELETE"
                    value={deleteConfirmInput}
                    onChange={(e) => setDeleteConfirmInput(e.target.value)}
                    className="w-full bg-red-500/[0.03] border border-red-500/20 focus:border-red-500/40 text-white text-sm rounded-xl py-2.5 px-4 outline-none transition-all placeholder:text-white/20"
                  />
                  <div className="flex gap-3">
                    <button
                      onClick={handleDeleteAccount}
                      disabled={deleteConfirmInput !== 'DELETE' || deleteLoading}
                      className="bg-red-600 hover:bg-red-500 active:scale-95 disabled:opacity-50 disabled:active:scale-100 text-white text-xs font-bold py-2.5 px-5 rounded-xl transition-all cursor-pointer shadow-lg shadow-red-500/5"
                    >
                      {deleteLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Permanently Delete My Account'}
                    </button>
                    <button
                      onClick={() => {
                        setShowDeleteConfirmation(false);
                        setDeleteConfirmInput('');
                      }}
                      className="bg-white/5 hover:bg-white/10 active:scale-95 text-white/80 text-xs font-bold py-2.5 px-5 rounded-xl transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
