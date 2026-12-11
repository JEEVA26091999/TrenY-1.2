import React, { useState } from 'react';
import { useTwinY } from '../context/TwinYContext';
import { Post, User } from '../types';
import { 
  X, 
  ChevronRight, 
  AlertTriangle, 
  CheckCircle2, 
  EyeOff, 
  VolumeX, 
  UserX, 
  ArrowLeft 
} from 'lucide-react';

interface ReportModalProps {
  post: Post;
  author: User;
  isOpen: boolean;
  onClose: () => void;
  onHidePost: (postId: string) => void;
  onMuteUser: (userId: string) => void;
}

const REPORT_CATEGORIES = [
  { id: 'spam', label: 'Spam or Fake Engagement', desc: 'Bot posts, repetitive links, scams', sub: ['Bot / automated activity', 'Repetitive spam links', 'Financial scam or phishing'] },
  { id: 'hate', label: 'Hate Speech & Harassment', desc: 'Abuse, bullying, targeted attacks', sub: ['Targeting me personally', 'Targeting someone else', 'Sharing private info / doxxing'] },
  { id: 'violence', label: 'Violence & Dangerous Content', desc: 'Threats, self-harm, graphic violence', sub: ['Threats of physical harm', 'Self-harm or suicide encouragement', 'Graphic violence or gore'] },
  { id: 'nudity', label: 'Nudity & Adult Content', desc: 'Explicit or non-consensual media', sub: ['Explicit sexual content', 'Non-consensual intimate media', 'Inappropriate apparel / gestures'] },
  { id: 'misinfo', label: 'Misinformation & Fake News', desc: 'Manipulated media, false info', sub: ['Manipulated or deepfake media', 'False medical / health claims', 'Elections or civic misinformation'] },
  { id: 'illegal', label: 'Illegal Activities or Copyright', desc: 'Fraud, drugs, stolen content', sub: ['Fraud or financial crimes', 'Sale of illegal goods / drugs', 'Copyright or trademark violation'] },
  { id: 'dislike', label: "I just don't like it", desc: 'Not interested / hide from feed', sub: [] }
];

export const ReportModal: React.FC<ReportModalProps> = ({ 
  post, 
  author, 
  isOpen, 
  onClose, 
  onHidePost, 
  onMuteUser 
}) => {
  const { blockUser, showToast } = useTwinY();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedCat, setSelectedCat] = useState<typeof REPORT_CATEGORIES[0] | null>(null);
  const [selectedSub, setSelectedSub] = useState<string>('');
  const [details, setDetails] = useState<string>('');
  const [muted, setMuted] = useState(false);
  const [blocked, setBlocked] = useState(false);

  if (!isOpen) return null;

  const handleCategoryClick = (cat: typeof REPORT_CATEGORIES[0]) => {
    setSelectedCat(cat);
    if (cat.id === 'dislike') {
      // Immediate hide for "I just don't like it"
      onHidePost(post.id);
      showToast('Post hidden from your feed');
      onClose();
      return;
    }
    setStep(2);
  };

  const handleSubmitReport = () => {
    if (!selectedCat) return;

    // Save report to reports collection in localStorage
    const reportRecord = {
      id: `rep_${Date.now()}`,
      postId: post.id,
      reporterId: author.id, // or current user
      category: selectedCat.id,
      subCategory: selectedSub,
      details,
      createdAt: new Date().toISOString()
    };

    const saved = localStorage.getItem('twiny_reports');
    const reportsList = saved ? JSON.parse(saved) : [];
    reportsList.push(reportRecord);
    localStorage.setItem('twiny_reports', JSON.stringify(reportsList));

    setStep(3);
  };

  const handleResetAndClose = () => {
    setStep(1);
    setSelectedCat(null);
    setSelectedSub('');
    setDetails('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-[#1E293B] w-full max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2">
            {step === 2 && (
              <button onClick={() => setStep(1)} className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 mr-1">
                <ArrowLeft className="w-5 h-5 text-slate-500" />
              </button>
            )}
            <AlertTriangle className="w-5 h-5 text-rose-500" />
            <h2 className="font-bold text-lg text-slate-900 dark:text-white">
              {step === 1 && 'Report Post'}
              {step === 2 && 'Provide Details'}
              {step === 3 && 'Report Submitted'}
            </h2>
          </div>
          <button 
            onClick={handleResetAndClose}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Select a Reason */}
        {step === 1 && (
          <div className="p-4 sm:p-6 flex flex-col gap-2 max-h-[75vh] overflow-y-auto">
            <p className="text-xs font-semibold text-slate-500 mb-2">Select a problem to start reporting this post:</p>
            {REPORT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat)}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-slate-200/70 dark:border-slate-700 transition text-left group"
              >
                <div className="flex flex-col">
                  <span className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">{cat.label}</span>
                  <span className="text-xs text-slate-500">{cat.desc}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Sub-Categories & Context */}
        {step === 2 && selectedCat && (
          <div className="p-4 sm:p-6 flex flex-col gap-4 max-h-[75vh] overflow-y-auto">
            <div className="bg-indigo-50 dark:bg-indigo-950/40 p-3 rounded-xl border border-indigo-200 dark:border-indigo-800/50">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Selected Reason</span>
              <p className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">{selectedCat.label}</p>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Choose specific issue:</label>
              {selectedCat.sub.map((subItem, idx) => (
                <label 
                  key={idx}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition ${
                    selectedSub === subItem 
                      ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-300 font-bold' 
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="subCategory"
                    value={subItem}
                    checked={selectedSub === subItem}
                    onChange={() => setSelectedSub(subItem)}
                    className="accent-indigo-600"
                  />
                  <span className="text-sm">{subItem}</span>
                </label>
              ))}
            </div>

            <div className="flex flex-col gap-1.5 mt-2">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Add more details (Optional)</label>
              <textarea
                rows={3}
                maxLength={250}
                placeholder="Provide any additional context..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white text-sm rounded-xl p-3 border border-slate-200 dark:border-slate-800 focus:outline-none resize-none"
              />
              <span className="text-[10px] text-right text-slate-400">{details.length}/250 chars</span>
            </div>

            <button
              onClick={handleSubmitReport}
              disabled={!selectedSub}
              className="mt-2 w-full bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-bold py-3 rounded-xl shadow-lg transition text-sm flex items-center justify-center gap-2"
            >
              Submit Report
            </button>
          </div>
        )}

        {/* Step 3: Confirmation & Quick Safety Actions */}
        {step === 3 && (
          <div className="p-6 flex flex-col gap-5 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Thanks for letting us know</h3>
              <p className="text-xs text-slate-500 max-w-sm">Your report helps keep the community safe and secure.</p>
            </div>

            <div className="flex flex-col gap-2.5 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-left">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Quick Safety Actions</span>
              
              <button
                onClick={() => {
                  onHidePost(post.id);
                  showToast('Post hidden from your feed');
                }}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-indigo-500 transition"
              >
                <div className="flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-indigo-500" />
                  <span>Hide this post</span>
                </div>
                <span className="text-indigo-500">Done ✓</span>
              </button>

              <button
                onClick={() => {
                  onMuteUser(author.id);
                  setMuted(true);
                  showToast(`Muted @${author.username}`);
                }}
                disabled={muted}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-indigo-500 transition disabled:opacity-50"
              >
                <div className="flex items-center gap-2">
                  <VolumeX className="w-4 h-4 text-amber-500" />
                  <span>Mute @{author.username}</span>
                </div>
                <span>{muted ? 'Muted ✓' : 'Mute'}</span>
              </button>

              <button
                onClick={() => {
                  blockUser(author.id);
                  setBlocked(true);
                  showToast(`Blocked @${author.username}`);
                }}
                disabled={blocked}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-rose-600 hover:border-rose-500 transition disabled:opacity-50"
              >
                <div className="flex items-center gap-2">
                  <UserX className="w-4 h-4 text-rose-500" />
                  <span>Block @{author.username}</span>
                </div>
                <span>{blocked ? 'Blocked ✓' : 'Block'}</span>
              </button>
            </div>

            <button
              onClick={handleResetAndClose}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl shadow transition text-sm"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
