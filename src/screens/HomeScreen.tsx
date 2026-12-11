import React, { useState } from 'react';
import { useTwinY } from '../context/TwinYContext';
import { PostCard } from '../components/PostCard';
import { Sparkles, Image as ImageIcon, Smile } from 'lucide-react';

interface HomeScreenProps {
  onOpenCreatePost: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onOpenCreatePost }) => {
  const { posts, activeTab, setActiveTab, currentUser, createPost } = useTwinY();
  const [inlineContent, setInlineContent] = useState('');
  const [inlineImageUrl, setInlineImageUrl] = useState('');
  const [showImageInput, setShowImageInput] = useState(false);

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlineContent.trim() && !inlineImageUrl.trim()) return;
    createPost(inlineContent, inlineImageUrl ? [inlineImageUrl] : undefined);
    setInlineContent('');
    setInlineImageUrl('');
    setShowImageInput(false);
  };

  const filteredPosts = posts.filter(p => {
    if (activeTab === 'following') {
      // In demo mode, show all or filtered if user follows
      return true;
    }
    return true; // For You tab
  });

  return (
    <div className="flex-1 min-h-screen border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] pb-24">
      {/* Header & Tabs */}
      <div className="sticky top-0 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-20">
        <div className="flex items-center justify-between px-4 py-3.5">
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <img src="/assets/aistudio/background-removed_bfb6b54c.png" alt="TrenY" className="w-7 h-7 rounded-xl object-cover shadow-sm" />
            <span>Home</span>
          </h1>
        </div>

        {/* Timeline Tabs */}
        <div className="grid grid-cols-2 text-center border-t border-slate-200 dark:border-slate-800 font-semibold text-sm">
          <button
            onClick={() => setActiveTab('for_you')}
            className={`py-3.5 relative transition ${
              activeTab === 'for_you' ? 'text-slate-900 dark:text-white font-bold' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/40'
            }`}
          >
            <span>For You</span>
            {activeTab === 'for_you' && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-indigo-600 rounded-full"></div>
            )}
          </button>

          <button
            onClick={() => setActiveTab('following')}
            className={`py-3.5 relative transition ${
              activeTab === 'following' ? 'text-slate-900 dark:text-white font-bold' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/40'
            }`}
          >
            <span>Following</span>
            {activeTab === 'following' && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-indigo-600 rounded-full"></div>
            )}
          </button>
        </div>
      </div>

      {/* Inline Post Composer */}
      {currentUser && (
        <div className="hidden sm:flex p-4 border-b border-slate-200 dark:border-slate-800 gap-3.5 bg-slate-50/50 dark:bg-[#1E293B]/20">
          <img src={currentUser.profileImage} alt={currentUser.username} className="w-11 h-11 rounded-full object-cover" />
          <form onSubmit={handleInlineSubmit} className="flex-1 flex flex-col gap-3">
            <textarea
              rows={2}
              placeholder="What is happening?! #TrenY"
              value={inlineContent}
              onChange={(e) => setInlineContent(e.target.value)}
              className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 text-base resize-none focus:outline-none pt-2"
            />

            {showImageInput && (
              <div className="flex gap-2 items-center">
                <input
                  type="url"
                  placeholder="Paste image URL (Unsplash, etc.)..."
                  value={inlineImageUrl}
                  onChange={(e) => setInlineImageUrl(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs rounded-xl px-3 py-2 border border-slate-200 dark:border-slate-800 focus:outline-none"
                />
              </div>
            )}

            <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800/60 pt-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowImageInput(prev => !prev)}
                  className="p-2 rounded-full hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-indigo-500 transition"
                  title="Add Image"
                >
                  <ImageIcon className="w-5 h-5" />
                </button>
              </div>
              <button
                type="submit"
                disabled={!inlineContent.trim() && !inlineImageUrl.trim()}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold py-2 px-5 rounded-xl shadow transition text-sm"
              >
                Post
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Posts Feed */}
      <div className="flex flex-col">
        {filteredPosts.length > 0 ? (
          filteredPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          <div className="p-12 text-center flex flex-col items-center justify-center gap-3">
            <Sparkles className="w-10 h-10 text-slate-400" />
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">No posts found</h3>
            <p className="text-sm text-slate-500 max-w-sm">Be the first to share your thoughts on TrenY!</p>
            <button
              onClick={onOpenCreatePost}
              className="mt-2 bg-indigo-600 text-white font-semibold py-2.5 px-6 rounded-xl shadow transition text-sm"
            >
              Create Post
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
