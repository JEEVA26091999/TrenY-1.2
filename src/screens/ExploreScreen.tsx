import React from 'react';
import { useTwinY } from '../context/TwinYContext';
import { PostCard } from '../components/PostCard';
import { Sparkles, TrendingUp, Flame } from 'lucide-react';

export const ExploreScreen: React.FC = () => {
  const { trends, posts } = useTwinY();

  const popularPosts = [...posts].sort((a, b) => b.likesCount - a.likesCount);

  return (
    <div className="flex-1 min-h-screen border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-20 px-4 py-3.5">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-500" />
          <span>Explore & Trends</span>
        </h1>
      </div>

      {/* Hero Banner */}
      <div className="p-5 m-4 rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white shadow-xl flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Flame className="w-6 h-6 animate-pulse text-yellow-300" />
          <span className="text-xs font-bold uppercase tracking-widest bg-white/20 px-2.5 py-1 rounded-full">Trending Now</span>
        </div>
        <h2 className="text-2xl font-black">What's happening on TwinY</h2>
        <p className="text-sm text-indigo-100 max-w-md">Discover top conversations, viral hashtags, and brilliant creators across technology, design, and culture.</p>
      </div>

      {/* Trending Categories list */}
      <div className="px-4 mb-6">
        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-indigo-500" />
          <span>Top Hashtags & Topics</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {trends.map((t, idx) => (
            <div key={idx} className="bg-slate-50 dark:bg-[#1E293B]/60 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl hover:border-indigo-500 transition cursor-pointer flex flex-col gap-1">
              <span className="text-xs text-slate-400">{t.category}</span>
              <span className="font-bold text-base text-slate-900 dark:text-white">{t.tag}</span>
              <span className="text-xs text-indigo-500 font-semibold">{t.postsCount}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Posts */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
        <h3 className="font-bold text-lg text-slate-900 dark:text-white px-4 mb-2">🔥 Most Popular Posts</h3>
        {popularPosts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};
