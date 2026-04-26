import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Camera } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const { user } = useAuth();
  const [displayName, setDisplayName] = useState(user?.name || '');
  const [username, setUsername] = useState(user?.email?.split('@')[0] || '');

  if (!isOpen) return null;

  const handleSave = () => {
    // In a real app, we would call an API to update the user profile
    console.log('Saving profile:', { displayName, username });
    onClose();
  };

  const initials = displayName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-[110] p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-md bg-[#1e1e1e] border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden p-8"
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-semibold text-white">Edit profile</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-full transition-all text-white/50 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-col items-center mb-8">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full bg-[#10a37f] flex items-center justify-center text-white text-4xl font-medium shadow-2xl border-4 border-[#1e1e1e]">
              {initials || 'AU'}
            </div>
            <button className="absolute bottom-1 right-1 w-8 h-8 bg-[#2d2d2d] border border-white/10 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all shadow-lg">
              <Camera size={16} />
            </button>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider ml-1">Display name</label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full bg-[#2d2d2d] border border-white/5 rounded-xl px-4 py-3 text-white outline-none focus:ring-1 focus:ring-[#10a37f] transition-all"
              placeholder="Enter display name"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider ml-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#2d2d2d] border border-white/5 rounded-xl px-4 py-3 text-white outline-none focus:ring-1 focus:ring-[#10a37f] transition-all"
              placeholder="Enter username"
            />
          </div>
        </div>

        <p className="text-center text-xs text-white/40 mb-8 leading-relaxed">
          Your profile helps people recognize you. Your name and username are also used in the Sora app.
        </p>

        <div className="flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full text-sm font-bold text-white/70 hover:bg-white/5 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-white text-black rounded-full text-sm font-bold hover:bg-white/90 transition-all shadow-lg"
          >
            Save
          </button>
        </div>
      </motion.div>
    </div>
  );
}
