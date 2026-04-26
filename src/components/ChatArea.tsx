import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useChat } from '../contexts/ChatContext';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { 
  Send, 
  Sparkles, 
  ChevronDown, 
  User, 
  Bot, 
  Copy, 
  Check,
  AlertCircle,
  Mic,
  Plus as PlusIcon,
  AudioLines,
  Palette,
  Lightbulb,
  Pencil,
  Terminal,
  Paperclip,
  Image as ImageIcon,
  Telescope,
  ShoppingBag,
  MoreHorizontal,
  ChevronRight
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { AI_MODELS, Theme } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function ChatArea() {
  const { chats, activeChatId, addMessage, tokens, startNewChatWithMessage } = useChat();
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const [input, setInput] = useState('');
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const [isPlusMenuOpen, setIsPlusMenuOpen] = useState(false);
  const [isModelMenuOpen, setIsModelMenuOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState(AI_MODELS[0].id);
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const activeChat = chats.find(c => c.id === activeChatId);

  const SakuraPetals = () => {
    if (theme !== 'sakura') return null;
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="sakura-petal"
            style={{
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 5 + 7}s`,
              opacity: Math.random() * 0.5 + 0.3,
            }}
          />
        ))}
      </div>
    );
  };

  const CyberGrid = () => {
    if (theme !== 'cyber') return null;
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ff9f_1px,transparent_1px),linear-gradient(to_bottom,#00ff9f_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <motion.div 
          animate={{ y: [0, 40] }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="absolute inset-0 bg-[linear-gradient(to_bottom,#00ff9f_2px,transparent_2px)] bg-[size:100%_40px]"
        />
      </div>
    );
  };

  const CosmosStars = () => {
    if (theme !== 'cosmos') return null;
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: Math.random() * 3 + 2,
              delay: Math.random() * 5
            }}
            className="absolute bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              boxShadow: '0 0 5px #fff'
            }}
          />
        ))}
        <motion.div
          animate={{ 
            x: ['-10%', '110%'],
            y: ['-10%', '110%'],
            opacity: [0, 1, 0]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 10,
            ease: "easeInOut",
            delay: 5
          }}
          className="absolute w-1 h-1 bg-white rounded-full shadow-[0_0_10px_2px_#fff]"
        />
      </div>
    );
  };

  const ForestTheme = () => {
    if (theme !== 'forest') return null;
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=2560')] bg-cover bg-center opacity-10" />
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -20, x: Math.random() * 100 + '%', rotate: 0 }}
            animate={{ 
              y: '110vh',
              x: (Math.random() * 100 - 10) + '%',
              rotate: 360
            }}
            transition={{ 
              repeat: Infinity, 
              duration: Math.random() * 10 + 10,
              ease: "linear",
              delay: Math.random() * 10
            }}
            className="absolute text-green-600/30 text-2xl"
          >
            🍃
          </motion.div>
        ))}
      </div>
    );
  };

  const SunsetTheme = () => {
    if (theme !== 'sunset') return null;
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 via-red-500/5 to-transparent" />
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="absolute top-20 right-20 w-64 h-64 bg-orange-400/20 rounded-full blur-3xl"
        />
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ x: ['-20%', '120%'] }}
            transition={{ 
              repeat: Infinity, 
              duration: Math.random() * 30 + 40,
              ease: "linear",
              delay: Math.random() * -40
            }}
            className="absolute h-12 bg-white/10 blur-xl rounded-full"
            style={{
              top: `${20 + i * 10}%`,
              width: `${Math.random() * 200 + 100}px`
            }}
          />
        ))}
      </div>
    );
  };

  const UnderwaterTheme = () => {
    if (theme !== 'underwater') return null;
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-blue-900/10" />
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: '110vh', x: Math.random() * 100 + '%' }}
            animate={{ y: -20 }}
            transition={{ 
              repeat: Infinity, 
              duration: Math.random() * 5 + 5,
              ease: "linear",
              delay: Math.random() * 10
            }}
            className="absolute w-2 h-2 bg-white/20 rounded-full blur-[1px]"
            style={{ width: Math.random() * 8 + 2 + 'px', height: Math.random() * 8 + 2 + 'px' }}
          />
        ))}
        <motion.div
          animate={{ x: [-100, 1200], y: [100, 150, 100] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="absolute text-4xl opacity-20"
        >
          🐠
        </motion.div>
      </div>
    );
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat?.messages, isTyping]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key === 'k') {
        e.preventDefault();
        textareaRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const handleSend = async () => {
    if (!input.trim() || tokens.remaining <= 0) return;

    const userMessage = input.trim();
    setInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';

    let currentChatId = activeChatId;

    if (!currentChatId) {
      currentChatId = startNewChatWithMessage(userMessage, selectedModel);
    } else {
      addMessage(currentChatId, {
        role: 'user',
        content: userMessage,
      });
    }

    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      if (currentChatId) {
        addMessage(currentChatId, {
          role: 'assistant',
          content: `This is a simulated response from **${AI_MODELS.find(m => m.id === selectedModel)?.name}**. \n\nIn a real implementation, this would be connected to the Gemini API or another LLM provider. \n\n*   Token usage is tracked
*   Markdown is supported
*   Themes are applied`,
        });
      }
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-[var(--bg-primary)] overflow-hidden relative">
      <SakuraPetals />
      <CyberGrid />
      <CosmosStars />
      <ForestTheme />
      <SunsetTheme />
      <UnderwaterTheme />
      {/* Header */}
      {activeChatId && (
        <header className="h-16 border-b border-[var(--border-color)] flex items-center justify-between px-6 bg-[var(--bg-primary)]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[var(--accent-color)] rounded-lg flex items-center justify-center text-white">
              <Bot size={20} />
            </div>
            <div className="relative">
              <button 
                onClick={() => setIsModelMenuOpen(!isModelMenuOpen)}
                className="flex flex-col text-left group cursor-pointer"
              >
                <div className="flex items-center gap-1">
                  <h3 className="text-sm font-bold text-[var(--text-primary)] truncate max-w-[200px]">
                    {activeChat?.title}
                  </h3>
                  <ChevronDown size={14} className={cn("text-[var(--text-secondary)] transition-transform", isModelMenuOpen && "rotate-180")} />
                </div>
                <p className="text-[10px] text-[var(--accent-color)] uppercase tracking-widest font-bold">
                  {AI_MODELS.find(m => m.id === selectedModel)?.name}
                </p>
              </button>

              <AnimatePresence>
                {isModelMenuOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setIsModelMenuOpen(false)} 
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full left-0 mt-2 w-56 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl shadow-2xl z-50 overflow-hidden p-2"
                    >
                      <p className="px-3 py-2 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">Select Model</p>
                      {AI_MODELS.map((model) => (
                        <button
                          key={model.id}
                          onClick={() => {
                            setSelectedModel(model.id);
                            setIsModelMenuOpen(false);
                          }}
                          className={cn(
                            "w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all text-left",
                            selectedModel === model.id 
                              ? "bg-[var(--accent-color)]/10 text-[var(--accent-color)]" 
                              : "text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                          )}
                        >
                          <span className="text-sm font-medium">{model.name}</span>
                          {selectedModel === model.id && <Check size={16} />}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          
        </header>
      )}

      {/* Main Content Area */}
      <div className="flex-1 max-w-7xl mx-auto overflow-y-auto p-4 md:p-8 space-y-8 custom-scrollbar flex flex-col">
        {!activeChatId ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-2xl px-4"
            >
              <div className={cn(
                "w-20 h-20 bg-[var(--bg-secondary)] rounded-3xl flex items-center justify-center text-[var(--accent-color)] mb-6 mx-auto shadow-xl border border-[var(--border-color)]",
                theme === 'sakura' && "animate-bounce"
              )}>
                <Sparkles size={40} />
              </div>
              <h2 className="text-4xl font-bold text-[var(--text-primary)] mb-4 tracking-tight">
                Welcome, {user?.name}!
              </h2>
              <p className="text-xl text-[var(--text-secondary)] mb-12 max-w-lg mx-auto leading-relaxed">
                How can I help you today? Type a message in the box below to start a new conversation.
              </p>
              
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                <QuickAction icon={Lightbulb} label="Explain" onClick={() => setInput("Explain quantum physics")} />
                <QuickAction icon={Pencil} label="Write" onClick={() => setInput("Write a blog post")} />
                <QuickAction icon={Palette} label="Design" onClick={() => setInput("Design a logo idea")} />
                <QuickAction icon={Terminal} label="Code" onClick={() => setInput("Debug some code")} />
              </div>

              <div 
                onClick={() => textareaRef.current?.focus()}
                className="w-full max-w-xl mx-auto bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-3 flex items-center gap-3 cursor-text hover:border-[var(--accent-color)] transition-all shadow-md group"
              >
                <div className="w-8 h-8 rounded-lg bg-[var(--accent-color)]/10 flex items-center justify-center text-[var(--accent-color)] group-hover:scale-110 transition-transform">
                  <Sparkles size={16} />
                </div>
                <span className="text-[var(--text-secondary)] text-sm font-medium">What's on your mind?</span>
                <div className="ml-auto flex items-center gap-2">
                  <div className="px-1.5 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-color)] text-[9px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">
                    Alt + K
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          <>
            {activeChat?.messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-4 max-w-4xl w-full group",
                  msg.role === 'user' ? "flex-row-reverse ml-auto" : "flex-row mr-auto"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-lg shrink-0 flex items-center justify-center shadow-sm",
                  msg.role === 'user' ? "bg-[var(--accent-color)] text-white" : "bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-color)]"
                )}>
                  {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
                </div>
                
                <div className={cn(
                  "relative max-w-[85%] p-4 rounded-2xl shadow-sm",
                  msg.role === 'user' 
                    ? "bg-[var(--accent-color)] text-white rounded-tr-none" 
                    : "bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-color)] rounded-tl-none"
                )}>
                  <div className="markdown-body prose prose-sm max-w-none dark:prose-invert">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                  
                  <button
                    onClick={() => copyToClipboard(msg.content, msg.id)}
                    className={cn(
                      "absolute top-2 right-2 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-black/5",
                      msg.role === 'user' ? "text-white/70 hover:text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {copiedId === msg.id ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <div className="flex gap-4 max-w-4xl mx-auto">
                <div className="w-8 h-8 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-primary)]">
                  <Bot size={18} />
                </div>
                <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-4 rounded-2xl rounded-tl-none flex gap-1">
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1.5 h-1.5 bg-[var(--text-secondary)] rounded-full" />
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-[var(--text-secondary)] rounded-full" />
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-[var(--text-secondary)] rounded-full" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 md:p-8 pt-0 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)] to-transparent z-20">
        <div className="max-w-4xl mx-auto relative">
          {tokens.remaining <= 0 && (
            <div className="absolute -top-12 left-0 right-0 flex items-center justify-center gap-2 text-red-500 text-sm font-medium bg-red-500/10 py-2 rounded-lg border border-red-500/20">
              <AlertCircle size={16} />
              Tokens exhausted. Please upgrade your plan or wait for reset.
            </div>
          )}
          
          <div className="relative bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-full shadow-xl focus-within:ring-2 focus-within:ring-[var(--accent-color)]/30 transition-all flex items-center px-4 py-2">
            <div className="relative">
              <button 
                onClick={() => setIsPlusMenuOpen(!isPlusMenuOpen)}
                className={cn(
                  "p-2 rounded-full transition-all",
                  isPlusMenuOpen ? "bg-[var(--bg-primary)] text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                <PlusIcon size={20} />
              </button>

              <AnimatePresence>
                {isPlusMenuOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setIsPlusMenuOpen(false)} 
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      className="absolute bottom-full left-0 mb-4 w-64 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl z-50 overflow-hidden p-1.5"
                    >
                      <PlusMenuItem 
                        icon={Paperclip} 
                        label="Add photos & files" 
                        onClick={() => setIsPlusMenuOpen(false)} 
                      />
                      <div className="h-[1px] bg-[var(--border-color)] my-1.5 mx-2 opacity-50" />
                      <PlusMenuItem 
                        icon={ImageIcon} 
                        label="Create image" 
                        onClick={() => setIsPlusMenuOpen(false)} 
                      />
                      <PlusMenuItem 
                        icon={Lightbulb} 
                        label="Thinking" 
                        onClick={() => setIsPlusMenuOpen(false)} 
                      />
                      <PlusMenuItem 
                        icon={Telescope} 
                        label="Deep research" 
                        onClick={() => setIsPlusMenuOpen(false)} 
                      />
                      <PlusMenuItem 
                        icon={ShoppingBag} 
                        label="Shopping research" 
                        onClick={() => setIsPlusMenuOpen(false)} 
                      />
                      <PlusMenuItem 
                        icon={MoreHorizontal} 
                        label="More" 
                        showArrow
                        onClick={() => setIsPlusMenuOpen(false)} 
                      />
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
            
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                e.target.style.height = 'auto';
                e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
              }}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything"
              disabled={tokens.remaining <= 0}
              className="flex-1 bg-transparent text-[var(--text-primary)] outline-none resize-none py-2 px-2 text-lg placeholder:text-[var(--text-secondary)]/50 custom-scrollbar"
            />
            
            <div className="flex items-center gap-1 ml-2">
              <button className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                <Mic size={20} />
              </button>
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isTyping || tokens.remaining <= 0}
                className={cn(
                  "p-2 rounded-full transition-all flex items-center justify-center",
                  input.trim() && !isTyping && tokens.remaining > 0
                    ? "bg-[var(--text-primary)] text-[var(--bg-primary)]"
                    : "bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-color)]"
                )}
              >
                <AudioLines size={20} />
              </button>
            </div>
          </div>
          <p className="mt-3 text-[10px] text-center text-[var(--text-secondary)] opacity-60">
            Nexus AI can make mistakes. Check important info.
          </p>
        </div>
      </div>
    </div>
  );
}

function QuickAction({ icon: Icon, label, onClick }: { icon: any, label: string, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] hover:bg-[var(--bg-primary)] hover:border-[var(--accent-color)] transition-all group"
    >
      <Icon size={12} className="text-[var(--accent-color)]" />
      <span className="text-[10px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-color)] uppercase tracking-widest">{label}</span>
    </button>
  );
}

function PlusMenuItem({ icon: Icon, label, onClick, showArrow }: { icon: any, label: string, onClick: () => void, showArrow?: boolean }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[var(--bg-primary)] transition-all group text-left"
    >
      <div className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
        <Icon size={20} />
      </div>
      <span className="flex-1 text-sm font-medium text-[var(--text-primary)]">
        {label}
      </span>
      {showArrow && (
        <ChevronRight size={16} className="text-[var(--text-secondary)] opacity-50" />
      )}
    </button>
  );
}
