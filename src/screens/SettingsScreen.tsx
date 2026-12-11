import React, { useState } from 'react';
import { useTwinY } from '../context/TwinYContext';
import { RequestVerificationModal } from '../components/RequestVerificationModal';
import { Settings, Moon, Sun, Shield, FileText, Lock, LogOut, Info, X, ShieldCheck } from 'lucide-react';

export const SettingsScreen: React.FC = () => {
  const { darkMode, setDarkMode, currentUser, logout, setActiveScreen } = useTwinY();
  const [modalPolicy, setModalPolicy] = useState<'terms' | 'privacy' | null>(null);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);

  return (
    <div className="flex-1 min-h-screen border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-20 px-4 py-3.5">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Settings className="w-5 h-5 text-indigo-500" />
          <span>Settings & Preferences</span>
        </h1>
      </div>

      <div className="p-4 sm:p-6 flex flex-col gap-6 max-w-2xl">
        {/* Appearance Section */}
        <div className="bg-slate-50 dark:bg-[#1E293B]/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col gap-4">
          <h2 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            {darkMode ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
            <span>Appearance & Theme</span>
          </h2>
          <div className="flex items-center justify-between">
            <div>
              <span className="font-semibold text-sm text-slate-900 dark:text-white block">Dark Mode</span>
              <span className="text-xs text-slate-500">Toggle dark / light theme aesthetics</span>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-14 h-8 rounded-full transition p-1 flex items-center ${darkMode ? 'bg-indigo-600 justify-end' : 'bg-slate-300 justify-start'}`}
            >
              <div className="w-6 h-6 rounded-full bg-white shadow-md"></div>
            </button>
          </div>
        </div>

        {/* Policies & Legal & Verification */}
        <div className="bg-slate-50 dark:bg-[#1E293B]/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col gap-4">
          <h2 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-indigo-500" />
            <span>Policies & Verification</span>
          </h2>
          <div className="flex flex-col gap-2">
            <button 
              onClick={() => setIsVerifyModalOpen(true)}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition text-left"
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-indigo-500" />
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">Request Verification Badge</span>
              </div>
              <span className="text-xs text-indigo-500 font-semibold">Apply →</span>
            </button>



            <button 
              onClick={() => setModalPolicy('terms')}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition text-left"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">Terms of Service</span>
              </div>
              <span className="text-xs text-indigo-500 font-semibold">View →</span>
            </button>

            <button 
              onClick={() => setModalPolicy('privacy')}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition text-left"
            >
              <div className="flex items-center gap-3">
                <Lock className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">Privacy Policy</span>
              </div>
              <span className="text-xs text-indigo-500 font-semibold">View →</span>
            </button>
          </div>
        </div>

        {/* About TwinY */}
        <div className="bg-slate-50 dark:bg-[#1E293B]/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col gap-3">
          <h2 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Info className="w-5 h-5 text-indigo-500" />
            <span>About TwinY</span>
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            TwinY is a modern microblogging and social networking platform. Connect, Share, Express.
          </p>
          <div className="text-[11px] text-slate-400 font-mono">Version 2.4.0 (Production Release)</div>
        </div>

        {currentUser && (
          <button
            onClick={logout}
            className="flex items-center justify-center gap-2 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 hover:bg-rose-100 font-bold text-sm transition"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout @{currentUser.username}</span>
          </button>
        )}
      </div>

      {/* Policy Modal */}
      {modalPolicy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-[#1E293B] w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-700">
              <h2 className="font-bold text-lg text-slate-900 dark:text-white capitalize">
                {modalPolicy === 'terms' ? 'Terms of Service' : 'Privacy Policy'}
              </h2>
              <button onClick={() => setModalPolicy(null)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-h-[70vh] overflow-y-auto flex flex-col gap-4">
              {modalPolicy === 'terms' ? (
                <>
                  <p>Welcome to TwinY! By accessing or using our platform, you agree to be bound by these Terms of Service.</p>
                  <p>1. <strong>User Conduct:</strong> You agree not to post inappropriate, abusive, or harmful content. Respect all members of the community.</p>
                  <p>2. <strong>Intellectual Property:</strong> All content posted remains yours, but you grant TwinY a license to display it within the network.</p>
                  <p>3. <strong>Account Termination:</strong> We reserve the right to suspend or terminate accounts that violate our community standards.</p>
                </>
              ) : (
                <>
                  <p>Your privacy is critically important to us at TwinY.</p>
                  <p>1. <strong>Information We Collect:</strong> We collect profile information, posts, comments, and direct messages necessary to provide our social services.</p>
                  <p>2. <strong>Data Security:</strong> We employ robust security measures and encryption to protect your data across devices.</p>
                  <p>3. <strong>Your Rights:</strong> You may edit your profile, delete your posts, or export your data at any time.</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <RequestVerificationModal isOpen={isVerifyModalOpen} onClose={() => setIsVerifyModalOpen(false)} />
    </div>
  );
};
