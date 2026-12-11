import React, { useState } from 'react';
import { TwinYProvider, useTwinY } from './context/TwinYContext';
import { Sidebar } from './components/Sidebar';
import { RightSidebar } from './components/RightSidebar';
import { CreatePostModal } from './components/CreatePostModal';
import { AuthModal } from './components/AuthModal';
import { Plus } from 'lucide-react';

import { HomeScreen } from './screens/HomeScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { SearchScreen } from './screens/SearchScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { MessagesScreen } from './screens/MessagesScreen';
import { BookmarksScreen } from './screens/BookmarksScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { PostDetailScreen } from './screens/PostDetailScreen';
import { VerificationScreen } from './screens/VerificationScreen';

const TwinYMain: React.FC = () => {
  const { activeScreen, toastMessage, currentUser } = useTwinY();
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home': return <HomeScreen onOpenCreatePost={() => setIsCreatePostOpen(true)} />;
      case 'explore': return <ExploreScreen />;
      case 'search': return <SearchScreen />;
      case 'notifications': return <NotificationsScreen />;
      case 'messages': return <MessagesScreen />;
      case 'bookmarks': return <BookmarksScreen />;
      case 'profile': return <ProfileScreen />;
      case 'settings': return <SettingsScreen />;
      case 'post_detail': return <PostDetailScreen />;
      case 'verification': return <VerificationScreen />;
      default: return <HomeScreen onOpenCreatePost={() => setIsCreatePostOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white flex justify-center selection:bg-indigo-500 selection:text-white">
      <div className="w-full max-w-7xl flex justify-between relative">
        {/* Left Sidebar */}
        <Sidebar 
          onOpenCreatePost={() => setIsCreatePostOpen(true)} 
          onOpenAuth={() => setIsAuthOpen(true)} 
        />

        {/* Main Content Area */}
        <main className="flex-1 max-w-2xl min-h-screen">
          {renderScreen()}
        </main>

        {/* Right Sidebar */}
        <RightSidebar />

        {/* Floating Create Post Button at Right Bottom */}
        {currentUser && (
          <button
            onClick={() => setIsCreatePostOpen(true)}
            className="fixed bottom-6 right-6 z-45 w-14 h-14 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-2xl flex items-center justify-center hover:scale-110 transition duration-300 group"
            title="Create Post"
          >
            <Plus className="w-6 h-6 transition group-hover:rotate-90" />
          </button>
        )}

        {/* Modals */}
        <CreatePostModal isOpen={isCreatePostOpen} onClose={() => setIsCreatePostOpen(false)} />
        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />

        {/* Toast Popup Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 left-6 z-50 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-3 rounded-2xl shadow-2xl font-bold text-sm flex items-center gap-2 animate-bounce">
            <span>✨ {toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <TwinYProvider>
      <TwinYMain />
    </TwinYProvider>
  );
}
