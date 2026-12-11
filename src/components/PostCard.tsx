import React, { useState } from 'react';
import { useTwinY } from '../context/TwinYContext';
import { Post } from '../types';
import { UserProfilePopup } from './UserProfilePopup';
import { ImageViewerModal } from './ImageViewerModal';
import { ReportModal } from './ReportModal';
import { VerifiedBadge } from './VerifiedBadge';
import { 
  Heart, 
  MessageCircle, 
  Repeat, 
  Bookmark, 
  Share2, 
  MoreHorizontal, 
  Trash2, 
  Edit3, 
  ShieldAlert, 
  UserX 
} from 'lucide-react';

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const { 
    users, 
    currentUser, 
    toggleLikePost, 
    toggleBookmarkPost, 
    repostPost, 
    deletePost, 
    editPost, 
    blockUser, 
    reportContent, 
    setSelectedPostId, 
    showToast 
  } = useTwinY();

  const [showMenu, setShowMenu] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const [showProfilePopupId, setShowProfilePopupId] = useState<string | null>(null);
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const author = users.find(u => u.id === post.authorId) || {
    id: post.authorId,
    fullName: 'Unknown User',
    username: 'unknown',
    profileImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
    verified: false
  };

  const isLiked = currentUser ? (post.likedByUsers || []).includes(currentUser.id) : false;
  const isBookmarked = currentUser ? (post.bookmarkedByUsers || []).includes(currentUser.id) : false;
  const isReposted = currentUser ? (post.repostedByUsers || []).includes(currentUser.id) : false;
  const isOwnPost = currentUser?.id === post.authorId;

  if (isHidden) return null;

  const handleShare = async () => {
    const shareData = {
      title: 'TrenY Post',
      text: post.content,
      url: `${window.location.origin}/#post_${post.id}`
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    navigator.clipboard.writeText(shareData.url);
    showToast('Post link copied to clipboard! 🔗');
  };

  const formatTimestamp = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m`;
    if (diffHours < 24) return `${diffHours}h`;
    return `${diffDays}d`;
  };

  return (
    <article className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-[#1E293B]/30 transition flex flex-col group">
      {/* Repost Indicator Banner */}
      {post.repostedByUsers && post.repostedByUsers.length > 0 && (
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-2 ml-11">
          <Repeat className="w-3.5 h-3.5 text-emerald-500" />
          <span>Reposted by {post.repostedByUsers.includes(currentUser?.id || '') ? 'You' : `${post.repostedByUsers.length} user(s)`}</span>
        </div>
      )}

      <div className="flex gap-3.5">
      {/* Author Avatar */}
      <img
        src={author.profileImage}
        alt={author.username}
        onClick={() => setShowProfilePopupId(author.id)}
        className="w-11 h-11 rounded-xl object-cover cursor-pointer shrink-0 hover:opacity-95 transition"
      />

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {/* Author Header */}
        <div className="flex items-center justify-between">
          <div 
            onClick={() => setShowProfilePopupId(author.id)}
            className="flex items-center gap-1.5 truncate cursor-pointer"
          >
            <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base hover:underline truncate">
              {author.fullName}
            </span>

            {author.verified && (
              <div className="flex items-center gap-1 shrink-0">
                <VerifiedBadge tier={author.badgeTier || 'Blue'} size="sm" />
                <span className="text-[10px] font-medium px-1.5 py-0.2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-md">
                  {author.badgeTier === 'Gold' ? 'Organization' : author.badgeTier === 'Grey' ? 'Government' : author.badgeTier === 'Pink' ? 'Influencer' : 'Creator'}
                </span>
              </div>
            )}
            <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm truncate">
              @{author.username}
            </span>
            <span className="text-slate-400 dark:text-slate-600 text-xs">·</span>
            <span className="text-slate-500 dark:text-slate-400 text-xs shrink-0">
              {formatTimestamp(post.createdAt)}
            </span>
            {post.isEdited && (
              <span className="text-[10px] text-slate-400">(edited)</span>
            )}
          </div>

          {/* Options Menu Button */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(prev => !prev)}
              className="p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-8 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl py-1.5 z-20 w-48 flex flex-col">
                {isOwnPost ? (
                  <>
                    <button
                      onClick={() => {
                        setIsEditing(true);
                        setShowMenu(false);
                      }}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>Edit post</span>
                    </button>
                    <button
                      onClick={() => {
                        deletePost(post.id);
                        setShowMenu(false);
                      }}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Delete post</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        blockUser(author.id);
                        setShowMenu(false);
                      }}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                      <UserX className="w-4 h-4" />
                      <span>Block @{author.username}</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsReportModalOpen(true);
                        setShowMenu(false);
                      }}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                    >
                      <ShieldAlert className="w-4 h-4" />
                      <span>Report post</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Post Text / Editor */}
        {isEditing ? (
          <div className="mt-2 flex flex-col gap-2">
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white text-sm p-3 rounded-xl border border-slate-300 dark:border-slate-750 focus:outline-none"
              rows={3}
            />
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  editPost(post.id, editContent);
                  setIsEditing(false);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white"
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <p 
            onClick={() => {
              setSelectedPostId(post.id);
            }}
            className="mt-2 text-slate-900 dark:text-slate-100 text-sm sm:text-base leading-relaxed whitespace-pre-wrap cursor-pointer"
          >
            {post.content}
          </p>
        )}

        {/* Post Images */}
        {post.imageUrls && post.imageUrls.length > 0 && (
          <div 
            className={`mt-3 grid gap-2 rounded-2xl overflow-hidden ${
              post.imageUrls.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
            }`}
          >
            {post.imageUrls.map((url, idx) => (
              <div 
                key={idx} 
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImageUrl(url);
                }}
                className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden cursor-pointer"
              >
                <img src={url} alt="post media" className="w-full h-full object-cover hover:scale-105 transition duration-300" />
              </div>
            ))}
          </div>
        )}

        {/* Interaction Actions Bar */}
        <div className="flex items-center justify-between mt-3.5 text-slate-500 dark:text-slate-400 max-w-md">
          {/* Comment */}
          <button
            onClick={() => {
              setSelectedPostId(post.id);
            }}
            className="flex items-center gap-1.5 hover:text-indigo-500 transition group/btn text-xs font-medium"
          >
            <div className="p-2 rounded-full group-hover/btn:bg-indigo-50 dark:group-hover/btn:bg-indigo-950/50 transition">
              <MessageCircle className="w-4 h-4" />
            </div>
            <span>{post.commentsCount}</span>
          </button>

          {/* Repost (Green when reposted) */}
          <button
            onClick={() => repostPost(post.id)}
            className={`flex items-center gap-1.5 transition group/btn text-xs font-medium ${
              isReposted ? 'text-emerald-500 font-bold' : 'hover:text-emerald-500'
            }`}
          >
            <div className={`p-2 rounded-full group-hover/btn:bg-emerald-50 dark:group-hover/btn:bg-emerald-950/50 transition ${isReposted ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500' : ''}`}>
              <Repeat className={`w-4 h-4 ${isReposted ? 'text-emerald-500 font-bold' : ''}`} />
            </div>
            <span>{post.repostsCount}</span>
          </button>

          {/* Like */}
          <button
            onClick={() => toggleLikePost(post.id)}
            className={`flex items-center gap-1.5 transition group/btn text-xs font-medium ${
              isLiked ? 'text-rose-500 font-bold' : 'hover:text-rose-500'
            }`}
          >
            <div className={`p-2 rounded-full group-hover/btn:bg-rose-50 dark:group-hover/btn:bg-rose-950/40 transition ${isLiked ? 'bg-rose-50 dark:bg-rose-950/40' : ''}`}>
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
            </div>
            <span>{post.likesCount}</span>
          </button>

          {/* Bookmark */}
          <button
            onClick={() => toggleBookmarkPost(post.id)}
            className={`flex items-center gap-1.5 transition group/btn text-xs font-medium ${
              isBookmarked ? 'text-indigo-500' : 'hover:text-indigo-500'
            }`}
          >
            <div className={`p-2 rounded-full group-hover/btn:bg-indigo-50 dark:group-hover/btn:bg-indigo-950/50 transition ${isBookmarked ? 'bg-indigo-50 dark:bg-indigo-950/40' : ''}`}>
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-indigo-500 text-indigo-500' : ''}`} />
            </div>
          </button>

          {/* Share */}
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 hover:text-indigo-500 transition group/btn text-xs font-medium"
          >
            <div className="p-2 rounded-full group-hover/btn:bg-indigo-50 dark:group-hover/btn:bg-indigo-950/50 transition">
              <Share2 className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
      </div>

      {/* User profile popup window when clicked */}
      {showProfilePopupId && (
        <UserProfilePopup userId={showProfilePopupId} onClose={() => setShowProfilePopupId(null)} />
      )}

      {/* Image Lightbox Popup View */}
      <ImageViewerModal imageUrl={selectedImageUrl} onClose={() => setSelectedImageUrl(null)} />

      {/* Report Post Modal */}
      <ReportModal 
        post={post} 
        author={author as any} 
        isOpen={isReportModalOpen} 
        onClose={() => setIsReportModalOpen(false)} 
        onHidePost={() => setIsHidden(true)} 
        onMuteUser={() => setIsHidden(true)} 
      />
    </article>
  );
};
