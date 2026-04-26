import React, { createContext, useContext, useState, useEffect } from 'react';
import { Chat, Message, TokenState, AI_MODELS } from '../types';

interface ChatContextType {
  chats: Chat[];
  activeChatId: string | null;
  tokens: TokenState;
  setActiveChatId: (id: string | null) => void;
  createNewChat: () => void;
  startNewChatWithMessage: (message: string, model: string) => string;
  addMessage: (chatId: string, message: Omit<Message, 'id' | 'timestamp'>) => void;
  deleteChat: (id: string) => void;
  updateTokens: (amount: number) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const INITIAL_TOKENS = 5000;

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [chats, setChats] = useState<Chat[]>(() => {
    const saved = localStorage.getItem('nexus-chats');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [tokens, setTokens] = useState<TokenState>(() => {
    const saved = localStorage.getItem('nexus-tokens');
    return saved ? JSON.parse(saved) : { remaining: INITIAL_TOKENS, total: INITIAL_TOKENS };
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('nexus-chats', JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    localStorage.setItem('nexus-tokens', JSON.stringify(tokens));
  }, [tokens]);

  const createNewChat = () => {
    const newChat: Chat = {
      id: Math.random().toString(36).substring(7),
      title: 'New Conversation',
      messages: [],
      createdAt: Date.now(),
      model: AI_MODELS[0].id,
    };
    setChats([newChat, ...chats]);
    setActiveChatId(newChat.id);
  };

  const startNewChatWithMessage = (message: string, model: string) => {
    const newChatId = Math.random().toString(36).substring(7);
    const newChat: Chat = {
      id: newChatId,
      title: message.slice(0, 30) + (message.length > 30 ? '...' : ''),
      messages: [{
        id: Math.random().toString(36).substring(7),
        role: 'user',
        content: message,
        timestamp: Date.now(),
      }],
      createdAt: Date.now(),
      model: model,
    };
    setChats([newChat, ...chats]);
    setActiveChatId(newChatId);
    
    const tokenCost = Math.ceil(message.length / 4);
    updateTokens(tokenCost);
    
    return newChatId;
  };

  const addMessage = (chatId: string, messageData: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...messageData,
      id: Math.random().toString(36).substring(7),
      timestamp: Date.now(),
    };

    setChats(prevChats => prevChats.map(chat => {
      if (chat.id === chatId) {
        const updatedMessages = [...chat.messages, newMessage];
        // Auto-update title if it's the first user message
        let newTitle = chat.title;
        if (chat.messages.length === 0 && messageData.role === 'user') {
          newTitle = messageData.content.slice(0, 30) + (messageData.content.length > 30 ? '...' : '');
        }
        return { ...chat, messages: updatedMessages, title: newTitle };
      }
      return chat;
    }));

    // Deduct tokens for user messages
    if (messageData.role === 'user') {
      const tokenCost = Math.ceil(messageData.content.length / 4);
      updateTokens(tokenCost);
    }
  };

  const deleteChat = (id: string) => {
    setChats(prev => prev.filter(c => c.id !== id));
    if (activeChatId === id) setActiveChatId(null);
  };

  const updateTokens = (amount: number) => {
    setTokens(prev => ({
      ...prev,
      remaining: Math.max(0, prev.remaining - amount),
    }));
  };

  return (
    <ChatContext.Provider value={{
      chats,
      activeChatId,
      tokens,
      setActiveChatId,
      createNewChat,
      startNewChatWithMessage,
      addMessage,
      deleteChat,
      updateTokens,
      searchQuery,
      setSearchQuery
    }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
