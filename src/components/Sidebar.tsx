import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useChat } from '../contexts/ChatContext';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { 
  Plus, 
  Search, 
  MessageSquare, 
  Trash2, 
  Settings, 
  LogOut, 
  User as UserIcon,
  ChevronUp,
  Palette,
  Coins,
  Check,
  Key
} from 'lucide-react';
import { format, isToday, isYesterday } from 'date-fns';
import { Theme } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  onOpenSettings: () => void;
  onOpenProfile: () => void;
  onOpenApiKeys: () => void;
}

export default function Sidebar({ onOpenSettings, onOpenProfile, onOpenApiKeys }: SidebarProps) {
  const { 
    chats, 
    activeChatId, 
    setActiveChatId, 
    createNewChat, 
    deleteChat, 
    tokens,
    searchQuery,
    setSearchQuery
  } = useChat();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);

  const filteredChats = chats.filter(chat => 
    chat.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedChats = filteredChats.reduce((acc, chat) => {
    const date = new Date(chat.createdAt);
    let group = format(date, 'MMMM yyyy');
    if (isToday(date)) group = 'Today';
    else if (isYesterday(date)) group = 'Yesterday';
    
    if (!acc[group]) acc[group] = [];
    acc[group].push(chat);
    return acc;
  }, {} as Record<string, typeof chats>);

  const tokenPercentage = (tokens.remaining / tokens.total) * 100;

  return (
    <div className="sidebar-container w-72 h-screen flex flex-col bg-[var(--sidebar-bg)] border-r border-[var(--border-color)] transition-colors duration-300">
      {/* New Chat & Theme Toggle */}
      <div className="p-4 flex gap-2">
        <button
          onClick={createNewChat}
          className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl border border-[var(--border-color)] hover:bg-[var(--bg-secondary)] transition-all text-sm font-medium text-[var(--text-primary)]"
        >
          <Plus size={18} /> New Chat
        </button>
        
        <div className="relative">
          <button
            onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
            className={cn(
              "p-3 rounded-xl border transition-all flex items-center justify-center",
              isThemeMenuOpen 
                ? "bg-[var(--bg-secondary)] border-[var(--accent-color)] text-[var(--accent-color)]" 
                : "border-[var(--border-color)] hover:bg-[var(--bg-secondary)] text-[var(--text-primary)]"
            )}
            title="Change Theme"
          >
            <Palette size={18} />
          </button>

          <AnimatePresence>
            {isThemeMenuOpen && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setIsThemeMenuOpen(false)} 
                />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full right-0 mt-2 w-64 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl shadow-2xl z-50 overflow-hidden p-3 grid grid-cols-2 gap-2"
                >
                  {(['light', 'dark', 'rose', 'ocean', 'sakura', 'cyber', 'cosmos', 'forest', 'sunset', 'underwater'] as Theme[]).map((t) => {
                    const colors: Record<string, string> = {
                      light: 'bg-white',
                      dark: 'bg-zinc-900',
                      rose: 'bg-rose-200',
                      ocean: 'bg-sky-200',
                      sakura: 'bg-pink-300',
                      cyber: 'bg-indigo-900',
                      cosmos: 'bg-slate-900',
                      forest: 'bg-emerald-800',
                      sunset: 'bg-orange-600',
                      underwater: 'bg-cyan-800'
                    };
                    return (
                      <button
                        key={t}
                        onClick={() => {
                          setTheme(t);
                          setIsThemeMenuOpen(false);
                        }}
                        className={cn(
                          "flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-all",
                          theme === t 
                            ? "border-[var(--accent-color)] bg-[var(--bg-secondary)]" 
                            : "border-[var(--border-color)] hover:bg-[var(--bg-secondary)]"
                        )}
                      >
                        <div className={cn("w-6 h-6 rounded-full border border-black/5 shadow-inner", colors[t])} />
                        <span className="text-[10px] font-bold uppercase tracking-tight text-[var(--text-primary)]">{t}</span>
                      </button>
                    );
                  })}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={16} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className="w-full pl-10 pr-4 py-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg text-sm outline-none focus:ring-1 focus:ring-[var(--accent-color)] transition-all"
          />
        </div>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto px-2 space-y-6 custom-scrollbar">
        {Object.entries(groupedChats).map(([group, groupChats]) => (
          <div key={group}>
            <h3 className="px-3 mb-2 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
              {group}
            </h3>
            <div className="space-y-1">
              {groupChats.map(chat => (
                <div
                  key={chat.id}
                  onClick={() => setActiveChatId(chat.id)}
                  className={cn(
                    "group relative flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all text-sm",
                    activeChatId === chat.id 
                      ? "bg-[var(--bg-secondary)] text-[var(--accent-color)] font-medium" 
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <MessageSquare size={16} className="shrink-0" />
                  <span className="truncate flex-1">{chat.title}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteChat(chat.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-500 transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Token Display */}
      <div className="p-4 border-t border-[var(--border-color)]">
        <div className="flex items-center justify-between mb-2 text-xs font-medium text-[var(--text-secondary)]">
          <div className="flex items-center gap-1">
            <Coins size={14} />
            <span>Tokens</span>
          </div>
          <span>{tokens.remaining.toLocaleString()} left</span>
        </div>
        <div className="h-1.5 w-full bg-[var(--bg-primary)] rounded-full overflow-hidden border border-[var(--border-color)]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${tokenPercentage}%` }}
            className={cn(
              "h-full transition-all duration-500",
              tokenPercentage < 20 ? "bg-red-500" : "bg-[var(--accent-color)]"
            )}
          />
        </div>
        <button
          onClick={onOpenApiKeys}
          className="mt-4 w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-bold text-[var(--accent-color)] hover:bg-[var(--bg-primary)] transition-all uppercase tracking-widest cursor-pointer"
        >
          <Key size={14} /> Get API Keys
        </button>
        {tokenPercentage < 20 && (
          <p className="mt-2 text-[10px] text-red-500 font-medium animate-pulse">
            Warning: Tokens are running low!
          </p>
        )}
      </div>

      {/* User Profile */}
      <div className="relative p-4 border-t border-[var(--border-color)]">
        <button
          onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
          className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-[var(--bg-secondary)] transition-all"
        >
          <img src={user?.avatar} alt="Avatar" className="w-8 h-8 rounded-full bg-[var(--bg-primary)]" />
          <div className="flex-1 text-left">
            <p className="text-sm font-semibold text-[var(--text-primary)] truncate">{user?.name}</p>
            <p className="text-xs text-[var(--text-secondary)] truncate">{user?.email}</p>
          </div>
          <ChevronUp size={16} className={cn("text-[var(--text-secondary)] transition-transform", isUserMenuOpen && "rotate-180")} />
        </button>

        <AnimatePresence>
          {isUserMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute bottom-full left-4 right-4 mb-2 p-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl shadow-2xl z-50"
            >
              <button 
                onClick={() => {
                  onOpenProfile();
                  setIsUserMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[var(--bg-secondary)] text-sm text-[var(--text-primary)] transition-all"
              >
                <UserIcon size={16} /> Profile
              </button>
              <button 
                onClick={() => {
                  onOpenSettings();
                  setIsUserMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[var(--bg-secondary)] text-sm text-[var(--text-primary)] transition-all"
              >
                <Settings size={16} /> Settings
              </button>
              <div className="h-px bg-[var(--border-color)] my-1" />
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-50 text-red-500 text-sm transition-all"
              >
                <LogOut size={16} /> Logout
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ThemeButton({ active, onClick, label, color }: { active: boolean, onClick: () => void, label: string, color: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-2 p-3 rounded-xl border transition-all",
        active ? "border-[var(--accent-color)] bg-[var(--bg-secondary)]" : "border-[var(--border-color)] hover:bg-[var(--bg-secondary)]"
      )}
    >
      <div className={cn("w-10 h-10 rounded-full border border-black/5", color)} />
      <span className="text-xs font-medium text-[var(--text-primary)]">{label}</span>
    </button>
  );
}
