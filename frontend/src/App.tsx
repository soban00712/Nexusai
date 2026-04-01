import React, { useState, useEffect } from 'react';
import { RESEARCH } from './data';
import { Model } from './types';
import { cn } from './lib/utils';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { ChatHub } from './components/ChatHub';
import { Marketplace } from './components/Marketplace';
import { ModelModal } from './components/ModelModal';
import { OnboardingOverlay } from './components/OnboardingOverlay';
import { Auth } from './components/Auth';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [models, setModels] = useState<Model[]>([]);
  const [view, setView] = useState<'landing' | 'app' | 'auth'>('landing');

  useEffect(() => {
    const fetchModels = async () => {
      try {
        const response = await fetch('/api/models');
        if (response.ok) {
          const data = await response.json();
          setModels(data);
        }
      } catch (error) {
        console.error('Failed to fetch models:', error);
      }
    };
    fetchModels();
  }, []);
  const [tab, setTab] = useState('chat');
  const [initialQuery, setInitialQuery] = useState<string | undefined>(undefined);
  const [selectedModel, setSelectedModel] = useState<Model | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(true);

  const openApp = (t: string, query?: string) => {
    setView('app');
    setTab(t);
    setInitialQuery(query);
  };

  const goHome = () => {
    setView('landing');
    setInitialQuery(undefined);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setView('landing');
  };

  const handleAuthSuccess = (userData: any) => {
    setUser(userData);
    setView('app');
  };

  const handleOpenModel = (model: Model) => {
    setSelectedModel(model);
    setIsModalOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg">
      {view === 'auth' ? (
        <Auth onSuccess={handleAuthSuccess} />
      ) : view === 'landing' ? (
        <>
          <Navbar onOpenApp={openApp} onGoHome={goHome} onOpenAuth={() => setView('auth')} user={user} onLogout={handleLogout} />
          <LandingPage onOpenApp={openApp} />
        </>
      ) : (
        <div className="flex flex-col h-screen overflow-hidden">
          <div className="bg-white border-b border-black/10 px-5 py-3 flex items-center justify-between shrink-0 z-[100]">
            <div className="flex items-center gap-2 font-display text-lg font-bold tracking-tight cursor-pointer text-text" onClick={goHome}>
              <div className="w-5.5 h-5.5 bg-accent rounded-md flex items-center justify-center">
                <div className="w-2.5 h-2.5 border-2 border-white rotate-45" />
              </div>
              NexusAI
            </div>
            
            <div className="flex items-center gap-1 bg-bg p-1 rounded-full">
              {[
                { id: 'chat', icon: '💬', label: 'Chat Hub' },
                { id: 'marketplace', icon: '🛍', label: 'Marketplace' },
                { id: 'agents', icon: '🤖', label: 'Agents' },
                { id: 'research', icon: '🔬', label: 'Discover New' },
              ].map(t => (
                <button 
                  key={t.id} 
                  onClick={() => setTab(t.id)}
                  className={cn("flex items-center gap-2 px-4 py-1.5 text-[13px] font-medium rounded-full transition-all cursor-pointer", 
                    tab === t.id ? "bg-white text-accent shadow-sm" : "text-text2 hover:text-text hover:bg-black/5"
                  )}
                >
                  <span>{t.icon}</span> {t.label}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-2">
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <div className="text-[13px] font-bold text-text leading-none">{user.name}</div>
                    <div className="text-[11px] text-text2 leading-none mt-1">{user.email}</div>
                  </div>
                  <button onClick={handleLogout} className="btn btn-ghost px-3.5 py-1.5 text-[13px]">Logout</button>
                </div>
              ) : (
                <>
                  <button onClick={() => setView('auth')} className="btn btn-ghost px-3.5 py-1.5 text-[13px]">Sign in</button>
                  <button onClick={() => setView('auth')} className="btn btn-primary px-3.5 py-1.5 text-[13px]">Try free →</button>
                </>
              )}
            </div>
          </div>
          
          <div className="flex-1 flex overflow-hidden">
            {tab === 'chat' && <ChatHub initialQuery={initialQuery} models={models} />}
            {tab === 'marketplace' && <Marketplace onOpenModel={handleOpenModel} models={models} />}
            {tab === 'agents' && (
              <div className="flex-1 p-10 overflow-y-auto">
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <h2 className="font-display text-3xl font-bold tracking-tight mb-2 text-text">Agent Builder</h2>
                    <p className="text-text2 text-sm">Create powerful AI agents using any model. Pick a template or start from scratch.</p>
                  </div>
                  <button className="btn btn-primary">+ New Agent</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { icon: '🔍', title: 'Research Agent', desc: 'Automates web research, summarises findings, and generates reports.' },
                    { icon: '💼', title: 'Customer Support', desc: 'Handles tickets, FAQs, and escalates complex issues.' },
                    { icon: '💻', title: 'Code Review Agent', desc: 'Reviews pull requests, flags bugs, and suggests improvements.' },
                  ].map(agent => (
                    <div key={agent.title} className="mcard">
                      <div className="text-3xl mb-4">{agent.icon}</div>
                      <h4 className="font-display font-bold mb-2 text-text">{agent.title}</h4>
                      <p className="text-[13px] text-text2 leading-relaxed mb-6">{agent.desc}</p>
                      <button className="text-sm font-bold text-accent hover:underline">Use template →</button>
                    </div>
                  ))}
                  <div className="bg-accent-lt border-2 border-dashed border-accent/25 rounded-radius-lg p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-accent/10 transition-all">
                    <div className="text-4xl mb-3 text-accent">+</div>
                    <div className="font-display font-bold text-accent mb-1">Build from Scratch</div>
                    <div className="text-[12px] text-text2">Full control over every detail</div>
                  </div>
                </div>
              </div>
            )}
            {tab === 'research' && (
              <div className="flex-1 p-10 overflow-y-auto">
                <h2 className="font-display text-3xl font-bold tracking-tight mb-8 text-text">AI Research Feed</h2>
                <div className="space-y-4 max-w-[900px]">
                  {RESEARCH.map(r => (
                    <div key={r.title} className="bg-white border border-black/10 rounded-radius-lg p-6 flex gap-6 hover:shadow-md transition-all cursor-pointer">
                      <div className="shrink-0 w-14 text-center">
                        <div className="text-[11px] text-text3 uppercase font-bold tracking-widest">{r.date.split(' ')[0]}</div>
                        <div className="font-display text-3xl font-bold leading-none text-text">{r.date.split(' ')[1]}</div>
                      </div>
                      <div>
                        <div className="text-[11px] text-text3 mb-1">{r.org}</div>
                        <h4 className="font-display font-bold text-lg mb-2 tracking-tight text-text">{r.title}</h4>
                        <p className="text-[13px] text-text2 leading-relaxed">{r.summary}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <ModelModal 
        model={selectedModel} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      <OnboardingOverlay 
        isOpen={isOnboardingOpen} 
        onClose={() => setIsOnboardingOpen(false)} 
      />
    </div>
  );
}
