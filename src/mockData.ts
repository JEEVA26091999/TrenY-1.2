import { User, Post, Comment, Notification, Conversation, Message, Trend, VerificationRequest } from './types';

export const INITIAL_USERS: User[] = [
  {
    id: 'user_1',
    fullName: 'Alex Vance',
    username: 'alexdev',
    email: 'alex@twiny.app',
    bio: 'Software engineer & UI architect. Building the future of social web. 🚀 Flutter & React enthusiast.',
    profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
    website: 'https://twiny.app',
    location: 'San Francisco, CA',
    verified: true,
    badgeTier: 'Blue',
    followersCount: 1420,
    followingCount: 385,
    postsCount: 42,
    createdAt: '2024-01-15T10:00:00Z',
    isPrivate: false,
  },
  {
    id: 'user_2',
    fullName: 'Sarah Chen',
    username: 'sarahdesign',
    email: 'sarah@twiny.app',
    bio: 'Lead Product Designer at Studio X. Obsessed with typography, minimalism, and micro-interactions ✨',
    profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200&auto=format&fit=crop&q=80',
    website: 'https://dribbble.com',
    location: 'New York, NY',
    verified: true,
    badgeTier: 'Gold',
    followersCount: 3890,
    followingCount: 512,
    postsCount: 89,
    createdAt: '2024-01-10T12:30:00Z',
    isPrivate: false,
  },
  {
    id: 'user_3',
    fullName: 'Marcus Thorne',
    username: 'cryptoking',
    email: 'marcus@twiny.app',
    bio: 'Web3 builder, AI researcher, and coffee addict. Opinions are my own. ☕️🤖',
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&auto=format&fit=crop&q=80',
    website: 'https://github.com',
    location: 'Austin, TX',
    verified: false,
    followersCount: 892,
    followingCount: 1200,
    postsCount: 156,
    createdAt: '2024-02-01T08:15:00Z',
    isPrivate: false,
  },
  {
    id: 'user_4',
    fullName: 'Elena Rostova',
    username: 'elena_photo',
    email: 'elena@twiny.app',
    bio: 'Professional portrait and landscape photographer. Capturing light across continents 📷✈️',
    profileImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&auto=format&fit=crop&q=80',
    website: 'https://instagram.com',
    location: 'Reykjavik, Iceland',
    verified: true,
    badgeTier: 'Pink',
    followersCount: 5400,
    followingCount: 420,
    postsCount: 112,
    createdAt: '2024-01-20T14:20:00Z',
    isPrivate: false,
  }
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post_1',
    authorId: 'user_2',
    content: 'Just shipped our new dark mode color system on #TwinY! The contrast ratios and fluid transitions make late-night scrolling an absolute joy. What do you think of the new aesthetics? 🌙✨',
    imageUrls: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80'
    ],
    hashtags: ['TwinY', 'UIDesign', 'DarkMode'],
    mentions: [],
    likesCount: 142,
    commentsCount: 28,
    repostsCount: 19,
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(), // 35 mins ago
    visibility: 'public',
    likedByUsers: ['user_1', 'user_3'],
    bookmarkedByUsers: ['user_1']
  },
  {
    id: 'post_2',
    authorId: 'user_1',
    content: 'Building real-time social apps with optimistic UI updates is so satisfying. When users like or comment, the state updates instantly before server confirmation. Smooth as butter! 🧈🚀 cc @sarahdesign',
    imageUrls: [],
    hashtags: ['Coding', 'WebDev', 'Architecture'],
    mentions: ['sarahdesign'],
    likesCount: 89,
    commentsCount: 12,
    repostsCount: 7,
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
    visibility: 'public',
    likedByUsers: ['user_2'],
    bookmarkedByUsers: []
  },
  {
    id: 'post_3',
    authorId: 'user_4',
    content: 'Chasing the midnight sun across the highlands of Iceland. Nature never ceases to amaze with its breathtaking gradients. 🏔️🇳🇴 #Photography #Travel #Nature',
    imageUrls: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&auto=format&fit=crop&q=80'
    ],
    hashtags: ['Photography', 'Travel', 'Nature'],
    mentions: [],
    likesCount: 421,
    commentsCount: 45,
    repostsCount: 84,
    createdAt: new Date(Date.now() - 1000 * 60 * 300).toISOString(), // 5 hours ago
    visibility: 'public',
    likedByUsers: ['user_1', 'user_2', 'user_3'],
    bookmarkedByUsers: ['user_2', 'user_3']
  },
  {
    id: 'post_4',
    authorId: 'user_3',
    content: 'The intersection of decentralized protocols and real-time social networks is the biggest trend to watch this year. Decentralization meets high-speed performance. 🌐💡 #Web3 #AI #TechTrends',
    imageUrls: [],
    hashtags: ['Web3', 'AI', 'TechTrends'],
    mentions: [],
    likesCount: 54,
    commentsCount: 8,
    repostsCount: 5,
    createdAt: new Date(Date.now() - 1000 * 60 * 605).toISOString(), // 10 hours ago
    visibility: 'public',
    likedByUsers: [],
    bookmarkedByUsers: []
  }
];

export const INITIAL_COMMENTS: Comment[] = [
  {
    id: 'comment_1',
    postId: 'post_1',
    authorId: 'user_1',
    content: 'The indigo accent (#6366F1) combined with the deep slate background is absolute perfection! Kudos to the design team 👏',
    likesCount: 12,
    createdAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
    likedByUsers: ['user_2']
  },
  {
    id: 'comment_2',
    postId: 'post_1',
    authorId: 'user_3',
    content: 'Agreed! Love how responsive everything feels.',
    likesCount: 4,
    createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    likedByUsers: []
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif_1',
    senderId: 'user_2',
    receiverId: 'user_1',
    type: 'like',
    postId: 'post_2',
    message: 'sarahdesign liked your post.',
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 50).toISOString()
  },
  {
    id: 'notif_2',
    senderId: 'user_3',
    receiverId: 'user_1',
    type: 'follow',
    message: 'cryptoking started following you.',
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 180).toISOString()
  }
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv_1',
    participants: ['user_1', 'user_2'],
    lastMessage: 'Hey Alex! Are we reviewing the TwinY release checklist today?',
    lastMessageAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    unreadCount: { 'user_1': 1, 'user_2': 0 }
  },
  {
    id: 'conv_2',
    participants: ['user_1', 'user_4'],
    lastMessage: 'Thanks for the stunning Iceland photos!',
    lastMessageAt: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
    unreadCount: { 'user_1': 0, 'user_4': 0 }
  }
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 'msg_1',
    conversationId: 'conv_1',
    senderId: 'user_2',
    content: 'Hey Alex! Are we reviewing the TwinY release checklist today?',
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    isRead: false
  }
];

export const INITIAL_TRENDS: Trend[] = [
  { tag: '#TwinYLaunch', category: 'Technology · Trending', postsCount: '14.2K posts', slug: 'TwinYLaunch' },
  { tag: '#UIDesign', category: 'Design · Trending', postsCount: '8.9K posts', slug: 'UIDesign' },
  { tag: '#WebDev', category: 'Software · Trending', postsCount: '24.5K posts', slug: 'WebDev' },
  { tag: '#Photography', category: 'Arts · Trending', postsCount: '52.1K posts', slug: 'Photography' },
  { tag: '#ArtificialIntelligence', category: 'Technology · Trending', postsCount: '98.3K posts', slug: 'ArtificialIntelligence' }
];

export const INITIAL_VERIFICATIONS: VerificationRequest[] = [
  {
    requestId: 'ver_501',
    userId: 'usr_2001',
    accountCategory: 'Government',
    orgType: 'GOVT_INST',
    displayName: 'Tamil Nadu e-Governance Agency',
    badgeTier: 'Grey',
    domainDocsCheck: 'Verified',
    decision: 'Approve',
    reviewerNote: 'Official .gov.in domain confirmed',
    docsUrl: 'https://private-r2.twiny.app/kyc/ver_501_gov_letter.pdf'
  },
  {
    requestId: 'ver_502',
    userId: 'usr_2002',
    accountCategory: 'Organization',
    orgType: 'NEWS_MEDIA',
    displayName: 'The Daily Chronicle Media Pvt Ltd',
    badgeTier: 'Gold',
    domainDocsCheck: 'Verified',
    decision: 'Approve',
    reviewerNote: 'Press & corporate registration verified',
    docsUrl: 'https://private-r2.twiny.app/kyc/ver_502_rni_cert.pdf'
  },
  {
    requestId: 'ver_503',
    userId: 'usr_2003',
    accountCategory: 'Organization',
    orgType: 'EDU_ACAD',
    displayName: 'Indian Institute of Tech & Science',
    badgeTier: 'Gold',
    domainDocsCheck: 'Pending Check',
    decision: 'Pending',
    reviewerNote: 'Verifying registrar email & accreditation',
    docsUrl: 'https://private-r2.twiny.app/kyc/ver_503_ugc_id.pdf'
  },
  {
    requestId: 'ver_504',
    userId: 'usr_2004',
    accountCategory: 'Organization',
    orgType: 'NGO_NONPROFIT',
    displayName: 'GreenEarth Environmental Foundation',
    badgeTier: 'Gold',
    domainDocsCheck: 'Incomplete',
    decision: 'Request Info',
    reviewerNote: 'Need registration certificate upload',
    docsUrl: ''
  },
  {
    requestId: 'ver_505',
    userId: 'usr_2005',
    accountCategory: 'Individual',
    orgType: 'PUBLIC_FIG',
    displayName: 'Arjun Karthik (Tech Journalist)',
    badgeTier: 'Blue',
    domainDocsCheck: 'Verified',
    decision: 'Approve',
    reviewerNote: 'ID and journalism bylines confirmed',
    docsUrl: 'https://private-r2.twiny.app/kyc/ver_505_press_id.pdf'
  },
  {
    requestId: 'ver_50',
    userId: 'usr_2005',
    accountCategory: 'Official',
    orgType: 'Official',
    displayName: 'Arjun Karthik (TrenY Official)',
    badgeTier: 'Pink',
    domainDocsCheck: 'Verified',
    decision: 'Approve',
    reviewerNote: 'ID and journalism bylines confirmed',
    docsUrl: 'https://private-r2.twiny.app/kyc/ver_50_official_id.pdf'
  }
];

