import React, { useState } from 'react';
import { useTwinY } from '../context/TwinYContext';
import { X, Image as ImageIcon, Globe, Users, Lock, Sparkles } from 'lucide-react';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreatePostModal: React.FC<CreatePostModalProps> = ({ isOpen, onClose }) => {
  const { currentUser, createPost } = useTwinY();
  const [content, setContent] = useState('');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [visibility, setVisibility] = useState<'public' | 'followers' | 'mentioned'>('public');

  if (!isOpen || !currentUser) return null;

  const maxChars = 280;
  const charsRemaining = maxChars - content.length;
  const isOverLimit = charsRemaining < 0;

  const handleAddImage = () => {
    if (imageUrlInput.trim() && imageUrls.length < 4) {
      setImageUrls(prev => [...prev, imageUrlInput.trim()]);
      setImageUrlInput('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setImageUrls(prev => prev.filter((_, i) => i !== index));
  };

  const handlePublish = () => {
    if ((!content.trim() && imageUrls.length === 0) || isOverLimit) return;
    createPost(content, imageUrls, visibility);
    setContent('');
    setImageUrls([]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-[#1E293B] w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            <h2 className="font-bold text-lg text-slate-900 dark:text-white">Create Post</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content area */}
        <div className="p-5 flex gap-4">
          <img src={currentUser.profileImage} alt={currentUser.username} className="w-12 h-12 rounded-full object-cover shrink-0" />
          <div className="flex-1 flex flex-col gap-3">
            <textarea
              rows={4}
              placeholder="What is happening?! #TwinY"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 text-base resize-none focus:outline-none"
            />

            {/* Attached images previews */}
            {imageUrls.length > 0 && (
              <div className="grid grid-cols-2 gap-2 mt-2">
                {imageUrls.map((url, idx) => (
                  <div key={idx} className="relative group rounded-xl overflow-hidden aspect-video bg-slate-100 dark:bg-slate-800">
                    <img src={url} alt="upload preview" className="w-full h-full object-cover" />
                    <button
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-900/80 text-white hover:bg-rose-600 transition"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Add Image URL Input */}
            {imageUrls.length < 4 && (
              <div className="flex gap-2 items-center mt-2">
                <div className="relative flex-1">
                  <ImageIcon className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="url"
                    placeholder="Paste image URL (Unsplash, etc.)..."
                    value={imageUrlInput}
                    onChange={(e) => setImageUrlInput(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white text-xs rounded-xl pl-9 pr-3 py-2.5 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddImage}
                  className="bg-slate-200 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-300 px-4 py-2.5 rounded-xl text-xs font-semibold transition"
                >
                  Add Image
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer controls */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1E293B]/90">
          <div className="flex items-center gap-3">
            {/* Visibility selector */}
            <select
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as any)}
              className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium py-1.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none"
            >
              <option value="public">🌐 Everyone can reply</option>
              <option value="followers">👥 Followers only</option>
            </select>
          </div>

          <div className="flex items-center gap-4">
            <span className={`text-xs font-bold ${isOverLimit ? 'text-rose-500' : 'text-slate-400'}`}>
              {charsRemaining}
            </span>
            <button
              onClick={handlePublish}
              disabled={(!content.trim() && imageUrls.length === 0) || isOverLimit}
              className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-white font-bold py-2.5 px-6 rounded-xl shadow-md shadow-indigo-500/25 transition text-sm"
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
