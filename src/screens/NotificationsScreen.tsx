import React from 'react';
import { useTwinY } from '../context/TwinYContext';
import { Bell, Heart, MessageCircle, Repeat, UserPlus, CheckCheck, Sparkles } from 'lucide-react';

export const NotificationsScreen: React.FC = () => {
  const { notifications, currentUser, users, markNotificationAsRead, markAllNotificationsRead, setSelectedProfileUserId, setActiveScreen } = useTwinY();

  if (!currentUser) {
    return (
      <div className="flex-1 p-12 text-center flex flex-col items-center justify-center gap-3">
        <Bell className="w-12 h-12 text-slate-400" />
        <h2 className="font-bold text-xl text-slate-900 dark:text-white">Sign in to view notifications</h2>
        <p className="text-sm text-slate-500">Stay updated when people like your posts, comment, or follow you.</p>
      </div>
    );
  }

  const myNotifs = notifications.filter(n => n.receiverId === currentUser.id);

  const getIcon = (type: string) => {
    switch (type) {
      case 'like': return <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />;
      case 'comment': return <MessageCircle className="w-5 h-5 text-indigo-500 fill-indigo-500" />;
      case 'repost': return <Repeat className="w-5 h-5 text-emerald-500" />;
      case 'follow': return <UserPlus className="w-5 h-5 text-violet-500" />;
      default: return <Sparkles className="w-5 h-5 text-indigo-500" />;
    }
  };

  return (
    <div className="flex-1 min-h-screen border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-20 flex items-center justify-between px-4 py-3.5">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Bell className="w-5 h-5 text-indigo-500" />
          <span>Notifications</span>
        </h1>
        {myNotifs.length > 0 && (
          <button
            onClick={markAllNotificationsRead}
            className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline bg-indigo-50 dark:bg-indigo-950/50 px-3 py-1.5 rounded-full"
          >
            <CheckCheck className="w-4 h-4" />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      {/* Notifications List */}
      <div className="flex flex-col">
        {myNotifs.length > 0 ? (
          myNotifs.map(notif => {
            const sender = users.find(u => u.id === notif.senderId);
            return (
              <div
                key={notif.id}
                onClick={() => markNotificationAsRead(notif.id)}
                className={`p-4 border-b border-slate-200 dark:border-slate-800 flex items-start gap-3.5 transition cursor-pointer ${
                  notif.isRead ? 'bg-transparent' : 'bg-indigo-50/40 dark:bg-indigo-950/20'
                }`}
              >
                <div className="mt-1 shrink-0">
                  {getIcon(notif.type)}
                </div>

                <div className="flex-1 flex flex-col gap-1">
                  {sender && (
                    <div 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProfileUserId(sender.id);
                        setActiveScreen('profile');
                      }}
                      className="flex items-center gap-2"
                    >
                      <img src={sender.profileImage} alt={sender.username} className="w-8 h-8 rounded-full object-cover" />
                      <span className="font-bold text-sm text-slate-900 dark:text-white hover:underline">{sender.fullName}</span>
                      <span className="text-xs text-slate-400">@{sender.username}</span>
                    </div>
                  )}
                  <p className="text-sm text-slate-800 dark:text-slate-200">{notif.message}</p>
                </div>

                {!notif.isRead && (
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 shrink-0 self-center"></span>
                )}
              </div>
            );
          })
        ) : (
          <div className="p-12 text-center flex flex-col items-center justify-center gap-2">
            <Bell className="w-10 h-10 text-slate-400" />
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">No notifications yet</h3>
            <p className="text-sm text-slate-500">When people interact with you, you'll see it here.</p>
          </div>
        )}
      </div>
    </div>
  );
};
