import { Model, Lab, ModelVariation, ResearchItem } from './types';

export const AI_LABS: Lab[] = [
  {id:'all',       name:'All Labs',         icon:'🌐', color:'#1C1A16'},
  {id:'OpenAI',    name:'OpenAI',           icon:'🧠', color:'#10A37F'},
  {id:'Anthropic', name:'Anthropic',        icon:'👑', color:'#C8622A'},
  {id:'Google',    name:'Google DeepMind',  icon:'🔬', color:'#4285F4'},
  {id:'Meta',      name:'Meta',             icon:'🦙', color:'#0866FF'},
  {id:'DeepSeek',  name:'DeepSeek',         icon:'💻', color:'#2E9E5B'},
  {id:'Alibaba',   name:'Alibaba (Qwen)',   icon:'🀄', color:'#FF6A00'},
  {id:'xAI',       name:'xAI / Grok',       icon:'𝕏',  color:'#1a1a1a'},
  {id:'Mistral',   name:'Mistral AI',       icon:'🌀', color:'#5A5750'},
  {id:'Cohere',    name:'Cohere',           icon:'🔵', color:'#39594D'},
  {id:'NVIDIA',    name:'NVIDIA',           icon:'🟢', color:'#76B900'},
  {id:'Zhipu',     name:'Zhipu AI',         icon:'🔷', color:'#1565C0'},
  {id:'Moonshot',  name:'Moonshot AI',      icon:'🌙', color:'#5C35CC'},
];

export const MODELS: Model[] = [
  {id:'gpt5',      icon:'🧠',bg:'#EEF2FD',name:'GPT-5',       lab:'OpenAI',org:'OpenAI',desc:'OpenAI flagship. Native computer-use agents, advanced reasoning, 2M context.',tags:['Flagship','Agents','Multimodal','Reasoning'],badge:'hot',badgeClass:'badge-hot',rating:4.9,reviews:4210,price:'$7.50/1M tk',types:['language','vision','code'],price_start:7.5},
  {id:'gpt4o',     icon:'🌟',bg:'#EEF2FD',name:'GPT-4o',      lab:'OpenAI',org:'OpenAI',desc:'Multimodal flagship combining text, vision, and audio in one unified model.',tags:['Multimodal','Vision','Audio','Coding'],badge:'',badgeClass:'',rating:4.7,reviews:5120,price:'$2.50/1M tk',types:['language','vision','code'],price_start:2.5},
  {id:'claude-opus46',  icon:'👑',bg:'#E2F5EF',name:'Claude Opus 4.6',   lab:'Anthropic',org:'Anthropic',desc:'Most intelligent Claude. Adaptive Thinking, 1M token context (beta), 128K max output.',tags:['Agents','Coding','Extended Thinking','Computer Use'],badge:'hot',badgeClass:'badge-hot',rating:4.9,reviews:2240,price:'$5/1M tk',types:['language','code'],price_start:5},
  {id:'claude-sonnet46',icon:'⚡',bg:'#E2F5EF',name:'Claude Sonnet 4.6', lab:'Anthropic',org:'Anthropic',desc:'Best speed/intelligence balance. Adaptive Thinking, 1M context (beta), 64K max output.',tags:['Balanced','Fast','Code','Extended Thinking'],badge:'new',badgeClass:'badge-new',rating:4.8,reviews:3180,price:'$3/1M tk',types:['language','code'],price_start:3},
  {id:'gemini31-pro',   icon:'🔬',bg:'#FDF5E0',name:'Gemini 3.1 Pro',      lab:'Google',org:'Google DeepMind',desc:'Deep reasoning with up to 5M context and Thought Signatures.',tags:['Deep Reasoning','5M Context','Thought Signatures'],badge:'new',badgeClass:'badge-new',rating:4.7,reviews:1450,price:'$2/1M tk',types:['language','vision'],price_start:2},
  {id:'llama4-maverick',icon:'🦙',bg:'#EEEDFE',name:'Llama 4 Maverick',   lab:'Meta',org:'Meta',desc:'400B MoE architecture with multimodal understanding. Top open-source.',tags:['Open Source','400B MoE','Multimodal','Agentic'],badge:'hot',badgeClass:'badge-hot',rating:4.6,reviews:2950,price:'Free (self-host)',types:['language','vision','code','open'],price_start:0},
  {id:'deepseek-v3',    icon:'💻',bg:'#EAF3DE',name:'DeepSeek-V3',        lab:'DeepSeek',org:'DeepSeek',desc:'1T param MoE, 40% less memory, 1.8× faster inference. Best budget model.',tags:['Open Source','Low Cost','Language','Efficient'],badge:'open',badgeClass:'badge-open',rating:4.5,reviews:2310,price:'~$0.07/1M tk',types:['language','code','open'],price_start:0.07},
  {id:'qwen3-max',      icon:'🀄',bg:'#FFF0E8',name:'Qwen3-Max',          lab:'Alibaba',org:'Alibaba (Qwen)',desc:'1T param MoE supporting 119 languages. Beats GPT-4o on benchmarks.',tags:['Multilingual','MoE','APAC','Scale'],badge:'new',badgeClass:'badge-new',rating:4.6,reviews:1120,price:'$0.40/1M tk',types:['language','code'],price_start:0.4},
  {id:'grok4-fast',     icon:'𝕏',bg:'#F2F2F2',name:'Grok-4 Fast',        lab:'xAI',org:'xAI',desc:'4-agent architecture with real-time X data access. 2000K context.',tags:['Real-Time','4-Agent','Fast','X Data'],badge:'hot',badgeClass:'badge-hot',rating:4.5,reviews:870,price:'$0.20/1M tk',types:['language','vision'],price_start:0.2},
];

export const MODEL_VARS: Record<string, ModelVariation[]> = {
  gpt5: [
    {id:'gpt5-full',icon:'🧠',name:'GPT-5.4',tag:'Flagship · computer use agents',desc:'Native computer-use agents, improved reasoning efficiency, 1M+ context support.',ctx:'1.05M',speed:'~1.2s',price:'$2.50/$15/1M',updated:'Mar 2026',badge:'🔥 Most Popular',benefits:['Native computer-use agents','1M+ context window','Improved reasoning efficiency','High-precision tasks']},
    {id:'gpt5-mini',icon:'⚡',name:'GPT-5.4 Mini',tag:'Fast & affordable',desc:'High-volume variant. Best value for standard tasks at scale.',ctx:'512K',speed:'~0.6s',price:'$0.40/$2/1M',updated:'Mar 2026',badge:'💰 Best Value',benefits:['Lower cost than flagship','Great for high-volume','Fast response times','Commercial licence']},
  ],
};

export const RESEARCH: ResearchItem[] = [
  {date:'Mar 26',org:'Google DeepMind',title:'Gemini 2.5 Pro achieves new SOTA on reasoning benchmarks',summary:'Scores 83.2% on AIME 2025 math competition, outperforming all prior models.'},
  {date:'Mar 22',org:'MIT CSAIL',title:'Scaling laws for multimodal models: new empirical findings',summary:'Research reveals unexpected scaling dynamics when combining vision and language.'},
  {date:'Mar 18',org:'Anthropic',title:'Constitutional AI v2: improved alignment through iterative refinement',summary:'New methodology achieves 40% reduction in harmful outputs while preserving capability.'},
];
