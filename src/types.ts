export type Theme = 'light' | 'dark' | 'rose' | 'ocean' | 'sakura' | 'cyber' | 'cosmos' | 'forest' | 'sunset' | 'underwater';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  model: string;
}

export interface TokenState {
  remaining: number;
  total: number;
}

export const AI_MODELS = [
  { id: 'tier-1', name: 'Tier 1' },
  { id: 'tier-2', name: 'Tier 2' },
  { id: 'tier-3', name: 'Tier 3' },
];
