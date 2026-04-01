import React from 'react';
import { Model } from '../types';
import { cn } from '../lib/utils';

interface ModelCardProps {
  model: Model;
  onClick: () => void;
}

export const ModelCard: React.FC<ModelCardProps> = ({ model, onClick }) => (
  <div className="mcard group" onClick={onClick}>
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-2.5">
        <div className="w-11 h-11 rounded-[11px] flex items-center justify-center text-xl shrink-0" style={{ background: model.bg }}>
          {model.icon}
        </div>
        <div>
          <div className="font-display font-semibold tracking-tight text-text">{model.name}</div>
          <div className="text-[11px] text-text3 mt-0.5">{model.org}</div>
        </div>
      </div>
      {model.badge && (
        <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap", 
          model.badgeClass === 'badge-hot' ? 'bg-accent-lt text-accent' : 'bg-teal-lt text-teal'
        )}>
          {model.badge.toUpperCase()}
        </span>
      )}
    </div>
    <p className="text-[13px] text-text2 leading-relaxed mb-4 line-clamp-2">{model.desc}</p>
    <div className="flex gap-1.5 flex-wrap mb-4">
      {model.tags.slice(0, 3).map(tag => (
        <span key={tag} className="tag bg-blue-lt text-blue">{tag}</span>
      ))}
    </div>
    <div className="flex items-center justify-between pt-4 border-t border-black/10">
      <div className="flex items-center gap-1 text-[12px] text-text2">
        <span className="text-amber-500 text-[13px]">★★★★★</span>
        {model.rating}
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[12px] font-medium text-teal">{model.price}</span>
        <button className="text-[12px] font-medium text-accent hover:underline">Try →</button>
      </div>
    </div>
  </div>
);
