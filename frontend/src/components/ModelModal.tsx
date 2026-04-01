import React from 'react';
import { X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Model } from '../types';
import { cn } from '../lib/utils';

interface ModelModalProps {
  model: Model | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ModelModal: React.FC<ModelModalProps> = ({ model, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = React.useState('overview');

  if (!model) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/45" 
            onClick={onClose} 
          />
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="bg-white rounded-radius-xl w-full max-w-[820px] max-h-[88vh] overflow-hidden flex flex-col shadow-lg relative z-10"
          >
            <div className="p-6 border-b border-black/10 flex items-start gap-4 shrink-0">
              <div className="w-14 h-14 rounded-[14px] flex items-center justify-center text-2xl shrink-0" style={{ background: model.bg }}>
                {model.icon}
              </div>
              <div className="flex-1">
                <h2 className="font-display text-2xl font-bold tracking-tight text-text">{model.name}</h2>
                <p className="text-sm text-text2">by {model.org} · {model.tags[0]} flagship model</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="bg-teal-lt text-teal text-[11px] font-bold px-3 py-1 rounded-full border border-teal/20">Live</span>
                <button onClick={onClose} className="w-8 h-8 rounded-full bg-bg2 flex items-center justify-center text-text2 hover:bg-bg3 transition-colors cursor-pointer">
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="flex gap-1 px-6 pt-3 border-b border-black/10 shrink-0 overflow-x-auto no-scrollbar">
              {['overview', 'guide', 'pricing', 'prompt', 'agent', 'reviews'].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn("px-4 py-2 text-[14px] font-medium border-b-2 transition-all cursor-pointer whitespace-nowrap", 
                    activeTab === tab ? "text-accent border-accent" : "text-text2 border-transparent hover:text-text"
                  )}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-bg border border-black/10 rounded-radius-lg p-4">
                      <h4 className="text-[11px] font-bold uppercase tracking-widest text-text3 mb-2">Description</h4>
                      <p className="text-sm text-text2 leading-relaxed">{model.desc}</p>
                    </div>
                    <div className="bg-bg border border-black/10 rounded-radius-lg p-4">
                      <h4 className="text-[11px] font-bold uppercase tracking-widest text-text3 mb-2">Input / Output</h4>
                      <p className="text-sm text-text2 leading-relaxed">
                        <strong>Input:</strong> Text, images, audio, PDFs<br />
                        <strong>Output:</strong> Text, code, structured data<br />
                        <strong>Context:</strong> 128K tokens<br />
                        <strong>Latency:</strong> ~1.2s avg
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-bg border border-black/10 rounded-radius-lg p-4">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-text3 mb-3">Use Cases</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {['Content writing', 'Code generation', 'Translation', 'Education', 'Data analysis'].map(uc => (
                        <div key={uc} className="bg-white border border-black/10 rounded-md p-2.5 text-center text-[13px] font-medium text-text">
                          {uc}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'pricing' && (
                <div className="space-y-6">
                  <p className="text-sm text-text2">Choose the plan that fits your usage. All plans include API access.</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { tier: 'Pay-per-use', price: '$5', unit: 'per 1M tokens', features: ['No monthly commitment', 'Standard support'] },
                      { tier: 'Pro', price: '$49', unit: 'per month', features: ['$3 per 1M tokens', 'Priority support', 'Usage dashboard'], featured: true },
                      { tier: 'Enterprise', price: 'Custom', unit: 'negotiated', features: ['Volume discounts', 'Dedicated capacity', 'SLA & compliance'] },
                    ].map(p => (
                      <div key={p.tier} className={cn("border-1.5 rounded-radius-lg p-5 text-center relative", 
                        p.featured ? "border-accent shadow-md" : "border-black/10"
                      )}>
                        {p.featured && <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-accent text-white text-[10px] font-bold px-3 py-1 rounded-full">MOST POPULAR</span>}
                        <div className="text-[11px] font-bold uppercase tracking-widest text-text3 mb-2">{p.tier}</div>
                        <div className="font-display text-2xl font-bold text-text">{p.price}</div>
                        <div className="text-[11px] text-text3 mb-4">{p.unit}</div>
                        <ul className="text-left text-[12px] text-text2 space-y-2">
                          {p.features.map(f => (
                            <li key={f} className="flex items-center gap-2">
                              <Check size={12} className="text-teal" /> {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'prompt' && (
                <div className="space-y-6">
                  <h4 className="font-display text-lg font-bold text-text">Prompt Engineering for {model.name}</h4>
                  <div className="space-y-4">
                    {[
                      { title: 'Be explicit about format', code: 'Summarize the following text in exactly 3 bullet points.\nEach bullet should be one sentence, under 20 words.' },
                      { title: 'Assign a role', code: 'You are a senior software engineer specializing in Python.\nReview the following code for bugs and style violations.' },
                    ].map(p => (
                      <div key={p.title} className="space-y-2">
                        <div className="text-[11px] font-bold uppercase tracking-widest text-text3">{p.title}</div>
                        <div className="bg-bg border border-black/10 rounded-md p-4 relative group">
                          <code className="text-[13px] text-blue font-mono whitespace-pre-wrap">{p.code}</code>
                          <button className="absolute top-2 right-2 text-[10px] font-bold bg-white border border-black/10 px-2 py-1 rounded hover:border-accent hover:text-accent transition-colors opacity-0 group-hover:opacity-100 cursor-pointer">COPY</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
