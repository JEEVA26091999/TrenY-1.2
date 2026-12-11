export interface User {
  id: string;
  fullName: string;
  username: string;
  email: string;
  bio: string;
  profileImage: string;
  coverImage: string;
  website?: string;
  location?: string;
  verified: boolean;
  badgeTier?: 'Blue' | 'Gold' | 'Grey' | 'Pink' | 'Emerald' | 'Violet' | 'Ruby' | 'Cyan' | string;
  followersCount: number;
  followingCount: number;
  postsCount: number;
  createdAt: string;
  isPrivate: boolean;
}

export interface Post {
  id: string;
  authorId: string;
  content: string;
  imageUrls?: string[];
  videoUrl?: string;
  hashtags: string[];
  mentions: string[];
  likesCount: number;
  commentsCount: number;
  repostsCount: number;
  createdAt: string;
  visibility: 'public' | 'followers' | 'mentioned';
  isEdited?: boolean;
  originalPostId?: string; // For reposts/quotes
  quotedPost?: Post;
  likedByUsers?: string[]; // user IDs who liked
  bookmarkedByUsers?: string[]; // user IDs who bookmarked
  repostedByUsers?: string[]; // user IDs who reposted
}

export interface VerificationRequest {
  requestId: string;
  userId: string;
  accountCategory: string;
  orgType: string;
  displayName: string;
  badgeTier: 'Grey' | 'Gold' | 'Blue' | 'Pink';
  domainDocsCheck: 'Verified' | 'Pending Check' | 'Incomplete';
  decision: 'Approve' | 'Pending' | 'Request Info';
  reviewerNote: string;
  docsUrl: string;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  likesCount: number;
  parentCommentId?: string;
  createdAt: string;
  likedByUsers?: string[];
}

export interface Notification {
  id: string;
  senderId: string;
  receiverId: string;
  type: 'like' | 'comment' | 'repost' | 'follow' | 'mention' | 'message';
  postId?: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  imageUrl?: string;
  createdAt: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participants: string[]; // user IDs
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: { [userId: string]: number };
}

export interface Trend {
  tag: string;
  category: string;
  postsCount: string;
  slug: string;
}
