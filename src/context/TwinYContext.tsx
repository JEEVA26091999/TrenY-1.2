import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Post, Comment, Notification, Conversation, Message, Trend } from '../types';
import { INITIAL_USERS, INITIAL_POSTS, INITIAL_COMMENTS, INITIAL_NOTIFICATIONS, INITIAL_CONVERSATIONS, INITIAL_MESSAGES, INITIAL_TRENDS } from '../mockData';

interface TwinYContextType {
  currentUser: User | null;
  users: User[];
  posts: Post[];
  comments: Comment[];
  notifications: Notification[];
  conversations: Conversation[];
  messages: Message[];
  trends: Trend[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeScreen: string; // 'home' | 'explore' | 'search' | 'notifications' | 'messages' | 'bookmarks' | 'profile' | 'settings' | 'post_detail'
  setActiveScreen: (screen: string) => void;
  selectedPostId: string | null;
  setSelectedPostId: (id: string | null) => void;
  selectedProfileUserId: string | null;
  setSelectedProfileUserId: (id: string | null) => void;
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  login: (email: string, pass: string) => boolean;
  register: (fullName: string, username: string, email: string, pass: string) => boolean;
  logout: () => void;
  switchUser: (userId: string) => void;
  createPost: (content: string, imageUrls?: string[], visibility?: 'public' | 'followers' | 'mentioned') => void;
  deletePost: (postId: string) => void;
  editPost: (postId: string, content: string) => void;
  toggleLikePost: (postId: string) => void;
  toggleBookmarkPost: (postId: string) => void;
  repostPost: (postId: string) => void;
  addComment: (postId: string, content: string, parentCommentId?: string) => void;
  toggleLikeComment: (commentId: string) => void;
  deleteComment: (commentId: string) => void;
  toggleFollowUser: (userId: string) => void;
  sendMessage: (recipientId: string, content: string) => void;
  markNotificationAsRead: (notifId: string) => void;
  markAllNotificationsRead: () => void;
  updateProfile: (updatedData: Partial<User>) => void;
  blockedUserIds: string[];
  blockUser: (userId: string) => void;
  reportContent: (type: 'post' | 'user' | 'comment', id: string, reason: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const TwinYContext = createContext<TwinYContextType | undefined>(undefined);

export const TwinYProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('twiny_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('twiny_current_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_USERS[0];
      }
    }
    return INITIAL_USERS[0]; // Default logged in as Alex Vance for instant smooth exploration
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('twiny_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [comments, setComments] = useState<Comment[]>(() => {
    const saved = localStorage.getItem('twiny_comments');
    return saved ? JSON.parse(saved) : INITIAL_COMMENTS;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('twiny_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem('twiny_conversations');
    return saved ? JSON.parse(saved) : INITIAL_CONVERSATIONS;
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('twiny_messages');
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });

  const [trends] = useState<Trend[]>(INITIAL_TRENDS);

  const [activeTab, setActiveTab] = useState<string>('for_you');
  const [activeScreen, setActiveScreen] = useState<string>('home');
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [selectedProfileUserId, setSelectedProfileUserId] = useState<string | null>(null);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('twiny_dark_mode');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [blockedUserIds, setBlockedUserIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('twiny_blocked');
    return saved ? JSON.parse(saved) : [];
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('twiny_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('twiny_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('twiny_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('twiny_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('twiny_comments', JSON.stringify(comments));
  }, [comments]);

  useEffect(() => {
    localStorage.setItem('twiny_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('twiny_conversations', JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem('twiny_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('twiny_dark_mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const login = (email: string): boolean => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() || u.username.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentUser(found);
      showToast(`Welcome back, @${found.username}!`);
      return true;
    }
    showToast('User not found. Try demo accounts or register.');
    return false;
  };

  const register = (fullName: string, username: string, email: string): boolean => {
    const exists = users.some(u => u.username.toLowerCase() === username.toLowerCase() || u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      showToast('Username or email already exists.');
      return false;
    }
    const newUser: User = {
      id: `user_${Date.now()}`,
      fullName,
      username: username.replace('@', ''),
      email,
      bio: 'New TwinY explorer 🌟',
      profileImage: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 900000000)}?w=400&auto=format&fit=crop&q=80`,
      coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
      verified: false,
      followersCount: 0,
      followingCount: 0,
      postsCount: 0,
      createdAt: new Date().toISOString(),
      isPrivate: false,
    };
    setUsers(prev => [newUser, ...prev]);
    setCurrentUser(newUser);
    showToast('Account created successfully! Welcome to TwinY 🎉');
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('Logged out successfully');
  };

  const switchUser = (userId: string) => {
    const target = users.find(u => u.id === userId);
    if (target) {
      setCurrentUser(target);
      showToast(`Switched account to @${target.username}`);
    }
  };

  const createPost = (content: string, imageUrls?: string[], visibility: 'public' | 'followers' | 'mentioned' = 'public') => {
    if (!currentUser) return;
    if (!content.trim() && (!imageUrls || imageUrls.length === 0)) return;

    // Extract hashtags
    const hashtags = (content.match(/#[a-zA-Z0-9_]+/g) || []).map(tag => tag.replace('#', ''));
    // Extract mentions
    const mentions = (content.match(/@[a-zA-Z0-9_]+/g) || []).map(mention => mention.replace('@', ''));

    const newPost: Post = {
      id: `post_${Date.now()}`,
      authorId: currentUser.id,
      content,
      imageUrls: imageUrls && imageUrls.length > 0 ? imageUrls : undefined,
      hashtags,
      mentions,
      likesCount: 0,
      commentsCount: 0,
      repostsCount: 0,
      createdAt: new Date().toISOString(),
      visibility,
      likedByUsers: [],
      bookmarkedByUsers: []
    };

    setPosts(prev => [newPost, ...prev]);

    // Update user posts count
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, postsCount: u.postsCount + 1 } : u));
    setCurrentUser(prev => prev ? { ...prev, postsCount: prev.postsCount + 1 } : null);

    // Notify mentioned users
    mentions.forEach(mentionUsername => {
      const mentionedUser = users.find(u => u.username.toLowerCase() === mentionUsername.toLowerCase());
      if (mentionedUser && mentionedUser.id !== currentUser.id) {
        const notif: Notification = {
          id: `notif_${Date.now()}_${Math.random()}`,
          senderId: currentUser.id,
          receiverId: mentionedUser.id,
          type: 'mention',
          postId: newPost.id,
          message: `@${currentUser.username} mentioned you in a post.`,
          isRead: false,
          createdAt: new Date().toISOString()
        };
        setNotifications(n => [notif, ...n]);
      }
    });

    showToast('Post published successfully!');
  };

  const deletePost = (postId: string) => {
    const post = posts.find(p => p.id === postId);
    if (!post || !currentUser) return;
    if (post.authorId !== currentUser.id) {
      showToast('You can only delete your own posts.');
      return;
    }
    setPosts(prev => prev.filter(p => p.id !== postId));
    setUsers(prev => prev.map(u => u.id === post.authorId ? { ...u, postsCount: Math.max(0, u.postsCount - 1) } : u));
    if (currentUser.id === post.authorId) {
      setCurrentUser(prev => prev ? { ...prev, postsCount: Math.max(0, prev.postsCount - 1) } : null);
    }
    showToast('Post deleted');
  };

  const editPost = (postId: string, newContent: string) => {
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, content: newContent, isEdited: true } : p));
    showToast('Post updated');
  };

  const toggleLikePost = (postId: string) => {
    if (!currentUser) return;
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const likedBy = p.likedByUsers || [];
        const isLiked = likedBy.includes(currentUser.id);
        const newLikedBy = isLiked ? likedBy.filter(id => id !== currentUser.id) : [...likedBy, currentUser.id];
        const newLikesCount = isLiked ? p.likesCount - 1 : p.likesCount + 1;

        // Add notification if liked someone else's post
        if (!isLiked && p.authorId !== currentUser.id) {
          const notif: Notification = {
            id: `notif_${Date.now()}`,
            senderId: currentUser.id,
            receiverId: p.authorId,
            type: 'like',
            postId: p.id,
            message: `@${currentUser.username} liked your post.`,
            isRead: false,
            createdAt: new Date().toISOString()
          };
          setNotifications(n => [notif, ...n]);
        }

        return { ...p, likedByUsers: newLikedBy, likesCount: newLikesCount };
      }
      return p;
    }));
  };

  const toggleBookmarkPost = (postId: string) => {
    if (!currentUser) return;
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const bookmarked = p.bookmarkedByUsers || [];
        const isBookmarked = bookmarked.includes(currentUser.id);
        const newBookmarked = isBookmarked ? bookmarked.filter(id => id !== currentUser.id) : [...bookmarked, currentUser.id];
        showToast(isBookmarked ? 'Removed from bookmarks' : 'Added to bookmarks 🔖');
        return { ...p, bookmarkedByUsers: newBookmarked };
      }
      return p;
    }));
  };

  const repostPost = (postId: string) => {
    if (!currentUser) return;
    const target = posts.find(p => p.id === postId);
    if (!target) return;

    const repostedBy = target.repostedByUsers || [];
    const isAlreadyReposted = repostedBy.includes(currentUser.id);

    if (isAlreadyReposted) {
      // Undo repost
      const newRepostedBy = repostedBy.filter(id => id !== currentUser.id);
      setPosts(prev => prev.map(p => p.id === postId ? {
        ...p,
        repostedByUsers: newRepostedBy,
        repostsCount: Math.max(0, p.repostsCount - 1)
      } : p));
      showToast('Repost undone');
      return;
    }

    // Add repost (one time per user)
    const newRepostedBy = [...repostedBy, currentUser.id];
    setPosts(prev => prev.map(p => p.id === postId ? {
      ...p,
      repostedByUsers: newRepostedBy,
      repostsCount: p.repostsCount + 1
    } : p));

    showToast('Reposted successfully! 🔁');
  };

  const addComment = (postId: string, content: string, parentCommentId?: string) => {
    if (!currentUser || !content.trim()) return;
    const newComment: Comment = {
      id: `comment_${Date.now()}`,
      postId,
      authorId: currentUser.id,
      content,
      likesCount: 0,
      parentCommentId,
      createdAt: new Date().toISOString(),
      likedByUsers: []
    };

    setComments(prev => [...prev, newComment]);
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p));

    const targetPost = posts.find(p => p.id === postId);
    if (targetPost && targetPost.authorId !== currentUser.id) {
      const notif: Notification = {
        id: `notif_${Date.now()}`,
        senderId: currentUser.id,
        receiverId: targetPost.authorId,
        type: 'comment',
        postId,
        message: `@${currentUser.username} commented on your post.`,
        isRead: false,
        createdAt: new Date().toISOString()
      };
      setNotifications(n => [notif, ...n]);
    }

    showToast('Reply added');
  };

  const toggleLikeComment = (commentId: string) => {
    if (!currentUser) return;
    setComments(prev => prev.map(c => {
      if (c.id === commentId) {
        const liked = c.likedByUsers || [];
        const isLiked = liked.includes(currentUser.id);
        const newLiked = isLiked ? liked.filter(id => id !== currentUser.id) : [...liked, currentUser.id];
        return { ...c, likedByUsers: newLiked, likesCount: isLiked ? c.likesCount - 1 : c.likesCount + 1 };
      }
      return c;
    }));
  };

  const deleteComment = (commentId: string) => {
    const target = comments.find(c => c.id === commentId);
    if (!target) return;
    setComments(prev => prev.filter(c => c.id !== commentId));
    setPosts(prev => prev.map(p => p.id === target.postId ? { ...p, commentsCount: Math.max(0, p.commentsCount - 1) } : p));
    showToast('Comment deleted');
  };

  const toggleFollowUser = (userId: string) => {
    if (!currentUser || currentUser.id === userId) return;
    const targetUser = users.find(u => u.id === userId);
    if (!targetUser) return;

    const isFollowing = currentUser.followingCount > 0; // Simplified check or maintain array if desired
    // For robust demo, let's toggle follower counts
    const newFollowingCount = isFollowing ? Math.max(0, currentUser.followingCount - 1) : currentUser.followingCount + 1;
    const newTargetFollowers = isFollowing ? Math.max(0, targetUser.followersCount - 1) : targetUser.followersCount + 1;

    setCurrentUser(prev => prev ? { ...prev, followingCount: newFollowingCount } : null);
    setUsers(prev => prev.map(u => {
      if (u.id === userId) return { ...u, followersCount: newTargetFollowers };
      if (u.id === currentUser.id) return { ...u, followingCount: newFollowingCount };
      return u;
    }));

    if (!isFollowing) {
      const notif: Notification = {
        id: `notif_${Date.now()}`,
        senderId: currentUser.id,
        receiverId: userId,
        type: 'follow',
        message: `@${currentUser.username} started following you.`,
        isRead: false,
        createdAt: new Date().toISOString()
      };
      setNotifications(n => [notif, ...n]);
      showToast(`Started following @${targetUser.username}`);
    } else {
      showToast(`Unfollowed @${targetUser.username}`);
    }
  };

  const sendMessage = (recipientId: string, content: string) => {
    if (!currentUser || !content.trim()) return;

    // Find conversation between current user and recipient
    let conv = conversations.find(c => c.participants.includes(currentUser.id) && c.participants.includes(recipientId));

    let convId = conv ? conv.id : `conv_${Date.now()}`;

    if (!conv) {
      const newConv: Conversation = {
        id: convId,
        participants: [currentUser.id, recipientId],
        lastMessage: content,
        lastMessageAt: new Date().toISOString(),
        unreadCount: { [recipientId]: 1, [currentUser.id]: 0 }
      };
      setConversations(prev => [newConv, ...prev]);
    } else {
      setConversations(prev => prev.map(c => c.id === convId ? {
        ...c,
        lastMessage: content,
        lastMessageAt: new Date().toISOString(),
        unreadCount: { ...c.unreadCount, [recipientId]: (c.unreadCount[recipientId] || 0) + 1 }
      } : c));
    }

    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      conversationId: convId,
      senderId: currentUser.id,
      content,
      createdAt: new Date().toISOString(),
      isRead: false
    };

    setMessages(prev => [...prev, newMessage]);
    setActiveConversationId(convId);
    showToast('Message sent');
  };

  const markNotificationAsRead = (notifId: string) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, isRead: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    showToast('All notifications marked as read');
  };

  const updateProfile = (updatedData: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updatedData };
    setCurrentUser(updated);
    setUsers(prev => prev.map(u => u.id === currentUser.id ? updated : u));
    showToast('Profile updated successfully!');
  };

  const blockUser = (userId: string) => {
    setBlockedUserIds(prev => [...prev, userId]);
    showToast('User blocked');
  };

  const reportContent = (_type: 'post' | 'user' | 'comment', _id: string, _reason: string) => {
    showToast('Report submitted successfully. Thank you for keeping TwinY safe.');
  };

  return (
    <TwinYContext.Provider
      value={{
        currentUser,
        users,
        posts,
        comments,
        notifications,
        conversations,
        messages,
        trends,
        activeTab,
        setActiveTab,
        activeScreen,
        setActiveScreen,
        selectedPostId,
        setSelectedPostId,
        selectedProfileUserId,
        setSelectedProfileUserId,
        activeConversationId,
        setActiveConversationId,
        darkMode,
        setDarkMode,
        login,
        register,
        logout,
        switchUser,
        createPost,
        deletePost,
        editPost,
        toggleLikePost,
        toggleBookmarkPost,
        repostPost,
        addComment,
        toggleLikeComment,
        deleteComment,
        toggleFollowUser,
        sendMessage,
        markNotificationAsRead,
        markAllNotificationsRead,
        updateProfile,
        blockedUserIds,
        blockUser,
        reportContent,
        toastMessage,
        showToast
      }}
    >
      {children}
    </TwinYContext.Provider>
  );
};

export const useTwinY = () => {
  const context = useContext(TwinYContext);
  if (!context) throw new Error('useTwinY must be used within a TwinYProvider');
  return context;
};
