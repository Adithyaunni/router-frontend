import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Key, 
  Copy, 
  Check, 
  ExternalLink, 
  Plus, 
  BookOpen, 
  Search, 
  ChevronDown, 
  MoreVertical, 
  CreditCard, 
  BarChart3,
  LayoutDashboard,
  FolderKanban,
  History,
  Settings,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ApiKeysPageProps {
  onBack: () => void;
}

const MOCK_KEYS = [
  {
    id: '1',
    key: '...nDq8',
    name: 'Nexus-Main-Key',
    project: 'Nexus AI Production',
    projectId: 'nexus-ai-prod-0110312238',
    created: 'Oct 22, 2025',
    tier: 'Free tier',
    isBillingSet: false
  },
  {
    id: '2',
    key: '...xR2p',
    name: 'Dev-Testing',
    project: 'Nexus AI Sandbox',
    projectId: 'nexus-sandbox-992831',
    created: 'Jan 15, 2026',
    tier: 'Pay-as-you-go',
    isBillingSet: true
  }
];

const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Key, label: 'API keys', active: true },
  { icon: FolderKanban, label: 'Projects' },
  { icon: BarChart3, label: 'Usage' },
  { icon: History, label: 'Rate Limit' },
  { icon: CreditCard, label: 'Spend' },
  { icon: History, label: 'Logs and Datasets' },
];

export default function ApiKeysPage({ onBack }: ApiKeysPageProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [groupBy, setGroupBy] = useState<'key' | 'project'>('key');

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex h-full bg-[#0b0b0b] text-[#e3e3e3] font-sans">
      {/* Internal Sidebar to match the image layout */}
      <div className="w-64 border-r border-white/5 flex flex-col p-4 space-y-1 hidden lg:flex">
        {SIDEBAR_ITEMS.map((item) => (
          <button
            key={item.label}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all",
              item.active 
                ? "bg-white/10 text-white font-medium" 
                : "text-white/60 hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
        <div className="pt-4 mt-4 border-t border-white/5">
          <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/60 hover:bg-white/5 hover:text-white w-full text-left">
            <HelpCircle size={18} />
            Changelog <ExternalLink size={12} className="ml-auto opacity-50" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-white/5">
          <div className="flex items-center gap-6">
            <button 
              onClick={onBack}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white/50 hover:text-white hover:bg-white/5 rounded-lg transition-all group cursor-pointer"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
              Back to Chat
            </button>
            <div className="h-6 w-px bg-white/10" />
            <h1 className="text-xl font-medium">API Keys</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all">
              <BookOpen size={16} />
              API quickstart
            </button>
            <button className="flex items-center gap-2 px-4 py-1.5 bg-white text-black rounded-full text-sm font-bold hover:bg-white/90 transition-all">
              <Plus size={18} />
              Create API key
            </button>
          </div>
        </header>

        {/* Controls Bar */}
        <div className="px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-xs text-white/40 font-medium">Group by</span>
              <div className="flex p-1 bg-white/5 rounded-full border border-white/5">
                <button 
                  onClick={() => setGroupBy('key')}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium transition-all",
                    groupBy === 'key' ? "bg-white text-black" : "text-white/60 hover:text-white"
                  )}
                >
                  API key
                </button>
                <button 
                  onClick={() => setGroupBy('project')}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium transition-all",
                    groupBy === 'project' ? "bg-white text-black" : "text-white/60 hover:text-white"
                  )}
                >
                  Project
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-white/40 font-medium">Filter by</span>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-white/80 hover:bg-white/10 transition-all">
              All projects
              <ChevronDown size={14} />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto px-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-[11px] font-bold text-white/40 uppercase tracking-widest">
                <th className="pb-4 font-medium">Key</th>
                <th className="pb-4 font-medium">Project</th>
                <th className="pb-4 font-medium">Created</th>
                <th className="pb-4 font-medium">Quota Tier</th>
                <th className="pb-4 w-24"></th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {MOCK_KEYS.map((key) => (
                <tr key={key.id} className="group hover:bg-white/[0.02] transition-colors">
                  <td className="py-6 align-top">
                    <div className="flex flex-col">
                      <button 
                        onClick={() => copyToClipboard(key.key, key.id)}
                        className="text-[#8ab4f8] hover:underline font-mono text-left"
                      >
                        {key.key}
                      </button>
                      <span className="text-xs text-white/40 mt-1">{key.name}</span>
                    </div>
                  </td>
                  <td className="py-6 align-top">
                    <div className="flex flex-col">
                      <span className="text-[#8ab4f8] font-medium">{key.project}</span>
                      <span className="text-xs text-white/40 mt-1 font-mono">{key.projectId}</span>
                    </div>
                  </td>
                  <td className="py-6 align-top text-white/60">
                    {key.created}
                  </td>
                  <td className="py-6 align-top">
                    <div className="flex flex-col">
                      {key.isBillingSet ? (
                        <span className="text-white/80">{key.tier}</span>
                      ) : (
                        <button className="text-[#8ab4f8] hover:underline text-left">Set up billing</button>
                      )}
                      <span className="text-xs text-white/40 mt-1">{key.tier}</span>
                    </div>
                  </td>
                  <td className="py-6 align-top text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-all">
                        <Copy size={16} />
                      </button>
                      <button className="p-2 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-all">
                        <CreditCard size={16} />
                      </button>
                      <button className="p-2 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-all">
                        <BarChart3 size={16} />
                      </button>
                      <button className="p-2 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-all">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Empty State / Bottom Section */}
          <div className="mt-20 flex flex-col items-center justify-center text-center pb-20">
            <div className="w-16 h-16 mb-6 text-white/10">
              <Sparkles size={64} strokeWidth={1} />
            </div>
            <h3 className="text-lg font-medium mb-2">Can't find your API keys here?</h3>
            <p className="text-sm text-white/40 max-w-md mb-8 leading-relaxed">
              This list only shows API keys for projects imported into Nexus AI Studio. 
              Import other projects to manage their associated API Keys. 
              You can also create a new API Key above. <button className="text-[#8ab4f8] hover:underline">Learn more</button>
            </p>
            <button className="px-6 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-bold hover:bg-white/10 transition-all">
              Import projects
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
