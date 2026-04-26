import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { Mail, User, Lock, ArrowRight, ArrowLeft } from 'lucide-react';

interface LoginPageProps {
  onBack?: () => void;
}

export default function LoginPage({ onBack }: LoginPageProps) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      login(email, name);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#050505] text-white relative overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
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
            x: [0, 80, -40, 0],
            y: [0, -40, 40, 0],
            scale: [1, 1.2, 0.9, 1]
          }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          className="absolute -top-[10%] -left-[5%] w-[60%] h-[60%] bg-[#10a37f]/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ 
            x: [0, -60, 40, 0],
            y: [0, 80, -30, 0],
            scale: [1, 0.8, 1.1, 1]
          }}
          transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
          className="absolute top-[20%] -right-[5%] w-[50%] h-[50%] bg-blue-600/15 rounded-full blur-[100px]"
        />

        {/* Stars */}
        {[...Array(30)].map((_, i) => (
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

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-8 rounded-[2.5rem] bg-zinc-900/50 border border-white/10 backdrop-blur-xl shadow-2xl relative z-10"
      >
        {onBack && (
          <button 
            onClick={onBack}
            className="absolute top-6 left-6 p-2 rounded-full hover:bg-white/5 text-white/50 hover:text-white transition-all group cursor-pointer"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
          </button>
        )}

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-white/50">Sign in to continue to Nexus AI</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-white/60 mb-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/40 border border-white/10 focus:ring-2 focus:ring-[#10a37f] outline-none transition-all text-white placeholder:text-white/20"
                placeholder="John Doe"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-white/60 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/40 border border-white/10 focus:ring-2 focus:ring-[#10a37f] outline-none transition-all text-white placeholder:text-white/20"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-white/60 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input
                type="password"
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/40 border border-white/10 focus:ring-2 focus:ring-[#10a37f] outline-none transition-all opacity-50 cursor-not-allowed text-white"
                placeholder="••••••••"
                disabled
              />
            </div>
            <p className="text-[10px] text-white/30 mt-2 italic">Password is mocked for this demo</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-[#10a37f] text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-[#10a37f]/90 transition-all disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Continue to Chat <ArrowRight size={20} />
              </>
            )}
          </motion.button>
        </form>

        <div className="mt-8 text-center space-y-4">
          <p className="text-sm text-white/40">
            Don't have an account? <span className="text-[#10a37f] font-medium cursor-pointer hover:underline">Sign up</span>
          </p>
          {onBack && (
            <button 
              onClick={onBack}
              className="text-[10px] font-bold uppercase tracking-widest text-white/20 hover:text-white/60 transition-all cursor-pointer"
            >
              Back to Home
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
