import React, { useState } from 'react';
import { useTwinY } from '../context/TwinYContext';
import { PostCard } from '../components/PostCard';
import { VerifiedBadge } from '../components/VerifiedBadge';
import { ArrowLeft, MessageCircle, Heart, Send, Sparkles } from 'lucide-react';

export const PostDetailScreen: React.FC = () => {
  const { posts, comments, selectedPostId, setActiveScreen, currentUser, addComment, toggleLikeComment, users, setSelectedProfileUserId } = useTwinY();
  const [replyContent, setReplyContent] = useState('');

  const post = posts.find(p => p.id === selectedPostId);

  if (!post) {
    return (
      <div className="flex-1 p-12 text-center flex flex-col items-center justify-center gap-3">
        <Sparkles className="w-12 h-12 text-slate-400" />
        <h2 className="font-bold text-xl text-slate-900 dark:text-white">Post not found</h2>
        <button 
          onClick={() => setActiveScreen('home')}
          className="mt-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const postComments = comments.filter(c => c.postId === post.id);

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyContent.trim()) return;
    addComment(post.id, replyContent);
    setReplyContent('');
  };

  return (
    <div className="flex-1 min-h-screen border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-20 px-4 py-3.5 flex items-center gap-3">
        <button 
          onClick={() => setActiveScreen('home')}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-black text-slate-900 dark:text-white">Post Thread</h1>
      </div>

      {/* Main Post Card */}
      <PostCard post={post} />

      {/* Reply Input Box */}
      {currentUser && (
        <form onSubmit={handleReplySubmit} className="p-4 border-b border-slate-200 dark:border-slate-800 flex gap-3.5 bg-slate-50/50 dark:bg-[#1E293B]/20">
          <img src={currentUser.profileImage} alt={currentUser.username} className="w-10 h-10 rounded-full object-cover" />
          <div className="flex-1 flex gap-2">
            <input
              type="text"
              placeholder="Post your reply..."
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              className="flex-1 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm rounded-xl px-4 py-3 border border-slate-200 dark:border-slate-800 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!replyContent.trim()}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold px-5 rounded-xl shadow transition text-sm flex items-center justify-center"
            >
              Reply
            </button>
          </div>
        </form>
      )}

      {/* Comments List */}
      <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
        {postComments.length > 0 ? (
          postComments.map(comment => {
            const author = users.find(u => u.id === comment.authorId) || {
              id: comment.authorId,
              fullName: 'User',
              username: 'user',
              profileImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
              verified: false
            };
            const isCommentLiked = currentUser ? (comment.likedByUsers || []).includes(currentUser.id) : false;

            return (
              <div key={comment.id} className="p-4 sm:p-5 flex gap-3.5 hover:bg-slate-50/50 dark:hover:bg-[#1E293B]/30 transition">
                <img 
                  src={author.profileImage} 
                  alt={author.username} 
                  onClick={() => {
                    setSelectedProfileUserId(author.id);
                    setActiveScreen('profile');
                  }}
                  className="w-10 h-10 rounded-full object-cover cursor-pointer shrink-0" 
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span 
                      onClick={() => {
                        setSelectedProfileUserId(author.id);
                        setActiveScreen('profile');
                      }}
                      className="font-bold text-sm text-slate-900 dark:text-white cursor-pointer hover:underline"
                    >
                      {author.fullName}
                    </span>
                    {author.verified && (
                      <div className="flex items-center gap-1">
                        <VerifiedBadge tier={author.badgeTier || 'Blue'} size="sm" />
                        <span className="text-[10px] font-medium px-1.5 py-0.2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-md">
                          {author.badgeTier === 'Gold' ? 'Organization' : author.badgeTier === 'Grey' ? 'Government' : author.badgeTier === 'Pink' ? 'Influencer' : 'Creator'}
                        </span>
                      </div>
                    )}

                    <span className="text-xs text-slate-500">@{author.username}</span>
                  </div>

                  <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200">{comment.content}</p>

                  <div className="flex items-center gap-4 mt-3">
                    <button
                      onClick={() => toggleLikeComment(comment.id)}
                      className={`flex items-center gap-1.5 text-xs transition ${isCommentLiked ? 'text-rose-500 font-bold' : 'text-slate-400 hover:text-rose-500'}`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isCommentLiked ? 'fill-rose-500' : ''}`} />
                      <span>{comment.likesCount}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-8 text-center text-slate-400 text-sm">No replies yet. Be the first to reply!</div>
        )}
      </div>
    </div>
  );
};
