import React, { useState } from 'react';
import { Globe, ChevronDown, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenApp: (tab: string) => void;
  onGoHome: () => void;
  onOpenAuth: () => void;
  user: any;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenApp, onGoHome, onOpenAuth, user, onLogout }) => {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [lang, setLang] = useState('EN');

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white/92 backdrop-blur-md border-b border-black/10 sticky top-0 z-[200]">
      <div className="flex items-center gap-2 font-display text-xl font-bold tracking-tight cursor-pointer" onClick={onGoHome}>
        <div className="w-6 h-6 bg-accent rounded-md flex items-center justify-center">
          <div className="w-3 h-3 border-2 border-white rotate-45" />
        </div>
        NexusAI
      </div>
      
      <ul className="hidden md:flex items-center gap-7">
        {['Chat Hub', 'Marketplace', 'Discover New', 'Agents'].map((item) => (
          <li key={item}>
            <button 
              onClick={() => onOpenApp(item.toLowerCase().replace(' ', ''))}
              className="text-sm text-text2 hover:text-text transition-colors cursor-pointer"
            >
              {item}
            </button>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3">
        <div className="relative">
          <button 
            onClick={() => setLangMenuOpen(!langMenuOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-black/15 rounded-full text-sm font-semibold text-text2 hover:border-accent hover:text-accent transition-all cursor-pointer"
          >
            <Globe size={15} />
            <span>{lang}</span>
            <ChevronDown size={10} strokeWidth={2.5} />
          </button>
          
          <AnimatePresence>
            {langMenuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setLangMenuOpen(false)} />
                <motion.div 
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute top-full right-0 mt-2 bg-white border border-black/15 rounded-radius-lg shadow-lg min-w-[195px] z-20 overflow-hidden"
                >
                  <div className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-text3 border-b border-black/10">App Language</div>
                  {['English', 'Français', 'Deutsch', 'Español', '日本語', '한국어'].map((l) => (
                    <button 
                      key={l}
                      onClick={() => { setLang(l.slice(0, 2).toUpperCase()); setLangMenuOpen(false); }}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-text2 hover:bg-bg2 transition-colors text-left"
                    >
                      {l}
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
        
        {user ? (
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-[12px] font-bold text-text leading-none">{user.name}</div>
            </div>
            <button onClick={onLogout} className="btn btn-ghost px-3.5 py-1.5 text-[13px]">Logout</button>
          </div>
        ) : (
          <>
            <button onClick={onOpenAuth} className="hidden sm:block btn btn-ghost">Sign in</button>
            <button className="btn btn-primary" onClick={() => onOpenApp('chat')}>Get Started <ArrowRight size={14} className="ml-1" /></button>
          </>
        )}
      </div>
    </nav>
  );
};
