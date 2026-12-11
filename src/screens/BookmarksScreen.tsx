import React from 'react';
import { useTwinY } from '../context/TwinYContext';
import { PostCard } from '../components/PostCard';
import { Bookmark, Sparkles } from 'lucide-react';

export const BookmarksScreen: React.FC = () => {
  const { posts, currentUser } = useTwinY();

  if (!currentUser) {
    return (
      <div className="flex-1 p-12 text-center flex flex-col items-center justify-center gap-3">
        <Bookmark className="w-12 h-12 text-slate-400" />
        <h2 className="font-bold text-xl text-slate-900 dark:text-white">Sign in to view bookmarks</h2>
        <p className="text-sm text-slate-500">Save posts to easily find them later.</p>
      </div>
    );
  }

  const bookmarkedPosts = posts.filter(p => (p.bookmarkedByUsers || []).includes(currentUser.id));

  return (
    <div className="flex-1 min-h-screen border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-20 px-4 py-3.5">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-indigo-500" />
          <span>Bookmarks</span>
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">Saved posts are private to your account.</p>
      </div>

      {/* Bookmarks Feed */}
      <div className="flex flex-col">
        {bookmarkedPosts.length > 0 ? (
          bookmarkedPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          <div className="p-12 text-center flex flex-col items-center justify-center gap-2">
            <Bookmark className="w-10 h-10 text-slate-400" />
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">No bookmarks yet</h3>
            <p className="text-sm text-slate-500">Tap the bookmark icon on any post to save it to your collection.</p>
          </div>
        )}
      </div>
    </div>
  );
};
