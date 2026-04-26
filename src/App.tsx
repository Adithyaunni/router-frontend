import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ChatProvider } from './contexts/ChatContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import SettingsModal from './components/SettingsModal';
import ProfileModal from './components/ProfileModal';
import ApiKeysPage from './components/ApiKeysPage';
import { AnimatePresence, motion } from 'motion/react';

function AppContent() {
  const { isAuthenticated } = useAuth();
  const { theme } = useTheme();
  const [showLogin, setShowLogin] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showApiKeys, setShowApiKeys] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark', 'rose', 'ocean', 'sakura', 'cyber', 'cosmos', 'forest', 'sunset', 'underwater');
    if (isAuthenticated) {
      root.classList.add(theme);
    } else {
      root.classList.add('dark');
    }
  }, [isAuthenticated, theme]);

  if (!isAuthenticated) {
    return (
      <AnimatePresence mode="wait">
        {showLogin ? (
          <motion.div
            key="login"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full h-full"
          >
            <LoginPage onBack={() => setShowLogin(false)} />
          </motion.div>
        ) : (
          <motion.div
            key="landing"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="w-full h-full"
          >
            <LandingPage onLoginClick={() => setShowLogin(true)} />
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {showApiKeys ? (
        <motion.div
          key="api-keys"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="w-full h-full bg-[#0b0b0b]"
        >
          <ApiKeysPage onBack={() => setShowApiKeys(false)} />
        </motion.div>
      ) : (
        <motion.div
          key="main-app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex h-screen w-full overflow-hidden bg-[var(--bg-primary)]"
        >
          <Sidebar 
            onOpenSettings={() => setIsSettingsOpen(true)} 
            onOpenProfile={() => setIsProfileOpen(true)}
            onOpenApiKeys={() => setShowApiKeys(true)}
          />
          <main className="flex-1 relative">
            <ChatArea />
          </main>
          <AnimatePresence>
            {isSettingsOpen && (
              <SettingsModal 
                isOpen={isSettingsOpen} 
                onClose={() => setIsSettingsOpen(false)} 
              />
            )}
            {isProfileOpen && (
              <ProfileModal
                isOpen={isProfileOpen}
                onClose={() => setIsProfileOpen(false)}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ChatProvider>
          <AppContent />
        </ChatProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
