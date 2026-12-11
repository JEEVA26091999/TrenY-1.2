import React, { useState } from 'react';
import { useTwinY } from '../context/TwinYContext';
import { Mail, Send, Sparkles, User as UserIcon } from 'lucide-react';

export const MessagesScreen: React.FC = () => {
  const { currentUser, users, conversations, messages, activeConversationId, setActiveConversationId, sendMessage } = useTwinY();
  const [msgInput, setMsgInput] = useState('');
  const [searchUserQuery, setSearchUserQuery] = useState('');

  if (!currentUser) {
    return (
      <div className="flex-1 p-12 text-center flex flex-col items-center justify-center gap-3">
        <Mail className="w-12 h-12 text-slate-400" />
        <h2 className="font-bold text-xl text-slate-900 dark:text-white">Sign in to view messages</h2>
        <p className="text-sm text-slate-500">Connect securely with private 1-on-1 conversations.</p>
      </div>
    );
  }

  const myConversations = conversations.filter(c => c.participants.includes(currentUser.id));
  const activeConv = myConversations.find(c => c.id === activeConversationId);

  // Get recipient user in active conversation
  const recipientId = activeConv ? activeConv.participants.find(id => id !== currentUser.id) : null;
  const recipient = users.find(u => u.id === recipientId);
  const activeMessages = messages.filter(m => m.conversationId === activeConversationId);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgInput.trim() || !recipientId) return;
    sendMessage(recipientId, msgInput);
    setMsgInput('');
  };

  const matchingUsers = users.filter(u => u.id !== currentUser.id && (u.fullName.toLowerCase().includes(searchUserQuery.toLowerCase()) || u.username.toLowerCase().includes(searchUserQuery.toLowerCase())));

  return (
    <div className="flex-1 min-h-screen border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] flex flex-col lg:flex-row pb-24 lg:pb-0">
      {/* Conversations List Sidebar */}
      <div className={`w-full lg:w-80 border-r border-slate-200 dark:border-slate-800 flex flex-col ${activeConversationId ? 'hidden lg:flex' : 'flex'}`}>
        <div className="p-4 border-b border-slate-200 dark:border-slate-800">
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2 mb-3">
            <Mail className="w-5 h-5 text-indigo-500" />
            <span>Messages</span>
          </h1>
          <input
            type="text"
            placeholder="Search users to message..."
            value={searchUserQuery}
            onChange={(e) => setSearchUserQuery(e.target.value)}
            className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white text-xs rounded-xl px-3.5 py-2.5 border border-transparent focus:border-indigo-500 focus:outline-none"
          />
        </div>

        {searchUserQuery ? (
          <div className="flex flex-col p-2 gap-1 overflow-y-auto max-h-96">
            <span className="text-xs font-bold text-slate-400 px-3 py-1">Start New Chat</span>
            {matchingUsers.map(u => (
              <div
                key={u.id}
                onClick={() => {
                  sendMessage(u.id, 'Hi! Let chat on TwinY 👋');
                  setSearchUserQuery('');
                }}
                className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <img src={u.profileImage} alt={u.username} className="w-10 h-10 rounded-full object-cover" />
                <div className="truncate flex flex-col">
                  <span className="font-bold text-sm text-slate-900 dark:text-white truncate">{u.fullName}</span>
                  <span className="text-xs text-slate-500 truncate">@{u.username}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800 overflow-y-auto">
            {myConversations.length > 0 ? (
              myConversations.map(conv => {
                const otherId = conv.participants.find(id => id !== currentUser.id);
                const otherUser = users.find(u => u.id === otherId);
                if (!otherUser) return null;
                const isSelected = conv.id === activeConversationId;
                return (
                  <div
                    key={conv.id}
                    onClick={() => setActiveConversationId(conv.id)}
                    className={`p-4 flex items-center gap-3 cursor-pointer transition ${
                      isSelected ? 'bg-indigo-50/50 dark:bg-indigo-950/30' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <img src={otherUser.profileImage} alt={otherUser.username} className="w-12 h-12 rounded-full object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-slate-900 dark:text-white truncate">{otherUser.fullName}</span>
                        <span className="text-[10px] text-slate-400">
                          {new Date(conv.lastMessageAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">{conv.lastMessage}</p>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-8 text-center text-slate-400 text-sm">No conversations yet. Search a user above to chat!</div>
            )}
          </div>
        )}
      </div>

      {/* Active Chat Window */}
      <div className={`flex-1 flex flex-col ${!activeConversationId ? 'hidden lg:flex' : 'flex'}`}>
        {activeConv && recipient ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-white dark:bg-[#0F172A] sticky top-0 z-10">
              <button 
                onClick={() => setActiveConversationId(null)}
                className="lg:hidden p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                ←
              </button>
              <img src={recipient.profileImage} alt={recipient.username} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{recipient.fullName}</h3>
                <span className="text-xs text-slate-500">@{recipient.username}</span>
              </div>
            </div>

            {/* Messages Feed */}
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
              {activeMessages.map(m => {
                const isMe = m.senderId === currentUser.id;
                return (
                  <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs sm:max-w-md rounded-2xl px-4 py-3 text-sm shadow-sm ${
                      isMe 
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-br-none' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-bl-none'
                    }`}>
                      <p>{m.content}</p>
                      <span className={`text-[10px] mt-1 block text-right ${isMe ? 'text-indigo-200' : 'text-slate-400'}`}>
                        {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Send Message Input */}
            <form onSubmit={handleSend} className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-white dark:bg-[#0F172A]">
              <input
                type="text"
                placeholder="Type a message..."
                value={msgInput}
                onChange={(e) => setMsgInput(e.target.value)}
                className="flex-1 bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white text-sm rounded-2xl px-4 py-3 border border-transparent focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!msgInput.trim()}
                className="p-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-2xl shadow transition flex items-center justify-center"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center gap-3">
            <Sparkles className="w-12 h-12 text-slate-400" />
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Select a conversation</h3>
            <p className="text-sm text-slate-500">Choose from your existing chats or search a user to start messaging.</p>
          </div>
        )}
      </div>
    </div>
  );
};
