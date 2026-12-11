import React, { useState } from 'react';
import { useTwinY } from '../context/TwinYContext';
import { VerificationRequest } from '../types';
import { ShieldCheck, X, FileText, Upload, Sparkles } from 'lucide-react';

interface RequestVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RequestVerificationModal: React.FC<RequestVerificationModalProps> = ({ isOpen, onClose }) => {
  const { currentUser, showToast } = useTwinY();

  const [accountCategory, setAccountCategory] = useState('Individual');
  const [orgType, setOrgType] = useState('PUBLIC_FIG');
  const [displayName, setDisplayName] = useState(currentUser?.fullName || '');
  const [badgeTier, setBadgeTier] = useState<'Grey' | 'Gold' | 'Blue' | 'Pink'>('Blue');
  const [docName, setDocName] = useState('ID_Proof.pdf');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      showToast('Please enter your legal or display name');
      return;
    }

    const newReq: VerificationRequest = {
      requestId: `ver_${Math.floor(100 + Math.random() * 900)}`,
      userId: currentUser ? currentUser.id : 'usr_9999',
      accountCategory,
      orgType,
      displayName,
      badgeTier,
      domainDocsCheck: 'Pending Check',
      decision: 'Pending',
      reviewerNote: 'Submitted by user, awaiting review',
      docsUrl: `https://private-r2.twiny.app/kyc/${docName}`
    };

    const saved = localStorage.getItem('twiny_verifications');
    let list: VerificationRequest[] = [];
    if (saved) {
      try { list = JSON.parse(saved); } catch { /* ignore */ }
    }
    list.unshift(newReq);
    localStorage.setItem('twiny_verifications', JSON.stringify(list));

    showToast('Verification request submitted successfully! 🛡️');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-[#1E293B] w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-indigo-500" />
            <h2 className="font-bold text-lg text-slate-900 dark:text-white">Request Account Verification</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4 max-h-[75vh] overflow-y-auto">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Account Category</label>
            <select
              value={accountCategory}
              onChange={(e) => setAccountCategory(e.target.value)}
              className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white text-sm rounded-xl px-3 py-2.5 border border-slate-200 dark:border-slate-800 focus:outline-none"
            >
              <option value="Individual">Individual</option>
              <option value="Organization">Organization</option>
              <option value="Government">Government</option>
              <option value="Official">Official</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Organization Type</label>
            <select
              value={orgType}
              onChange={(e) => setOrgType(e.target.value)}
              className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white text-sm rounded-xl px-3 py-2.5 border border-slate-200 dark:border-slate-800 focus:outline-none"
            >
              <option value="PUBLIC_FIG">Public Figure / Journalist (PUBLIC_FIG)</option>
              <option value="NEWS_MEDIA">News Media (NEWS_MEDIA)</option>
              <option value="EDU_ACAD">Educational / Academic (EDU_ACAD)</option>
              <option value="NGO_NONPROFIT">NGO / Nonprofit (NGO_NONPROFIT)</option>
              <option value="GOVT_INST">Government Institution (GOVT_INST)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Legal / Display Name</label>
            <input
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="e.g. John Doe"
              className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white text-sm rounded-xl px-3 py-2.5 border border-slate-200 dark:border-slate-800 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Desired Badge Tier</label>
            <select
              value={badgeTier}
              onChange={(e) => setBadgeTier(e.target.value as any)}
              className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white text-sm rounded-xl px-3 py-2.5 border border-slate-200 dark:border-slate-800 focus:outline-none"
            >
              <option value="Blue">Blue Badge (Creators & Public Figures)</option>
              <option value="Gold">Gold Badge (Brands & Organizations)</option>
              <option value="Grey">Grey Badge (Government & Official Accounts)</option>
              <option value="Pink">Pink Badge (Influencers & Lifestyle)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Upload Verification Document (PDF / ID)</label>
            <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
              <Upload className="w-5 h-5 text-indigo-500 shrink-0" />
              <input
                type="file"
                accept=".pdf,.png,.jpg"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setDocName(file.name);
                }}
                className="w-full text-xs text-slate-500 dark:text-slate-400 file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-600 dark:file:bg-indigo-950/50 dark:file:text-indigo-400 hover:file:bg-indigo-100 cursor-pointer"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-500/25 transition text-sm flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Submit Verification Request</span>
          </button>
        </form>
      </div>
    </div>
  );
};
