import React, { useState, useEffect, useRef } from 'react';
import { Search, Mic, Video, Monitor, Paperclip, Image as ImageIcon, Send, ChevronDown, Sparkles, LayoutGrid, Zap, BarChart3, Code2, FileText, Languages, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MODELS } from '../data';
import { cn } from '../lib/utils';

interface ChatHubProps {
  initialQuery?: string;
}

const CATEGORIES = [
  { id: 'use_cases', label: 'Use cases', icon: LayoutGrid },
  { id: 'monitor', label: 'Monitor the situation', icon: Search },
  { id: 'prototype', label: 'Create a prototype', icon: Code2 },
  { id: 'business', label: 'Build a business plan', icon: FileText },
  { id: 'create', label: 'Create content', icon: Sparkles },
  { id: 'analyze', label: 'Analyze & research', icon: BarChart3 },
  { id: 'learn', label: 'Learn something', icon: BookOpen },
];

const CPANEL_DATA: Record<string, string[]> = {
  use_cases: [
    'Help me find the best AI model for my project',
    'I want to build an AI chatbot for my website',
    'Generate realistic images for my marketing campaign',
    'Analyse documents and extract key information',
    'Create AI agents for workflow automation',
    'Add voice and speech recognition to my app',
  ],
  monitor: [
    'Track regulatory changes in my industry',
    'Alert me when a product drops in price',
    'Track my portfolio and alert me on big moves',
  ],
  prototype: [
    'Build a quick prototype for my app idea',
    'Create a REST API scaffold for my project',
    'Generate a landing page from my description',
  ],
  create: [
    'Write a blog post about AI trends',
    'Create social media captions',
    'Generate an email newsletter',
  ],
};

export const ChatHub: React.FC<ChatHubProps> = ({ initialQuery }) => {
  const [messages, setMessages] = useState<{ role: 'ai' | 'user', text: string }[]>([]);
  const [input, setInput] = useState('');
  const [selectedModel, setSelectedModel] = useState(MODELS[0]);
  const [activeCategory, setActiveCategory] = useState('use_cases');
  const [showCPanel, setShowCPanel] = useState(true);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialQuery) {
      handleSend(initialQuery);
    }
  }, [initialQuery]);

  const handleSend = (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    if (!textOverride) setInput('');
    setShowCPanel(false);
    
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: `I've received your request about "${textToSend}". As ${selectedModel.name}, I can help you with that. What specific outcome are you looking for?` }]);
    }, 1000);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-1 overflow-hidden">
      <aside className="w-[252px] shrink-0 bg-white border-r border-black/10 flex flex-col overflow-y-auto">
        <div className="p-4 border-b border-black/10 flex-1">
          <div className="text-[11px] uppercase font-bold tracking-widest text-text3 mb-3">Models</div>
          <div className="relative mb-4">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text3" />
            <input className="w-full pl-9 pr-3 py-2 bg-bg border border-black/15 rounded-md text-sm outline-none focus:border-accent" placeholder="Search 525 models..." />
          </div>
          <div className="space-y-1">
            {MODELS.map(m => (
              <button 
                key={m.id} 
                onClick={() => setSelectedModel(m)}
                className={cn("w-full flex items-center gap-2.5 p-2 rounded-md transition-all text-left group", 
                  selectedModel.id === m.id ? "bg-accent-lt" : "hover:bg-bg2"
                )}
              >
                <div className="w-7 h-7 rounded-md flex items-center justify-center text-sm shrink-0" style={{ background: m.bg }}>{m.icon}</div>
                <div className="min-w-0">
                  <div className="text-[13px] font-medium truncate text-text">{m.name}</div>
                  <div className="text-[10px] text-text3 flex items-center gap-1">
                    <div className="w-1 h-1 bg-green rounded-full" /> {m.org}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="p-4 border-t border-black/10">
          <button className="w-full bg-accent-lt border border-accent/25 rounded-radius-lg p-3.5 text-left hover:shadow-sm transition-all group">
            <div className="text-[13px] font-bold text-accent mb-1">+ Create Agent</div>
            <div className="text-[12px] text-text2">Build a custom AI agent with any model</div>
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col bg-bg overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-black/10 rounded-radius-xl p-8 max-w-[600px] mx-auto shadow-md text-center"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-accent-lt to-accent/15 border-2 border-accent/25 rounded-full flex items-center justify-center text-2xl mx-auto mb-4 animate-pulse-custom text-accent">✦</div>
              <h3 className="font-display text-xl font-bold mb-2 text-text">Welcome! I'm here to help you 👋</h3>
              <p className="text-sm text-text2 mb-6 leading-relaxed">No tech background needed. Tell me what you'd like to achieve — I'll help you discover what's possible, step by step.</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: '✍️', label: 'Write content' },
                  { icon: '🎨', label: 'Create images' },
                  { icon: '🛠️', label: 'Build something' },
                  { icon: '⚡', label: 'Automate work' },
                  { icon: '📊', label: 'Analyse data' },
                  { icon: '🔍', label: 'Just exploring' },
                ].map(item => (
                  <button key={item.label} onClick={() => handleSend(item.label)} className="flex flex-col items-center justify-center p-3 border border-black/15 rounded-radius-lg hover:border-accent hover:bg-accent-lt transition-all group cursor-pointer">
                    <span className="text-xl mb-1">{item.icon}</span>
                    <span className="text-[11px] font-bold text-text">{item.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
          
          {messages.map((msg, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn("flex gap-3 max-w-[680px] w-full", msg.role === 'user' ? "ml-auto flex-row-reverse" : "")}
            >
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1", 
                msg.role === 'user' ? "bg-accent text-white text-[12px]" : "bg-accent-lt text-accent border border-accent/25 text-lg"
              )}>
                {msg.role === 'user' ? 'U' : '✦'}
              </div>
              <div className="flex flex-col">
                <div className={cn("px-4 py-3 rounded-radius-lg text-[14px] leading-relaxed shadow-sm", 
                  msg.role === 'user' ? "bg-accent text-white rounded-tr-sm" : "bg-white border border-black/10 rounded-tl-sm text-text"
                )}>
                  {msg.text}
                </div>
                <div className={cn("text-[10px] text-text3 mt-1.5", msg.role === 'user' ? "text-right" : "ml-1")}>
                  NexusAI Hub · {msg.role === 'user' ? 'You' : selectedModel.name}
                </div>
              </div>
            </motion.div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="bg-white border-t border-black/10">
          <div className="max-w-[800px] mx-auto w-full p-4">
            <div className="flex items-end gap-2 mb-2">
              <div className="flex-1 bg-bg border-1.5 border-black/15 rounded-radius-lg overflow-hidden focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/5 transition-all">
                <textarea 
                  className="w-full px-4 py-3 text-[14px] border-none bg-transparent outline-none resize-none min-h-[44px] max-h-[120px] text-text"
                  placeholder="Describe your project, ask a question, or just say hi..."
                  rows={1}
                  value={input}
                  onFocus={() => setShowCPanel(true)}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                />
                <div className="flex items-center gap-1.5 px-3 py-2 border-t border-black/10">
                  {[Mic, Video, Monitor, Paperclip, ImageIcon].map((Icon, i) => (
                    <button key={i} className="w-7 h-7 rounded-md flex items-center justify-center text-text3 hover:bg-bg2 hover:text-text transition-all cursor-pointer">
                      <Icon size={15} />
                    </button>
                  ))}
                  <div className="ml-auto flex items-center gap-1 text-[11px] text-text3 cursor-pointer hover:text-text">
                    {selectedModel.name} <ChevronDown size={10} />
                  </div>
                </div>
              </div>
              <button 
                onClick={() => handleSend()}
                className="w-11 h-11 rounded-full bg-accent text-white flex items-center justify-center hover:bg-accent2 hover:scale-105 transition-all shrink-0 cursor-pointer shadow-md"
              >
                <Send size={16} strokeWidth={2.5} />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showCPanel && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="border-t border-black/10 bg-white overflow-hidden"
              >
                <div className="flex items-center gap-1 px-4 pt-3 overflow-x-auto no-scrollbar">
                  {CATEGORIES.map(cat => (
                    <button 
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={cn("flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-1.5 text-[12px] font-medium whitespace-nowrap transition-all cursor-pointer", 
                        activeCategory === cat.id ? "bg-text border-text text-white" : "border-black/15 text-text2 hover:border-accent hover:text-accent hover:bg-accent-lt"
                      )}
                    >
                      <cat.icon size={13} />
                      {cat.label}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px px-4 py-3">
                  {(CPANEL_DATA[activeCategory] || []).map((prompt, i) => (
                    <button 
                      key={i}
                      onClick={() => handleSend(prompt)}
                      className="flex items-start gap-2 p-2 text-left text-[12.5px] text-text2 hover:bg-bg2 rounded-md transition-colors group"
                    >
                      <div className="w-1 h-1 rounded-full bg-text3 mt-2 shrink-0 group-hover:bg-accent" />
                      {prompt}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <aside className="w-[272px] shrink-0 bg-white border-l border-black/10 flex flex-col overflow-y-auto">
        <div className="p-4 border-b border-black/10">
          <div className="text-[11px] uppercase font-bold tracking-widest text-text3 mb-3">Active Model</div>
          <div className="bg-bg border border-black/10 rounded-radius-lg p-4">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg border border-black/10" style={{ background: selectedModel.bg }}>{selectedModel.icon}</div>
              <div>
                <div className="font-display font-bold text-[14px] leading-tight text-text">{selectedModel.name}</div>
                <div className="text-[11px] text-text3">by {selectedModel.org}</div>
              </div>
              <span className="ml-auto text-[10px] font-bold text-teal bg-teal-lt border border-teal/20 px-2 py-0.5 rounded-full">Live</span>
            </div>
            <p className="text-[12px] text-text2 leading-relaxed mb-4">{selectedModel.desc}</p>
            <div className="grid grid-cols-3 gap-1.5 mb-4">
              {[
                { val: '1.05M', label: 'Context' },
                { val: '$2.50', label: '/1M tk' },
                { val: '4.8⭐', label: 'Rating' },
              ].map(s => (
                <div key={s.label} className="bg-white border border-black/10 rounded-md p-1.5 text-center">
                  <strong className="block text-[13px] font-bold text-text">{s.val}</strong>
                  <span className="text-[9px] text-text3 uppercase tracking-tighter">{s.label}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-1.5">
              <button className="flex-1 py-1.5 border border-black/15 rounded-md text-[12px] font-medium hover:border-blue hover:text-blue transition-all cursor-pointer">Details</button>
              <button className="flex-1 py-1.5 bg-accent-lt border border-accent/25 text-accent rounded-md text-[12px] font-medium hover:bg-accent hover:text-white transition-all cursor-pointer">Pricing</button>
            </div>
          </div>
        </div>
        
        <div className="p-4">
          <div className="text-[11px] uppercase font-bold tracking-widest text-text3 mb-3">Quick Actions</div>
          <div className="space-y-1">
            {[
              { icon: '🛍', label: 'Browse Marketplace' },
              { icon: '🤖', label: 'Build an Agent' },
              { icon: '📖', label: 'How to use Guide' },
              { icon: '📐', label: 'Prompt Engineering' },
              { icon: '🎨', label: 'Create image' },
              { icon: '🎵', label: 'Generate Audio' },
              { icon: '🎬', label: 'Create video' },
              { icon: '📉', label: 'Analyze Data' },
              { icon: '✍️', label: 'Write content' },
            ].map(action => (
              <button key={action.label} className="w-full flex items-center gap-2.5 p-2 rounded-md hover:bg-bg2 transition-all text-left text-[13px] text-text2 hover:text-accent group cursor-pointer">
                <span className="text-base">{action.icon}</span>
                <span>{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};
