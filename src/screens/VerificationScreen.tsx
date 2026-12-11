import React, { useState } from 'react';
import { useTwinY } from '../context/TwinYContext';
import { VerificationRequest } from '../types';
import { ShieldCheck, FileText, CheckCircle2, Clock, AlertCircle, ExternalLink } from 'lucide-react';

export const VerificationScreen: React.FC = () => {
  const { showToast } = useTwinY();
  const [verifications, setVerifications] = useState<VerificationRequest[]>(() => {
    const saved = localStorage.getItem('twiny_verifications');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* ignore */ }
    }
    return [
      {
        requestId: 'ver_501',
        userId: 'usr_2001',
        accountCategory: 'Government',
        orgType: 'GOVT_INST',
        displayName: 'Tamil Nadu e-Governance Agency',
        badgeTier: 'Grey',
        domainDocsCheck: 'Verified',
        decision: 'Approve',
        reviewerNote: 'Official .gov.in domain confirmed',
        docsUrl: 'https://private-r2.twiny.app/kyc/ver_501_gov_letter.pdf'
      },
      {
        requestId: 'ver_502',
        userId: 'usr_2002',
        accountCategory: 'Organization',
        orgType: 'NEWS_MEDIA',
        displayName: 'The Daily Chronicle Media Pvt Ltd',
        badgeTier: 'Gold',
        domainDocsCheck: 'Verified',
        decision: 'Approve',
        reviewerNote: 'Press & corporate registration verified',
        docsUrl: 'https://private-r2.twiny.app/kyc/ver_502_rni_cert.pdf'
      },
      {
        requestId: 'ver_503',
        userId: 'usr_2003',
        accountCategory: 'Organization',
        orgType: 'EDU_ACAD',
        displayName: 'Indian Institute of Tech & Science',
        badgeTier: 'Gold',
        domainDocsCheck: 'Pending Check',
        decision: 'Pending',
        reviewerNote: 'Verifying registrar email & accreditation',
        docsUrl: 'https://private-r2.twiny.app/kyc/ver_503_ugc_id.pdf'
      },
      {
        requestId: 'ver_504',
        userId: 'usr_2004',
        accountCategory: 'Organization',
        orgType: 'NGO_NONPROFIT',
        displayName: 'GreenEarth Environmental Foundation',
        badgeTier: 'Gold',
        domainDocsCheck: 'Incomplete',
        decision: 'Request Info',
        reviewerNote: 'Need registration certificate upload',
        docsUrl: ''
      },
      {
        requestId: 'ver_505',
        userId: 'usr_2005',
        accountCategory: 'Individual',
        orgType: 'PUBLIC_FIG',
        displayName: 'Arjun Karthik (Tech Journalist)',
        badgeTier: 'Blue',
        domainDocsCheck: 'Verified',
        decision: 'Approve',
        reviewerNote: 'ID and journalism bylines confirmed',
        docsUrl: 'https://private-r2.twiny.app/kyc/ver_505_press_id.pdf'
      },
      {
        requestId: 'ver_50',
        userId: 'usr_2005',
        accountCategory: 'Official',
        orgType: 'Official',
        displayName: 'Arjun Karthik (TrenY Official)',
        badgeTier: 'Pink',
        domainDocsCheck: 'Verified',
        decision: 'Approve',
        reviewerNote: 'ID and journalism bylines confirmed',
        docsUrl: 'https://private-r2.twiny.app/kyc/ver_50_official_id.pdf'
      }
    ];
  });

  const updateField = (requestId: string, field: keyof VerificationRequest, value: string) => {
    const updated = verifications.map(v => v.requestId === requestId ? { ...v, [field]: value } : v);
    setVerifications(updated);
    localStorage.setItem('twiny_verifications', JSON.stringify(updated));
    showToast(`Updated verification ${requestId}`);
  };

  return (
    <div className="flex-1 min-h-screen border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-white/90 dark:bg-[#0F172A]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-20 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/20 flex items-center justify-center text-indigo-500">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 dark:text-white">Admin Verification Portal</h1>
            <span className="text-xs text-slate-500">Review KYC requests, badge tiers, and compliance documents</span>
          </div>
        </div>
      </div>

      {/* Verification Data Table Container */}
      <div className="p-4 sm:p-6 overflow-x-auto">
        <div className="min-w-[1100px] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm bg-slate-50 dark:bg-slate-900">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">
                <th className="p-3">Request ID</th>
                <th className="p-3">User ID</th>
                <th className="p-3">Account Category</th>
                <th className="p-3">Org Type</th>
                <th className="p-3">Legal / Display Name</th>
                <th className="p-3">Badge Tier</th>
                <th className="p-3">Domain & Docs Check</th>
                <th className="p-3">Decision</th>
                <th className="p-3">Reviewer Note</th>
                <th className="p-3">Docs R2 URL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-[#1E293B]">
              {verifications.map((row) => (
                <tr key={row.requestId} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                  {/* Request ID */}
                  <td className="p-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">{row.requestId}</td>
                  
                  {/* User ID */}
                  <td className="p-3 font-mono text-slate-500">{row.userId}</td>

                  {/* Account Category */}
                  <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">{row.accountCategory}</td>

                  {/* Org Type */}
                  <td className="p-3 font-mono text-xs text-slate-500">{row.orgType}</td>

                  {/* Display Name */}
                  <td className="p-3 font-bold text-slate-900 dark:text-white">{row.displayName}</td>

                  {/* Badge Tier Dropdown */}
                  <td className="p-3">
                    <select
                      value={row.badgeTier}
                      onChange={(e) => updateField(row.requestId, 'badgeTier', e.target.value)}
                      className={`font-bold px-2 py-1 rounded-lg border text-xs focus:outline-none ${
                        row.badgeTier === 'Pink' ? 'bg-pink-100 text-pink-700 border-pink-300 dark:bg-pink-950/40 dark:text-pink-300' :
                        row.badgeTier === 'Gold' ? 'bg-amber-100 text-amber-700 border-amber-300 dark:bg-amber-950/40 dark:text-amber-300' :
                        row.badgeTier === 'Blue' ? 'bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-950/40 dark:text-blue-300' :
                        'bg-slate-200 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      <option value="Grey">Grey</option>
                      <option value="Gold">Gold</option>
                      <option value="Blue">Blue</option>
                      <option value="Pink">Pink</option>
                    </select>
                  </td>

                  {/* Domain & Docs Check */}
                  <td className="p-3">
                    <select
                      value={row.domainDocsCheck}
                      onChange={(e) => updateField(row.requestId, 'domainDocsCheck', e.target.value)}
                      className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 focus:outline-none"
                    >
                      <option value="Verified">Verified</option>
                      <option value="Pending Check">Pending Check</option>
                      <option value="Incomplete">Incomplete</option>
                    </select>
                  </td>

                  {/* Decision Dropdown */}
                  <td className="p-3">
                    <select
                      value={row.decision}
                      onChange={(e) => updateField(row.requestId, 'decision', e.target.value)}
                      className={`font-bold px-2.5 py-1 rounded-lg border focus:outline-none ${
                        row.decision === 'Approve' ? 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-300' :
                        row.decision === 'Pending' ? 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/50 dark:text-amber-300' :
                        'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/50 dark:text-rose-300'
                      }`}
                    >
                      <option value="Approve">Approve</option>
                      <option value="Pending">Pending</option>
                      <option value="Request Info">Request Info</option>
                    </select>
                  </td>

                  {/* Reviewer Note */}
                  <td className="p-3">
                    <input
                      type="text"
                      value={row.reviewerNote}
                      onChange={(e) => updateField(row.requestId, 'reviewerNote', e.target.value)}
                      className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 focus:outline-none"
                    />
                  </td>

                  {/* Docs R2 URL */}
                  <td className="p-3">
                    {row.docsUrl ? (
                      <a
                        href={row.docsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 font-mono truncate max-w-[200px]"
                        title={row.docsUrl}
                      >
                        <FileText className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{row.docsUrl.split('/').pop()}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ) : (
                      <span className="text-slate-400 italic">No document uploaded</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
