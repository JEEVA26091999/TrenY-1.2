import React, { useState } from 'react';
import { useTwinY } from '../context/TwinYContext';
import { Search, TrendingUp, UserPlus, Check } from 'lucide-react';

export const RightSidebar: React.FC = () => {
  const { trends, users, currentUser, toggleFollowUser, setActiveScreen, setSelectedProfileUserId } = useTwinY();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveScreen('search');
    }
  };

  const suggestedUsers = users.filter(u => u.id !== currentUser?.id).slice(0, 3);

  return (
    <aside className="hidden lg:flex flex-col w-80 xl:w-88 sticky top-0 h-screen p-4 gap-4 overflow-y-auto border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] select-none">
      {/* Search Bar */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search TwinY..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-100 dark:bg-[#1E293B] text-slate-900 dark:text-white placeholder-slate-400 text-sm rounded-full pl-10 pr-4 py-3 border border-transparent focus:border-indigo-500 focus:outline-none transition shadow-inner"
        />
      </form>

      {/* Trending Topics */}
      <div className="bg-slate-50 dark:bg-[#1E293B]/60 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-5 h-5 text-indigo-500" />
          <h2 className="font-bold text-base text-slate-900 dark:text-white">Trends for you</h2>
        </div>
        <div className="flex flex-col gap-3">
          {trends.map((trend, idx) => (
            <div 
              key={idx} 
              onClick={() => setActiveScreen('explore')}
              className="cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-800/50 p-2 rounded-xl transition"
            >
              <span className="text-xs text-slate-500 dark:text-slate-400">{trend.category}</span>
              <p className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">{trend.tag}</p>
              <span className="text-xs text-slate-400">{trend.postsCount}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Who to Follow */}
      <div className="bg-slate-50 dark:bg-[#1E293B]/60 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800">
        <h2 className="font-bold text-base text-slate-900 dark:text-white mb-3">Who to follow</h2>
        <div className="flex flex-col gap-3">
          {suggestedUsers.map((user) => {
            const isFollowing = currentUser && currentUser.followingCount > 0; // simplified check
            return (
              <div key={user.id} className="flex items-center justify-between gap-2">
                <div 
                  onClick={() => {
                    setSelectedProfileUserId(user.id);
                    setActiveScreen('profile');
                  }}
                  className="flex items-center gap-2.5 truncate cursor-pointer group"
                >
                  <img src={user.profileImage} alt={user.username} className="w-10 h-10 rounded-full object-cover" />
                  <div className="truncate flex flex-col">
                    <span className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:underline">{user.fullName}</span>
                    <span className="text-xs text-slate-500 truncate">@{user.username}</span>
                  </div>
                </div>
                <button
                  onClick={() => toggleFollowUser(user.id)}
                  className={`text-xs font-semibold py-1.5 px-3 rounded-full transition flex items-center gap-1 ${
                    isFollowing 
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-rose-100 hover:text-rose-600' 
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/20'
                  }`}
                >
                  {isFollowing ? <Check className="w-3.5 h-3.5" /> : <UserPlus className="w-3.5 h-3.5" />}
                  <span>{isFollowing ? 'Following' : 'Follow'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer copyright */}
      <div className="px-2 text-xs text-slate-400 flex flex-wrap gap-x-3 gap-y-1">
        <a href="#terms" className="hover:underline">Terms of Service</a>
        <a href="#privacy" className="hover:underline">Privacy Policy</a>
        <a href="#cookies" className="hover:underline">Cookie Use</a>
        <span>© 2026 TwinY, Inc.</span>
      </div>
    </aside>
  );
};
