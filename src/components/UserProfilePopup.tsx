import React from 'react';
import { useTwinY } from '../context/TwinYContext';
import { User } from '../types';
import { VerifiedBadge } from './VerifiedBadge';
import { UserPlus, Check, X, MapPin, Calendar } from 'lucide-react';

interface UserProfilePopupProps {
  userId: string;
  onClose: () => void;
}

export const UserProfilePopup: React.FC<UserProfilePopupProps> = ({ userId, onClose }) => {
  const { users, currentUser, toggleFollowUser, setSelectedProfileUserId, setActiveScreen } = useTwinY();

  const user = users.find(u => u.id === userId);
  if (!user) return null;

  const isSelf = currentUser?.id === user.id;
  const isFollowing = currentUser && currentUser.followingCount > 0; // simplified check

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fadeIn" onClick={onClose}>
      <div 
        className="bg-white dark:bg-[#1E293B] w-full max-w-sm rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col p-5 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-3">
          <img src={user.profileImage} alt={user.username} className="w-16 h-16 rounded-full object-cover ring-2 ring-indigo-500/30" />
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-bold text-base text-slate-900 dark:text-white">{user.fullName}</span>
              {user.verified && (
                <div className="flex items-center gap-1">
                  <VerifiedBadge tier={user.badgeTier || 'Blue'} size="sm" />
                  <span className="text-[10px] font-medium px-1.5 py-0.2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-md">
                    {user.badgeTier === 'Gold' ? 'Organization' : user.badgeTier === 'Grey' ? 'Government' : user.badgeTier === 'Pink' ? 'Influencer' : 'Creator'}
                  </span>
                </div>
              )}

            </div>
            <span className="text-xs text-slate-500">@{user.username}</span>
          </div>
        </div>

        <p className="text-xs text-slate-700 dark:text-slate-300 mb-3">{user.bio}</p>

        <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
          <div><strong className="text-slate-900 dark:text-white">{user.followingCount}</strong> Following</div>
          <div><strong className="text-slate-900 dark:text-white">{user.followersCount}</strong> Followers</div>
        </div>

        <div className="flex gap-2">
          {!isSelf && currentUser && (
            <button
              onClick={() => toggleFollowUser(user.id)}
              className={`flex-1 py-2 rounded-full font-bold text-xs transition flex items-center justify-center gap-1 shadow ${
                isFollowing 
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white'
              }`}
            >
              {isFollowing ? <Check className="w-3.5 h-3.5" /> : <UserPlus className="w-3.5 h-3.5" />}
              <span>{isFollowing ? 'Following' : 'Follow'}</span>
            </button>
          )}

          <button
            onClick={() => {
              setSelectedProfileUserId(user.id);
              setActiveScreen('profile');
              onClose();
            }}
            className="flex-1 py-2 rounded-full font-bold text-xs bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white transition text-center"
          >
            View Full Profile
          </button>
        </div>
      </div>
    </div>
  );
};
