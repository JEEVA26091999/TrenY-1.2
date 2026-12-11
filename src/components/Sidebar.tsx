import React, { useState } from 'react';
import { useTwinY } from '../context/TwinYContext';
import { 
  Home, 
  Search, 
  Bell, 
  Mail, 
  Bookmark, 
  User as UserIcon, 
  Settings, 
  PlusCircle, 
  LogOut, 
  Sparkles,
  ChevronDown,
  Check
} from 'lucide-react';

interface SidebarProps {
  onOpenCreatePost: () => void;
  onOpenAuth: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenCreatePost, onOpenAuth }) => {
  const { 
    currentUser, 
    activeScreen, 
    setActiveScreen, 
    notifications, 
    conversations, 
    logout, 
    users, 
    switchUser 
  } = useTwinY();

  const [showAccountMenu, setShowAccountMenu] = useState(false);

  const unreadNotifs = notifications.filter(n => !n.isRead).length;
  const unreadMessages = conversations.reduce((acc, c) => acc + (currentUser ? (c.unreadCount[currentUser.id] || 0) : 0), 0);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifs },
    { id: 'messages', label: 'Messages', icon: Mail, badge: unreadMessages },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
    { id: 'profile', label: 'Profile', icon: UserIcon },
  ];

  return (
    <aside className="w-20 xl:w-64 h-screen sticky top-0 flex flex-col justify-between border-r border-slate-200 dark:border-slate-800 p-3 xl:p-4 bg-white dark:bg-[#0F172A] z-30 select-none">
      <div className="flex flex-col gap-2">
        {/* Logo */}
        <div 
          onClick={() => setActiveScreen('home')}
          className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition"
        >
          <img src="/assets/aistudio/background-removed_bfb6b54c.png" alt="TrenY Logo" className="w-12 h-12 rounded-xl object-cover shadow-xl shadow-indigo-500/30 bg-gradient-to-tr from-indigo-600/20 to-violet-500/20 p-0.5" />
          <div className="hidden xl:flex flex-col">
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">TrenY</span>
            <span className="text-xs text-indigo-500 font-medium">Connect & Express</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-1 mt-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'profile' && currentUser) {
                    // switch profile to current user
                  }
                  setActiveScreen(item.id);
                }}
                className={`flex items-center gap-4 p-3.5 rounded-2xl transition font-medium text-base group relative ${
                  isActive 
                    ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold' 
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="relative">
                  <Icon className={`w-6 h-6 transition group-hover:scale-110 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'}`} />
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center shadow">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="hidden xl:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>


      </div>

      {/* User profile / Switcher footer */}
      {currentUser ? (
        <div className="relative">
          {showAccountMenu && (
            <div className="absolute bottom-16 left-0 right-0 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl p-2 z-50 flex flex-col gap-1">
              <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Switch Account
              </div>
              {users.map((u) => (
                <button
                  key={u.id}
                  onClick={() => {
                    switchUser(u.id);
                    setShowAccountMenu(false);
                  }}
                  className={`flex items-center justify-between p-2 rounded-xl text-left transition ${
                    currentUser.id === u.id ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <img src={u.profileImage} alt={u.username} className="w-8 h-8 rounded-full object-cover" />
                    <div className="truncate flex flex-col">
                      <span className="text-xs font-bold truncate">{u.fullName}</span>
                      <span className="text-[11px] text-slate-500 truncate">@{u.username}</span>
                    </div>
                  </div>
                  {currentUser.id === u.id && <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
                </button>
              ))}
              <div className="border-t border-slate-200 dark:border-slate-700 my-1"></div>
              <button
                onClick={() => {
                  logout();
                  setShowAccountMenu(false);
                }}
                className="flex items-center gap-2 p-2 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-medium transition"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout @{currentUser.username}</span>
              </button>
            </div>
          )}

          <div 
            onClick={() => setShowAccountMenu(prev => !prev)}
            className="flex items-center justify-between p-2 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800/80 cursor-pointer transition border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
          >
            <div className="flex items-center gap-3 truncate">
              <img src={currentUser.profileImage} alt={currentUser.username} className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/30" />
              <div className="hidden xl:flex flex-col truncate">
                <span className="text-sm font-bold text-slate-900 dark:text-white truncate">{currentUser.fullName}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 truncate">@{currentUser.username}</span>
              </div>
            </div>
            <ChevronDown className="hidden xl:block w-4 h-4 text-slate-400" />
          </div>
        </div>
      ) : (
        <button
          onClick={onOpenAuth}
          className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition text-sm font-semibold text-slate-900 dark:text-white"
        >
          <UserIcon className="w-4 h-4" />
          <span className="hidden xl:inline">Account Login</span>
        </button>
      )}
    </aside>
  );
};
