import React, { useState } from 'react';
import { useTwinY } from '../context/TwinYContext';
import { PostCard } from '../components/PostCard';
import { VerifiedBadge } from '../components/VerifiedBadge';
import { ImageViewerModal } from '../components/ImageViewerModal';
import { 
  User as UserIcon, 
  Calendar, 
  MapPin, 
  Link as LinkIcon, 
  Edit3, 
  UserPlus, 
  Check, 
  Sparkles,
  Settings as SettingsIcon,
  X 
} from 'lucide-react';

export const ProfileScreen: React.FC = () => {
  const { users, currentUser, posts, selectedProfileUserId, toggleFollowUser, updateProfile, setActiveScreen, setSelectedProfileUserId } = useTwinY();

  const [profileTab, setProfileTab] = useState<'posts' | 'media' | 'likes'>('posts');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showFollowListModal, setShowFollowListModal] = useState<'followers' | 'following' | null>(null);
  const [imageViewerUrl, setImageViewerUrl] = useState<string | null>(null);

  // Edit profile form state
  const [editBio, setEditBio] = useState(currentUser?.bio || '');
  const [editWebsite, setEditWebsite] = useState(currentUser?.website || '');
  const [editLocation, setEditLocation] = useState(currentUser?.location || '');
  const [editAvatar, setEditAvatar] = useState(currentUser?.profileImage || '');
  const [editCover, setEditCover] = useState(currentUser?.coverImage || '');

  const profileUser = selectedProfileUserId 
    ? (users.find(u => u.id === selectedProfileUserId) || currentUser)
    : currentUser;

  if (!profileUser) {
    return (
      <div className="flex-1 p-12 text-center flex flex-col items-center justify-center gap-3">
        <UserIcon className="w-12 h-12 text-slate-400" />
        <h2 className="font-bold text-xl text-slate-900 dark:text-white">Profile not found</h2>
        <p className="text-sm text-slate-500">Please select a valid user profile.</p>
      </div>
    );
  }

  const isSelf = currentUser?.id === profileUser.id;
  const isFollowing = currentUser && currentUser.followingCount > 0; // simplified check

  const userPosts = posts.filter(p => p.authorId === profileUser.id);
  const mediaPosts = userPosts.filter(p => p.imageUrls && p.imageUrls.length > 0);
  const likedPosts = posts.filter(p => (p.likedByUsers || []).includes(profileUser.id));

  const displayedPosts = profileTab === 'posts' ? userPosts : profileTab === 'media' ? mediaPosts : likedPosts;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      bio: editBio,
      website: editWebsite,
      location: editLocation,
      profileImage: editAvatar,
      coverImage: editCover
    });
    setIsEditingProfile(false);
  };

  return (
    <div className="flex-1 min-h-screen border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] pb-24">
      {/* Header with Settings icon at top right */}
      <div className="sticky top-0 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-20 px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-1.5">
            <span>{profileUser.fullName}</span>
            {profileUser.verified && (
              <div className="flex items-center gap-1">
                <VerifiedBadge tier={profileUser.badgeTier || 'Blue'} size="sm" />
                <span className="text-[10px] font-medium px-1.5 py-0.2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-md">
                  {profileUser.badgeTier === 'Gold' ? 'Organization' : profileUser.badgeTier === 'Grey' ? 'Government' : profileUser.badgeTier === 'Pink' ? 'Influencer' : 'Creator'}
                </span>
              </div>
            )}

          </h1>
          <span className="text-xs text-slate-500">{profileUser.postsCount} posts</span>
        </div>

        {isSelf && (
          <button
            onClick={() => setActiveScreen('settings')}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition"
            title="Settings"
          >
            <SettingsIcon className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Cover Photo */}
      <div 
        className="h-40 sm:h-52 bg-slate-200 dark:bg-slate-800 relative cursor-pointer select-none"
        onClick={() => profileUser.coverImage && setImageViewerUrl(profileUser.coverImage)}
      >
        {profileUser.coverImage && (
          <img 
            src={profileUser.coverImage} 
            alt="cover" 
            className="w-full h-full object-cover select-none pointer-events-none" 
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          />
        )}
      </div>

      {/* Profile Info Section */}
      <div className="px-4 pb-4 border-b border-slate-200 dark:border-slate-800 relative">
        <div className="flex justify-between items-end -mt-16 sm:-mt-20 mb-4">
          <img
            src={profileUser.profileImage}
            alt={profileUser.username}
            onClick={() => setImageViewerUrl(profileUser.profileImage)}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover ring-4 ring-white dark:ring-[#0F172A] shadow-xl bg-slate-100 cursor-pointer select-none pointer-events-auto hover:opacity-95 transition"
          />

          {isSelf ? (
            <button
              onClick={() => setIsEditingProfile(true)}
              className="px-5 py-2.5 rounded-full border border-slate-300 dark:border-slate-700 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 transition flex items-center gap-2"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit profile</span>
            </button>
          ) : (
            currentUser && (
              <button
                onClick={() => toggleFollowUser(profileUser.id)}
                className={`px-6 py-2.5 rounded-full font-bold text-sm transition flex items-center gap-1.5 shadow-md ${
                  isFollowing 
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-rose-100 hover:text-rose-600' 
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/25'
                }`}
              >
                {isFollowing ? <Check className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                <span>{isFollowing ? 'Following' : 'Follow'}</span>
              </button>
            )
          )}
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{profileUser.fullName}</h2>
            {profileUser.verified && (
              <div className="flex items-center gap-1.5">
                <VerifiedBadge tier={profileUser.badgeTier || 'Blue'} size="lg" />
                <span className="text-xs font-medium px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-md">
                  {profileUser.badgeTier === 'Gold' ? 'Organization' : profileUser.badgeTier === 'Grey' ? 'Government' : profileUser.badgeTier === 'Pink' ? 'Influencer' : 'Creator'}
                </span>
              </div>
            )}

          </div>
          <span className="text-sm text-slate-500 -mt-1">@{profileUser.username}</span>

          <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed mt-1">{profileUser.bio}</p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 mt-2">
            {profileUser.location && (
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{profileUser.location}</span>
              </div>
            )}
            {profileUser.website && (
              <div className="flex items-center gap-1">
                <LinkIcon className="w-4 h-4" />
                <a href={profileUser.website} target="_blank" rel="noreferrer" className="text-indigo-500 hover:underline">{profileUser.website}</a>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>Joined {new Date(profileUser.createdAt).toLocaleDateString([], { month: 'long', year: 'numeric' })}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-sm mt-3">
            <button 
              onClick={() => setShowFollowListModal('following')}
              className="text-slate-500 hover:underline"
            >
              <strong className="text-slate-900 dark:text-white font-bold">{profileUser.followingCount}</strong> Following
            </button>
            <button 
              onClick={() => setShowFollowListModal('followers')}
              className="text-slate-500 hover:underline"
            >
              <strong className="text-slate-900 dark:text-white font-bold">{profileUser.followersCount}</strong> Followers
            </button>
          </div>
        </div>
      </div>

      {/* Profile Tabs */}
      <div className="grid grid-cols-3 text-center border-b border-slate-200 dark:border-slate-800 font-semibold text-sm">
        {(['posts', 'media', 'likes'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setProfileTab(tab)}
            className={`py-3.5 relative capitalize transition ${
              profileTab === tab ? 'text-slate-900 dark:text-white font-bold' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/40'
            }`}
          >
            <span>{tab}</span>
            {profileTab === tab && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-indigo-600 rounded-full"></div>
            )}
          </button>
        ))}
      </div>

      {/* Posts Feed */}
      <div className="flex flex-col">
        {displayedPosts.length > 0 ? (
          displayedPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          <div className="p-12 text-center flex flex-col items-center justify-center gap-2">
            <Sparkles className="w-10 h-10 text-slate-400" />
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">No {profileTab} yet</h3>
            <p className="text-sm text-slate-500">When {isSelf ? 'you' : '@' + profileUser.username} share or interact, they will appear here.</p>
          </div>
        )}
      </div>

      {/* Followers / Following List Modal */}
      {showFollowListModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-[#1E293B] w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-700">
              <h2 className="font-bold text-lg text-slate-900 dark:text-white capitalize">{showFollowListModal}</h2>
              <button onClick={() => setShowFollowListModal(null)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 flex flex-col gap-2 max-h-96 overflow-y-auto">
              {users.filter(u => u.id !== profileUser.id).map(u => (
                <div
                  key={u.id}
                  onClick={() => {
                    setSelectedProfileUserId(u.id);
                    setActiveScreen('profile');
                    setShowFollowListModal(null);
                  }}
                  className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <img src={u.profileImage} alt={u.username} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <div className="font-bold text-sm text-slate-900 dark:text-white">{u.fullName}</div>
                      <div className="text-xs text-slate-500">@{u.username}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {isEditingProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-[#1E293B] w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-700">
              <h2 className="font-bold text-lg text-slate-900 dark:text-white">Edit Profile</h2>
              <button onClick={() => setIsEditingProfile(false)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="p-6 flex flex-col gap-4 max-h-[75vh] overflow-y-auto">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Bio</label>
                <textarea
                  rows={3}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white text-sm rounded-xl p-3 border border-slate-200 dark:border-slate-800 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Location</label>
                <input
                  type="text"
                  value={editLocation}
                  onChange={(e) => setEditLocation(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white text-sm rounded-xl px-3 py-2.5 border border-slate-200 dark:border-slate-800 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Website URL</label>
                <input
                  type="url"
                  value={editWebsite}
                  onChange={(e) => setEditWebsite(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white text-sm rounded-xl px-3 py-2.5 border border-slate-200 dark:border-slate-800 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Profile Picture (Upload from Device)</label>
                <div className="flex items-center gap-4">
                  <img src={editAvatar} alt="avatar preview" className="w-14 h-14 rounded-full object-cover ring-2 ring-indigo-500" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          if (reader.result) {
                            setEditAvatar(reader.result as string);
                          }
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full text-xs text-slate-500 dark:text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-600 dark:file:bg-indigo-950/50 dark:file:text-indigo-400 hover:file:bg-indigo-100 cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Cover Image (Upload from Device)</label>
                <div className="flex items-center gap-4">
                  <div className="w-24 h-12 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 shrink-0">
                    <img src={editCover} alt="cover preview" className="w-full h-full object-cover" />
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          if (reader.result) {
                            setEditCover(reader.result as string);
                          }
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full text-xs text-slate-500 dark:text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-600 dark:file:bg-indigo-950/50 dark:file:text-indigo-400 hover:file:bg-indigo-100 cursor-pointer"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl shadow transition text-sm"
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
      {/* Image Viewer Modal */}
      <ImageViewerModal imageUrl={imageViewerUrl} onClose={() => setImageViewerUrl(null)} />
    </div>
  );
};
