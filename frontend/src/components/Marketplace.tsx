import React, { useState } from 'react';
import { Search, Mic, Paperclip } from 'lucide-react';
import { MODELS, AI_LABS } from '../data';
import { ModelCard } from './ModelCard';
import { cn } from '../lib/utils';
import { Model } from '../types';

interface MarketplaceProps {
  onOpenModel: (model: Model) => void;
}

export const Marketplace: React.FC<MarketplaceProps> = ({ onOpenModel }) => {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [activeLab, setActiveLab] = useState('all');

  const filteredModels = MODELS.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.desc.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || m.types.includes(filter);
    const matchesLab = activeLab === 'all' || m.lab === activeLab;
    return matchesSearch && matchesFilter && matchesLab;
  });

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <header className="bg-white border-b border-black/10 px-6 py-5 flex flex-wrap items-center gap-4 shrink-0">
        <span className="font-display text-lg font-bold tracking-tight text-text">Model Marketplace</span>
        <div className="flex-1 max-w-[520px] min-w-[200px] flex items-center gap-1.5">
          <div className="flex-1 flex items-center bg-bg border border-black/15 rounded-full px-3 py-1.5 focus-within:border-accent focus-within:bg-white transition-all">
            <Search size={14} className="text-text3 mr-2" />
            <input 
              className="flex-1 text-[13px] border-none bg-transparent outline-none text-text" 
              placeholder="Search models, capabilities..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="w-8 h-8 rounded-full flex items-center justify-center text-text3 hover:bg-bg2 hover:text-text transition-all cursor-pointer"><Mic size={15} /></button>
          <button className="w-8 h-8 rounded-full flex items-center justify-center text-text3 hover:bg-bg2 hover:text-text transition-all cursor-pointer"><Paperclip size={15} /></button>
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {['all', 'language', 'vision', 'code', 'image', 'audio', 'open'].map(f => (
            <button 
              key={f} 
              onClick={() => setFilter(f)}
              className={cn("px-3.5 py-1.5 text-[12px] border border-black/15 rounded-full font-medium transition-all cursor-pointer", 
                filter === f ? "bg-accent-lt border-accent text-accent" : "hover:bg-bg2 text-text2"
              )}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </header>

      <div className="bg-white border-b border-black/10 px-6 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
        <span className="text-[10px] font-bold uppercase tracking-widest text-text3 mr-2 shrink-0">🏛 AI Labs</span>
        {AI_LABS.map(lab => (
          <button 
            key={lab.id}
            onClick={() => setActiveLab(lab.id)}
            className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-full border-1.5 text-[12px] font-semibold whitespace-nowrap transition-all cursor-pointer", 
              activeLab === lab.id ? "bg-accent border-accent text-white shadow-md" : "border-black/10 text-text2 hover:border-accent hover:text-accent hover:bg-accent-lt"
            )}
          >
            <span>{lab.icon}</span> {lab.name}
          </button>
        ))}
      </div>
      
      <div className="flex-1 flex overflow-hidden">
        <aside className="w-[220px] shrink-0 p-4 border-r border-black/10 bg-white overflow-y-auto hidden md:block">
          <div className="bg-accent-lt border border-accent/25 rounded-radius-lg p-3.5 mb-6 cursor-pointer">
            <div className="text-[12px] font-bold text-accent mb-0.5">✦ Need help choosing?</div>
            <div className="text-[11px] text-text2 leading-relaxed">Chat with our AI guide for a personalised recommendation in 60 seconds.</div>
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-text3 mb-3">Provider</div>
              {['OpenAI', 'Anthropic', 'Google', 'Meta', 'Mistral'].map(p => (
                <label key={p} className="flex items-center gap-2 text-[13px] text-text2 mb-1.5 cursor-pointer hover:text-text">
                  <input type="checkbox" className="accent-accent w-3.5 h-3.5" defaultChecked /> {p}
                </label>
              ))}
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-text3 mb-3">Pricing Model</div>
              {['Pay-per-use', 'Subscription', 'Free tier'].map(p => (
                <label key={p} className="flex items-center gap-2 text-[13px] text-text2 mb-1.5 cursor-pointer hover:text-text">
                  <input type="checkbox" className="accent-accent w-3.5 h-3.5" defaultChecked /> {p}
                </label>
              ))}
            </div>
          </div>
        </aside>
        
        <div className="flex-1 p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 content-start">
          {filteredModels.map(model => (
            <ModelCard key={model.id} model={model} onClick={() => onOpenModel(model)} />
          ))}
        </div>
      </div>
    </div>
  );
};
