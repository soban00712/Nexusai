import React, { useState, useEffect } from 'react';
import { Search, Mic, Monitor, Paperclip, Image as ImageIcon, ArrowRight, Sparkles, LayoutGrid, Zap, BarChart3, Code2, FileText, Languages, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MODELS, RESEARCH, AI_LABS } from '../data';
import { ModelCard } from './ModelCard';
import { cn } from '../lib/utils';

interface LandingPageProps {
  onOpenApp: (tab: string, query?: string) => void;
}

const GUIDED_QS = [
  {
    k: 'task',
    q: 'What do you want to do?',
    hint: 'Pick whichever feels closest — there\'s no wrong answer 😊',
    opts: [
      {e:'✍️', l:'Write something',      sub:'Emails, posts, stories, reports'},
      {e:'🎨', l:'Make pictures or art', sub:'Images, logos, designs, photos'},
      {e:'💻', l:'Build something',      sub:'Websites, apps, tools, scripts'},
      {e:'📊', l:'Make sense of info',   sub:'Files, numbers, documents, data'},
      {e:'⚡', l:'Save time on boring tasks', sub:'Things that repeat every day'},
      {e:'💬', l:'Get help or answers',  sub:'Questions, ideas, brainstorming'},
    ]
  },
  {
    k: 'role',
    q: 'What best describes you?',
    hint: 'Just pick the one that feels most like you',
    opts: [
      {e:'🎓', l:'Still learning',        sub:'Student or new to this field'},
      {e:'💼', l:'I work in an office',   sub:'Business, meetings, spreadsheets'},
      {e:'🎨', l:'I make things',         sub:'Art, design, writing, content'},
      {e:'📣', l:'I run or sell things',  sub:'Shop, brand, marketing, clients'},
      {e:'💻', l:'I build with computers',sub:'Code, websites, tech stuff'},
      {e:'🏠', l:'Just for myself',       sub:'Personal projects and hobbies'},
    ]
  }
];

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenApp }) => {
  const [inputValue, setInputValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [phase, setPhase] = useState<'input' | 'welcome' | 'questions' | 'building'>('input');
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (phase === 'welcome') {
      const timer = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            setPhase('questions');
            return 100;
          }
          return prev + 2;
        });
      }, 100);
      return () => clearInterval(timer);
    }
  }, [phase]);

  const handleFocus = () => {
    setIsFocused(true);
    if (phase === 'input') setPhase('welcome');
  };

  const handlePick = (key: string, val: string) => {
    const newAnswers = { ...answers, [key]: val };
    setAnswers(newAnswers);
    if (currentStep < GUIDED_QS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      finishGuided(newAnswers);
    }
  };

  const finishGuided = (finalAnswers: Record<string, string>) => {
    setPhase('building');
    const query = `[Guided Search] I want to ${finalAnswers.task?.toLowerCase()}. I am ${finalAnswers.role?.toLowerCase()}. Please recommend the best AI models.`;
    setTimeout(() => {
      onOpenApp('chat', query);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 pt-20 pb-12 text-center bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(200,98,42,0.07)_0%,transparent_70%)] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.14)_1px,transparent_1px)] bg-[size:28px_28px] opacity-35 pointer-events-none" />
        
        <div className="inline-flex items-center gap-1.5 bg-white border border-black/15 rounded-full px-4 py-1.5 text-[12px] text-text2 mb-8 shadow-sm relative z-10">
          <div className="w-1.5 h-1.5 bg-green rounded-full animate-pulse-custom" />
          347 models live · Updated daily
        </div>
        
        <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.05] tracking-tighter max-w-[800px] mb-5 relative z-10 text-text">
          Find your perfect <span className="text-accent">AI model</span> with guided discovery
        </h1>
        
        <p className="text-lg text-text2 max-w-[500px] mb-12 font-normal relative z-10">
          You don't need to know anything about AI to get started. Just click the box below — we'll do the rest together. ✨
        </p>
        
        <div className="w-full max-w-[680px] relative mb-14 z-[100]">
          <div className={cn(
            "bg-white border-1.5 border-black/15 rounded-radius-xl shadow-md overflow-hidden transition-all",
            isFocused ? "border-accent ring-4 ring-accent/10" : ""
          )}>
            <AnimatePresence mode="wait">
              {phase === 'input' || phase === 'welcome' ? (
                <motion.div key="input-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="flex items-center min-h-[58px]">
                    <input 
                      className="flex-1 px-6 py-4 text-[15px] border-none bg-transparent text-text outline-none placeholder:text-text3"
                      placeholder="Click here and type anything — or just say hi! 👋"
                      value={inputValue}
                      onFocus={handleFocus}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && onOpenApp('chat', inputValue)}
                    />
                    <div className="flex items-center gap-1 px-2 shrink-0">
                      {[Mic, Monitor, Paperclip, ImageIcon].map((Icon, i) => (
                        <button key={i} className="w-8 h-8 rounded-full flex items-center justify-center text-text3 hover:bg-bg2 hover:text-text transition-all cursor-pointer">
                          <Icon size={17} />
                        </button>
                      ))}
                      <div className="w-px h-5 bg-black/15 mx-1.5 shrink-0" />
                    </div>
                    <button 
                      onClick={() => onOpenApp('chat', inputValue)}
                      className="bg-accent text-white px-5 py-2.5 rounded-[22px] text-sm font-medium hover:bg-accent2 transition-all flex items-center gap-1.5 mr-1.5 shrink-0 cursor-pointer"
                    >
                      <Search size={13} strokeWidth={2.5} />
                      Let's go
                    </button>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <AnimatePresence>
              {phase === 'welcome' && (
                <motion.div 
                  initial={{ height: 0 }} 
                  animate={{ height: 'auto' }} 
                  exit={{ height: 0 }}
                  className="border-t border-black/10 bg-gradient-to-br from-accent-lt/30 to-white overflow-hidden"
                >
                  <div className="p-8 text-center">
                    <div className="flex justify-center gap-3 mb-4">
                      <span className="text-2xl animate-bounce">✨</span>
                      <span className="text-3xl">👋</span>
                      <span className="text-2xl animate-bounce" style={{ animationDelay: '0.2s' }}>✨</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-text mb-2">Welcome! You're in the right place.</h3>
                    <p className="text-sm text-text2 mb-6 max-w-[400px] mx-auto">We'll build your first AI request together — step by step. No tech knowledge needed.</p>
                    <div className="w-full max-w-[200px] mx-auto h-1 bg-bg rounded-full overflow-hidden mb-4">
                      <motion.div className="h-full bg-accent" initial={{ width: 0 }} animate={{ width: `${progress}%` }} />
                    </div>
                    <button onClick={() => setPhase('questions')} className="bg-accent text-white px-8 py-2.5 rounded-full font-bold shadow-lg hover:bg-accent2 transition-all">Let's get started</button>
                  </div>
                </motion.div>
              )}

              {phase === 'questions' && (
                <motion.div 
                  initial={{ height: 0 }} 
                  animate={{ height: 'auto' }} 
                  className="border-t border-black/10 bg-white overflow-hidden"
                >
                  <div className="p-6 text-left">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-accent mb-1">Quick Question</div>
                    <h3 className="font-display text-lg font-bold text-text mb-4">{GUIDED_QS[currentStep].q}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                      {GUIDED_QS[currentStep].opts.map((opt, i) => (
                        <button 
                          key={i} 
                          onClick={() => handlePick(GUIDED_QS[currentStep].k, opt.l)}
                          className="flex items-start gap-3 p-3 border-1.5 border-black/10 rounded-radius-lg hover:border-accent hover:bg-accent-lt transition-all text-left group cursor-pointer"
                        >
                          <span className="text-xl shrink-0">{opt.e}</span>
                          <div>
                            <div className="text-[13px] font-bold text-text group-hover:text-accent">{opt.l}</div>
                            <div className="text-[11px] text-text3 leading-tight">{opt.sub}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-black/10">
                      <div className="flex gap-1.5">
                        {GUIDED_QS.map((_, i) => (
                          <div key={i} className={cn("w-1.5 h-1.5 rounded-full", i <= currentStep ? "bg-accent" : "bg-black/10")} />
                        ))}
                      </div>
                      <button onClick={() => setPhase('input')} className="text-[12px] text-text3 hover:text-accent">Skip to search →</button>
                    </div>
                  </div>
                </motion.div>
              )}

              {phase === 'building' && (
                <motion.div 
                  initial={{ height: 0 }} 
                  animate={{ height: 'auto' }} 
                  className="border-t border-black/10 bg-white overflow-hidden"
                >
                  <div className="p-10 text-center">
                    <div className="text-3xl mb-4 animate-spin inline-block">✨</div>
                    <h3 className="font-display text-lg font-bold text-text mb-1">Building your personalised query...</h3>
                    <p className="text-sm text-text3">Taking you to the Hub right away</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 justify-center max-w-[740px] mx-auto mb-10 px-4 relative z-10">
          {[
            { icon: '🎨', label: 'Create image' },
            { icon: '🎵', label: 'Generate Audio' },
            { icon: '🎬', label: 'Create video' },
            { icon: '📊', label: 'Create slides' },
            { icon: '📈', label: 'Create Infographs' },
            { icon: '❓', label: 'Create quiz' },
            { icon: '🗂️', label: 'Create Flashcards' },
            { icon: '🧠', label: 'Create Mind map' },
            { icon: '📉', label: 'Analyze Data' },
            { icon: '✍️', label: 'Write content' },
            { icon: '💻', label: 'Code Generation' },
            { icon: '📄', label: 'Document Analysis' },
            { icon: '🌐', label: 'Translate' },
          ].map((item) => (
            <button 
              key={item.label}
              onClick={() => onOpenApp('chat', item.label)}
              className="flex flex-col items-center gap-1.5 bg-white border-1.5 border-black/15 rounded-radius-lg p-3.5 min-w-[100px] flex-1 max-w-[130px] cursor-pointer transition-all shadow-sm hover:bg-accent-lt hover:border-accent hover:-translate-y-0.5 hover:shadow-md group"
            >
              <span className="text-2xl leading-none">{item.icon}</span>
              <span className="text-[11px] font-bold text-text text-center leading-tight group-hover:text-accent">{item.label}</span>
            </button>
          ))}
          <button 
            onClick={() => onOpenApp('chat')}
            className="flex flex-col items-center gap-1.5 bg-bg border-1.5 border-dashed border-black/15 rounded-radius-lg p-3.5 min-w-[100px] flex-1 max-w-[130px] cursor-pointer transition-all shadow-sm hover:bg-accent-lt hover:border-accent hover:-translate-y-0.5 hover:shadow-md group"
          >
            <span className="text-2xl leading-none">🔭</span>
            <span className="text-[11px] font-bold text-text text-center leading-tight group-hover:text-accent">Just Exploring</span>
          </button>
        </div>

        <div className="flex gap-12 justify-center relative z-10">
          {[
            { val: '525+', label: 'AI Models' },
            { val: '82K', label: 'Builders' },
            { val: '28', label: 'AI Labs' },
            { val: '4.8⭐', label: 'Avg Rating' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <strong className="block font-display text-3xl font-bold text-text">{stat.val}</strong>
              <span className="text-[12px] text-text3">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Models */}
      <section className="px-6 md:px-10 py-16 bg-white">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-text">Featured Models</h2>
          <button onClick={() => onOpenApp('marketplace')} className="text-sm text-accent font-medium hover:underline cursor-pointer">Browse all 525 →</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MODELS.slice(0, 9).map(model => (
            <ModelCard key={model.id} model={model} onClick={() => onOpenApp('chat')} />
          ))}
        </div>
      </section>

      {/* Flagship Comparison */}
      <section className="px-6 md:px-10 py-16 bg-bg">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-text">Flagship Model Comparison</h2>
          <button onClick={() => onOpenApp('marketplace')} className="text-sm text-accent font-medium hover:underline cursor-pointer">Compare all →</button>
        </div>
        <p className="text-sm text-text2 mb-8 max-w-[620px]">Side-by-side view of the leading models across all major labs. Input/Output prices per 1M tokens.</p>
        <div className="overflow-x-auto rounded-radius-lg border border-black/10 bg-white shadow-sm">
          <table className="w-full border-collapse text-[13px] min-w-[720px]">
            <thead>
              <tr className="border-bottom-2 border-black/10 bg-bg">
                <th className="text-left p-3.5 font-display text-[12px] uppercase tracking-wider text-text3 font-bold">Model</th>
                <th className="text-left p-3.5 font-display text-[12px] uppercase tracking-wider text-text3 font-bold">Lab</th>
                <th className="text-center p-3.5 font-display text-[12px] uppercase tracking-wider text-text3 font-bold">Context</th>
                <th className="text-center p-3.5 font-display text-[12px] uppercase tracking-wider text-text3 font-bold">Input $/1M</th>
                <th className="text-center p-3.5 font-display text-[12px] uppercase tracking-wider text-text3 font-bold">Output $/1M</th>
                <th className="text-center p-3.5 font-display text-[12px] uppercase tracking-wider text-text3 font-bold">Multimodal</th>
                <th className="text-center p-3.5 font-display text-[12px] uppercase tracking-wider text-text3 font-bold">Speed</th>
              </tr>
            </thead>
            <tbody>
              {MODELS.slice(0, 6).map((m, i) => (
                <tr key={i} className="border-b border-black/10 hover:bg-bg transition-colors cursor-pointer">
                  <td className="p-3.5 font-semibold text-text">{m.name}</td>
                  <td className="p-3.5 text-text3">{m.org}</td>
                  <td className="p-3.5 text-center text-blue font-medium">128K+</td>
                  <td className="p-3.5 text-center text-teal font-bold">${m.price_start}</td>
                  <td className="p-3.5 text-center text-teal font-bold">${(m.price_start * 3).toFixed(2)}</td>
                  <td className="p-3.5 text-center text-xl">✅</td>
                  <td className="p-3.5 text-center text-green font-medium">🟢 Fast</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Trending This Week */}
      <section className="px-6 md:px-10 py-16 bg-white">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-text">🔥 Trending This Week</h2>
          <button onClick={() => onOpenApp('research')} className="text-sm text-accent font-medium hover:underline cursor-pointer">View research feed →</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {RESEARCH.map((r, i) => (
            <div key={i} className="mcard" onClick={() => onOpenApp('chat', r.title)}>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="bg-teal-lt text-teal text-[10px] font-bold px-2 py-0.5 rounded-full">🆕 NEW</div>
                <div className="text-[11px] text-text3">{r.org}</div>
              </div>
              <h4 className="font-display font-bold text-[15px] mb-2 text-text">{r.title}</h4>
              <p className="text-[13px] text-text2 leading-relaxed">{r.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-6 md:px-10 py-20 bg-gradient-to-br from-text to-[#2D2A24] text-center">
        <div className="max-w-[560px] mx-auto">
          <div className="text-[11px] font-bold uppercase tracking-widest text-accent mb-3">Stay ahead of the curve</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white mb-3 leading-tight">New models drop every week.<br />Don't miss a release.</h2>
          <p className="text-sm text-white/60 mb-8 leading-relaxed">Get a curated weekly digest: new model releases, benchmark comparisons, pricing changes, and prompt engineering tips — straight to your inbox.</p>
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            <input type="email" placeholder="your@email.com" className="flex-1 min-w-[220px] max-w-[320px] px-5 py-3 rounded-full border-1.5 border-white/15 bg-white/10 text-white outline-none focus:border-accent" />
            <button className="bg-accent text-white px-6 py-3 rounded-full font-bold hover:bg-accent2 transition-all whitespace-nowrap">Subscribe free →</button>
          </div>
          <p className="text-[11px] text-white/35">No spam. Unsubscribe any time. Trusted by 82K+ builders.</p>
        </div>
      </section>
      
      <footer className="bg-text text-white px-10 py-3 flex items-center justify-between text-[13px]">
        <div className="font-display text-base text-white/90">NexusAI Model Marketplace</div>
        <div className="flex gap-6">
          {['Models', 'Research', 'API', 'Privacy', 'Terms'].map(item => (
            <a key={item} href="#" className="text-white/70 hover:text-white transition-colors">{item}</a>
          ))}
        </div>
      </footer>
    </div>
  );
};
