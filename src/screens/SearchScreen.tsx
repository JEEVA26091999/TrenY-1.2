import React, { useState } from 'react';
import { useTwinY } from '../context/TwinYContext';
import { PostCard } from '../components/PostCard';
import { VerifiedBadge } from '../components/VerifiedBadge';
import { Search as SearchIcon, TrendingUp, Sparkles, Flame } from 'lucide-react';

export const SearchScreen: React.FC = () => {
  const { users, posts, trends, setSelectedProfileUserId, setActiveScreen } = useTwinY();
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'posts' | 'users' | 'trending'>('all');

  const q = query.toLowerCase().trim();

  const matchingPosts = posts.filter(p => 
    p.content.toLowerCase().includes(q) || 
    p.hashtags.some(h => h.toLowerCase().includes(q))
  );

  const matchingUsers = users.filter(u => 
    u.fullName.toLowerCase().includes(q) || 
    u.username.toLowerCase().includes(q) || 
    u.bio.toLowerCase().includes(q)
  );

  return (
    <div className="flex-1 min-h-screen border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] pb-24">
      {/* Header & Search Bar */}
      <div className="sticky top-0 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-20 p-4">
        <div className="relative">
          <SearchIcon className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search posts, hashtags, or users (@username)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-100 dark:bg-[#1E293B] text-slate-900 dark:text-white placeholder-slate-400 text-sm rounded-full pl-12 pr-4 py-3 border border-transparent focus:border-indigo-500 focus:outline-none transition shadow-inner"
            autoFocus
          />
        </div>

        {/* Filter Pills including Trending */}
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
          {(['all', 'posts', 'users', 'trending'] as const).map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold capitalize whitespace-nowrap transition ${
                filterType === type 
                  ? 'bg-indigo-600 text-white shadow' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {type === 'trending' ? '🔥 Trending & Explore' : type}
            </button>
          ))}
        </div>
      </div>

      {/* Results / Explore Section */}
      <div className="flex flex-col">
        {!q && filterType !== 'trending' ? (
          <div className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="w-5 h-5 text-indigo-500" />
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Explore Trending Topics</h3>
            </div>
            <div className="grid grid-cols-1 gap-2.5 mb-6">
              {trends.map((t, idx) => (
                <div 
                  key={idx}
                  onClick={() => setQuery(t.tag)}
                  className="bg-slate-50 dark:bg-[#1E293B]/60 p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-800 hover:border-indigo-500 transition cursor-pointer flex justify-between items-center"
                >
                  <div>
                    <span className="text-xs text-slate-400">{t.category}</span>
                    <p className="font-bold text-sm text-slate-900 dark:text-white">{t.tag}</p>
                  </div>
                  <span className="text-xs font-semibold text-indigo-500">{t.postsCount}</span>
                </div>
              ))}
            </div>

            <div className="text-center p-8 text-slate-400 text-xs">
              Type anything in the search bar above to search across TwinY.
            </div>
          </div>
        ) : (
          <>
            {/* Trending filter view */}
            {filterType === 'trending' && (
              <div className="p-4">
                <h3 className="font-bold text-base text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-500" />
                  <span>Trending on TwinY</span>
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {trends.map((t, idx) => (
                    <div key={idx} onClick={() => setQuery(t.tag)} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer hover:border-indigo-500 border border-transparent">
                      <span className="text-xs text-slate-400">{t.category}</span>
                      <p className="font-bold text-base text-slate-900 dark:text-white mt-0.5">{t.tag}</p>
                      <span className="text-xs text-indigo-500 font-semibold">{t.postsCount}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Users Results */}
            {(filterType === 'all' || filterType === 'users') && matchingUsers.length > 0 && (
              <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                <h3 className="font-bold text-sm text-slate-400 uppercase tracking-wider mb-3">Users</h3>
                <div className="flex flex-col gap-3">
                  {matchingUsers.map(user => (
                    <div 
                      key={user.id}
                      onClick={() => {
                        setSelectedProfileUserId(user.id);
                        setActiveScreen('profile');
                      }}
                      className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-[#1E293B]/50 transition cursor-pointer border border-slate-200/50 dark:border-slate-800"
                    >
                      <div className="flex items-center gap-3">
                        <img src={user.profileImage} alt={user.username} className="w-11 h-11 rounded-full object-cover" />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-sm text-slate-900 dark:text-white">{user.fullName}</span>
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
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-1">{user.bio}</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-full">
                        View Profile
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Posts Results */}
            {(filterType === 'all' || filterType === 'posts') && q && (
              <div>
                {matchingPosts.length > 0 ? (
                  <div>
                    <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900 text-xs font-bold text-slate-400 uppercase">Posts ({matchingPosts.length})</div>
                    {matchingPosts.map(post => (
                      <PostCard key={post.id} post={post} />
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center text-slate-500 text-sm">No matching posts found for "{query}"</div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
