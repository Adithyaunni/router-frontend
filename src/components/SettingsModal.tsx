import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings, 
  Bell, 
  Palette, 
  LayoutGrid, 
  Database, 
  Shield, 
  Users, 
  User, 
  X,
  ChevronRight,
  ShieldCheck,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SettingsTab = 'General' | 'Notifications' | 'Personalization' | 'Apps' | 'Data controls' | 'Security' | 'Parental controls' | 'Account';

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('General');
  const { theme, setTheme } = useTheme();
  const { user } = useAuth();

  if (!isOpen) return null;

  const tabs: { id: SettingsTab; icon: React.ReactNode }[] = [
    { id: 'General', icon: <Settings size={18} /> },
    { id: 'Notifications', icon: <Bell size={18} /> },
    { id: 'Personalization', icon: <Palette size={18} /> },
    { id: 'Apps', icon: <LayoutGrid size={18} /> },
    { id: 'Data controls', icon: <Database size={18} /> },
    { id: 'Security', icon: <Shield size={18} /> },
    { id: 'Parental controls', icon: <Users size={18} /> },
    { id: 'Account', icon: <User size={18} /> },
  ];

  return (
    <div className="fixed inset-0 flex items-center justify-center z-[100] p-4 md:p-6 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-4xl h-[600px] bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-3xl shadow-2xl overflow-hidden flex"
      >
        {/* Sidebar */}
        <div className="w-64 bg-[var(--bg-secondary)] border-r border-[var(--border-color)] p-4 flex flex-col gap-1">
          <button 
            onClick={onClose}
            className="p-2 hover:bg-[var(--bg-primary)] rounded-lg transition-all mb-4 self-start text-[var(--text-secondary)]"
          >
            <X size={20} />
          </button>
          
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                activeTab === tab.id 
                  ? "bg-[var(--bg-primary)] text-[var(--accent-color)] shadow-sm" 
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-primary)] hover:text-[var(--text-primary)]"
              )}
            >
              {tab.icon}
              {tab.id}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-[var(--border-color)] flex items-center justify-between">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">{activeTab}</h2>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
            {activeTab === 'General' && (
              <div className="space-y-6">
                {/* MFA Banner */}
                <div className="relative p-5 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl flex gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-color)]/10 flex items-center justify-center text-[var(--accent-color)] shrink-0">
                    <ShieldCheck size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-[var(--text-primary)] mb-1">Secure your account</h3>
                    <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
                      Add multi-factor authentication (MFA), like a passkey or text message, to help protect your account when logging in.
                    </p>
                    <button className="px-4 py-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl text-sm font-bold hover:bg-[var(--bg-secondary)] transition-all">
                      Set up MFA
                    </button>
                  </div>
                  <button className="absolute top-4 right-4 text-[var(--text-secondary)] opacity-0 group-hover:opacity-100 transition-opacity">
                    <X size={16} />
                  </button>
                </div>

                {/* App Updates */}
                <div className="flex items-center justify-between py-4 border-b border-[var(--border-color)]">
                  <div>
                    <h4 className="font-bold text-[var(--text-primary)]">App updates</h4>
                    <p className="text-xs text-[var(--text-secondary)] mt-1">Current version: 1.2026.43</p>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-sm font-bold hover:bg-[var(--bg-primary)] transition-all">
                    <RefreshCw size={14} /> Check for updates
                  </button>
                </div>

                {/* Launch at Login */}
                <div className="flex items-center justify-between py-4 border-b border-[var(--border-color)]">
                  <h4 className="font-bold text-[var(--text-primary)]">Launch at Login</h4>
                  <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                    <span className="text-sm font-medium">Off</span>
                    <ExternalLink size={14} />
                  </div>
                </div>

                {/* Hotkey */}
                <div className="flex items-center justify-between py-4 border-b border-[var(--border-color)]">
                  <h4 className="font-bold text-[var(--text-primary)]">Companion window hotkey</h4>
                  <div className="px-3 py-1.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg text-xs font-mono font-bold text-[var(--text-secondary)]">
                    Alt + SPACE
                  </div>
                </div>

                {/* Appearance Dropdown */}
                <div className="flex items-center justify-between py-4">
                  <h4 className="font-bold text-[var(--text-primary)]">Appearance</h4>
                  <div className="relative group">
                    <select 
                      value={theme}
                      onChange={(e) => setTheme(e.target.value as any)}
                      className="appearance-none bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] text-sm font-bold py-2 pl-4 pr-10 rounded-xl outline-none cursor-pointer hover:bg-[var(--bg-primary)] transition-all"
                    >
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                      <option value="rose">Rose</option>
                      <option value="ocean">Ocean</option>
                      <option value="sakura">Sakura</option>
                      <option value="cyber">Cyber (Animated)</option>
                      <option value="cosmos">Cosmos (Animated)</option>
                      <option value="forest">Forest (Animated)</option>
                      <option value="sunset">Sunset (Animated)</option>
                      <option value="underwater">Underwater (Animated)</option>
                    </select>
                    <ChevronRight size={16} className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-[var(--text-secondary)] pointer-events-none" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Personalization' && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <ThemeButton active={theme === 'light'} onClick={() => setTheme('light')} label="Light" color="bg-white" />
                <ThemeButton active={theme === 'dark'} onClick={() => setTheme('dark')} label="Dark" color="bg-zinc-900" />
                <ThemeButton active={theme === 'rose'} onClick={() => setTheme('rose')} label="Rose" color="bg-rose-200" />
                <ThemeButton active={theme === 'ocean'} onClick={() => setTheme('ocean')} label="Ocean" color="bg-sky-200" />
                <ThemeButton active={theme === 'sakura'} onClick={() => setTheme('sakura')} label="Sakura" color="bg-pink-300" />
                <ThemeButton active={theme === 'cyber'} onClick={() => setTheme('cyber')} label="Cyber" color="bg-indigo-900" />
                <ThemeButton active={theme === 'cosmos'} onClick={() => setTheme('cosmos')} label="Cosmos" color="bg-slate-900" />
                <ThemeButton active={theme === 'forest'} onClick={() => setTheme('forest')} label="Forest" color="bg-emerald-800" />
                <ThemeButton active={theme === 'sunset'} onClick={() => setTheme('sunset')} label="Sunset" color="bg-orange-600" />
                <ThemeButton active={theme === 'underwater'} onClick={() => setTheme('underwater')} label="Underwater" color="bg-cyan-800" />
              </div>
            )}

            {activeTab === 'Account' && (
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-[var(--bg-secondary)] rounded-2xl border border-[var(--border-color)]">
                  <img src={user?.avatar} alt="Avatar" className="w-16 h-16 rounded-2xl bg-[var(--bg-primary)]" />
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">{user?.name}</h3>
                    <p className="text-sm text-[var(--text-secondary)]">{user?.email}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-[var(--text-secondary)] uppercase tracking-wider">Plan Details</h4>
                  <div className="p-4 bg-[var(--bg-secondary)] rounded-2xl border border-[var(--border-color)] flex items-center justify-between">
                    <div>
                      <p className="font-bold text-[var(--text-primary)]">Free Tier</p>
                      <p className="text-xs text-[var(--text-secondary)]">5,000 tokens included</p>
                    </div>
                    <button className="text-[var(--accent-color)] font-bold text-sm hover:underline">Upgrade</button>
                  </div>
                </div>
              </div>
            )}

            {['Notifications', 'Apps', 'Data controls', 'Security', 'Parental controls'].includes(activeTab) && (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                <div className="w-16 h-16 bg-[var(--bg-secondary)] rounded-3xl flex items-center justify-center mb-4">
                  {tabs.find(t => t.id === activeTab)?.icon}
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{activeTab} Settings</h3>
                <p className="text-sm text-[var(--text-secondary)] max-w-xs">
                  These settings are currently under development and will be available in a future update.
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ThemeButton({ active, onClick, label, color }: { active: boolean, onClick: () => void, label: string, color: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all",
        active ? "border-[var(--accent-color)] bg-[var(--bg-secondary)]" : "border-[var(--border-color)] hover:bg-[var(--bg-secondary)]"
      )}
    >
      <div className={cn("w-12 h-12 rounded-full border border-black/5 shadow-inner", color)} />
      <span className="text-sm font-medium text-[var(--text-primary)]">{label}</span>
    </button>
  );
}
