import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Zap, Shield, MessageSquare, ArrowRight, Brain, Globe, PenTool, Search, Code, Rocket } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface LandingPageProps {
  onLoginClick: () => void;
}

const ROTATING_TEXTS = ['Nexus AI', 'Gemini', 'GPT-4', 'Claude', 'Llama'];

const AI_HUB_MODELS = [
  {
    id: 'chatgpt',
    name: 'ChatGPT 5',
    tag: 'All Rounder Explainer',
    description: 'Great for questions, brainstorming, and clear step-by-step explanations',
    icon: <MessageSquare size={24} />,
    side: 'left' as const
  },
  {
    id: 'perplexity',
    name: 'Perplexity Sonar Pro',
    tag: 'Live Web Researcher',
    description: 'Delivers fresh answers and news from credible, real-time sources.',
    icon: <Globe size={24} />,
    side: 'right' as const
  },
  {
    id: 'claude',
    name: 'Claude Sonnet 4',
    tag: 'Co-Writing Master',
    description: 'Refines polished emails, essays, and scripts while keeping your style.',
    icon: <PenTool size={24} />,
    side: 'left' as const
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    tag: 'Reasoning Specialist',
    description: 'Excels at logic, math, and coding with clear, detailed solutions.',
    icon: <Search size={24} />,
    side: 'right' as const
  },
  {
    id: 'gemini',
    name: 'Gemini 2.5 Pro',
    tag: 'Long Context Master',
    description: 'Handles long documents and images, tracking full context and details.',
    icon: <Sparkles size={24} />,
    side: 'left' as const
  },
  {
    id: 'grok',
    name: 'Grok 4',
    tag: 'Creative Powerhouse',
    description: 'Bold, unconventional ideas and punchy copy for trend-focused content.',
    icon: <Rocket size={24} />,
    side: 'right' as const
  }
];

export default function LandingPage({ onLoginClick }: LandingPageProps) {
  const [index, setIndex] = useState(0);
  const { theme } = useTheme();

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ROTATING_TEXTS.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-white relative overflow-x-hidden overflow-y-auto custom-scrollbar">
      {/* Enhanced Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Top Half Grid - More Visible & Distorted */}
        <div 
          className="absolute inset-x-0 top-0 h-[70vh] opacity-40"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff15 1px, transparent 1px), linear-gradient(to bottom, #ffffff15 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
            maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)'
          }}
        />

        {/* Distortion / Aurora Blobs */}
        <motion.div
          animate={{ 
            x: [0, 100, -50, 0],
            y: [0, -50, 50, 0],
            scale: [1, 1.3, 0.8, 1]
          }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-[#10a37f]/25 rounded-full blur-[140px]"
        />
        <motion.div
          animate={{ 
            x: [0, -80, 60, 0],
            y: [0, 100, -40, 0],
            scale: [1, 0.7, 1.2, 1]
          }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="absolute top-[10%] -right-[10%] w-[60%] h-[60%] bg-blue-600/15 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ 
            opacity: [0.1, 0.4, 0.1],
            scale: [0.8, 1.3, 0.8]
          }}
          transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[50%] bg-gradient-to-t from-[#10a37f]/15 to-transparent blur-[100px]"
        />

        {/* Stars */}
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ repeat: Infinity, duration: Math.random() * 3 + 2, delay: Math.random() * 5 }}
            className="absolute bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-20 flex items-center justify-between px-8 md:px-16 z-50 bg-black/20 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#10a37f] rounded-xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(16,163,127,0.4)]">
            <Sparkles size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">Nexus AI</span>
        </div>

        <button 
          onClick={onLoginClick}
          className="flex items-center gap-2 px-6 py-2.5 bg-[#10a37f]/10 hover:bg-[#10a37f]/20 border border-[#10a37f]/30 rounded-full text-sm font-bold transition-all group cursor-pointer text-[#10a37f]"
        >
          Log In <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center pt-32 pb-20 px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight flex flex-wrap justify-center gap-x-4">
            Experience 
            <div className="relative inline-block w-[220px] md:w-[350px] text-left h-[1.2em]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_TEXTS[index]}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-[#10a37f] absolute inset-0 whitespace-nowrap"
                >
                  {ROTATING_TEXTS[index]}
                </motion.span>
              </AnimatePresence>
            </div>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
            The next generation of conversational intelligence. Experience multiple models, 
            token-based precision, and a beautifully crafted interface.
          </p>

          <div className="relative group inline-block">
            {/* Distorted Animated Background for Button */}
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                rotate: [0, 1, -1, 0],
                borderRadius: ["30% 70% 70% 30% / 30% 30% 70% 70%", "70% 30% 30% 70% / 70% 70% 30% 30%", "30% 70% 70% 30% / 30% 30% 70% 70%"]
              }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -inset-1 bg-gradient-to-r from-[#10a37f] via-blue-500 to-[#10a37f] opacity-40 blur-lg group-hover:opacity-70 transition-opacity"
            />
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onLoginClick}
              className="relative px-10 py-4 bg-[#10a37f] text-white rounded-full font-bold text-lg shadow-[0_0_30px_rgba(16,163,127,0.3)] hover:bg-[#10a37f]/90 transition-all cursor-pointer z-10"
            >
              Get Started Now
            </motion.button>
          </div>
        </motion.div>

        {/* AI Model Hub Section */}
        <div className="w-full max-w-6xl relative py-20">
          {/* Central Logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="relative">
              {/* Glow Effects */}
              <div className="absolute inset-0 bg-[#10a37f] rounded-full blur-[80px] opacity-40 animate-pulse" />
              <div className="absolute inset-0 bg-blue-500 rounded-full blur-[60px] opacity-20" />
              
              <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-black border-4 border-[#10a37f]/30 flex items-center justify-center relative z-10 shadow-[0_0_50px_rgba(16,163,127,0.2)]">
                <div className="w-24 h-24 md:w-36 md:h-36 rounded-full border border-white/10 flex items-center justify-center">
                  <Sparkles size={48} className="text-[#10a37f] animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Connection Lines (SVG) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 hidden md:block" viewBox="0 0 1000 600">
            {/* Left side lines */}
            <path d="M 350 150 L 500 300" stroke="url(#gradient-left)" strokeWidth="1" fill="none" opacity="0.3" />
            <path d="M 350 300 L 500 300" stroke="url(#gradient-left)" strokeWidth="1" fill="none" opacity="0.3" />
            <path d="M 350 450 L 500 300" stroke="url(#gradient-left)" strokeWidth="1" fill="none" opacity="0.3" />
            
            {/* Right side lines */}
            <path d="M 650 150 L 500 300" stroke="url(#gradient-right)" strokeWidth="1" fill="none" opacity="0.3" />
            <path d="M 650 300 L 500 300" stroke="url(#gradient-right)" strokeWidth="1" fill="none" opacity="0.3" />
            <path d="M 650 450 L 500 300" stroke="url(#gradient-right)" strokeWidth="1" fill="none" opacity="0.3" />

            <defs>
              <linearGradient id="gradient-left" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10a37f" stopOpacity="0" />
                <stop offset="100%" stopColor="#10a37f" />
              </linearGradient>
              <linearGradient id="gradient-right" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#10a37f" stopOpacity="0" />
                <stop offset="100%" stopColor="#10a37f" />
              </linearGradient>
            </defs>
          </svg>

          {/* Model Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-64 gap-y-12 relative z-10">
            {AI_HUB_MODELS.map((model, i) => (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, x: model.side === 'left' ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "p-6 rounded-3xl bg-black/40 border border-white/10 backdrop-blur-md hover:border-[#10a37f]/50 transition-all group cursor-pointer",
                  model.side === 'right' && "md:text-right"
                )}
              >
                <div className={cn(
                  "flex items-start gap-4",
                  model.side === 'right' && "md:flex-row-reverse"
                )}>
                  <div className="w-12 h-12 rounded-2xl bg-[#10a37f]/10 flex items-center justify-center text-[#10a37f] group-hover:scale-110 transition-transform">
                    {model.icon}
                  </div>
                  <div className="flex-1">
                    <div className={cn(
                      "flex items-center gap-2 mb-1",
                      model.side === 'right' && "md:justify-end"
                    )}>
                      <h3 className="text-lg font-bold">{model.name}</h3>
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold uppercase tracking-wider text-white/40 mb-3">
                      {model.tag}
                    </span>
                    <p className="text-sm text-white/50 leading-relaxed">
                      {model.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      
      <footer className="py-12 border-t border-white/5 text-center text-white/30 text-sm relative z-10">
        © 2026 Nexus AI Systems. All rights reserved.
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-all">
      <div className="mb-4">{icon}</div>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-white/50 text-sm">{description}</p>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
