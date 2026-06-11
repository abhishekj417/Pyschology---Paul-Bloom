import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Share2, Layers, Info } from 'lucide-react';

function DiagramDetail({ title, desc, textColor, borderColor }: { key?: React.Key, title: string, desc: string, textColor: string, borderColor: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`glass rounded-3xl p-8 border-l-4 ${borderColor}`}
    >
      <div className="flex items-center gap-3 mb-4">
        <Info className={textColor} size={24} />
        <h4 className={`font-display italic text-3xl ${textColor}`}>{title}</h4>
      </div>
      <p className="font-light text-gray-300 leading-relaxed text-lg">{desc}</p>
    </motion.div>
  );
}

type DiagramNode = {
  title: string;
  desc: string;
  textColor: string;
  borderColor: string;
};

type DiagramContent = Record<string, DiagramNode>;

function NeuronDiagram({ content }: { content: DiagramContent }) {
  const [activeNode, setActiveNode] = useState<string>('dendrite');

  const activeContent = content[activeNode];

  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 h-full items-center">
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center relative p-4">
           {/* Abstract SVG Diagram for Neuron */}
           <div className="w-full max-w-lg aspect-square relative group">
             <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-[0_0_20px_rgba(59,130,246,0.3)]">
               <defs>
                 <linearGradient id="axonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                   <stop offset="0%" stopColor="#3b82f6" />
                   <stop offset="100%" stopColor="#f59e0b" />
                 </linearGradient>
               </defs>
               
               {/* Dendrites */}
               <g className={`transition-all duration-300 ${activeNode === 'dendrite' ? 'opacity-100' : 'opacity-40'}`}>
                 <path d="M110,200 L40,130 M110,200 L40,270 M110,200 L30,200 M110,200 L60,100 M110,200 L60,300" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
                 <circle cx="40" cy="130" r="3" fill="#60a5fa" />
                 <circle cx="40" cy="270" r="3" fill="#60a5fa" />
                 <circle cx="30" cy="200" r="3" fill="#60a5fa" />
               </g>

               {/* Soma */}
               <g className={`transition-all duration-300 ${activeNode === 'soma' ? 'opacity-100' : 'opacity-40'}`}>
                 <circle cx="130" cy="200" r="45" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" strokeWidth="2" />
                 <circle cx="130" cy="200" r="15" fill="#3b82f6" className={activeNode === 'soma' ? 'animate-pulse' : ''} />
               </g>
               
               {/* Axon */}
               <g className={`transition-all duration-300 ${activeNode === 'axon' ? 'opacity-100' : 'opacity-40'}`}>
                 <line x1="175" y1="200" x2="330" y2="200" stroke="url(#axonGrad)" strokeWidth="6" strokeDasharray="12 6" />
                 <rect x="200" y="193" width="30" height="14" rx="4" fill="rgba(255,255,255,0.2)" stroke="#fff" strokeWidth="1" />
                 <rect x="240" y="193" width="30" height="14" rx="4" fill="rgba(255,255,255,0.2)" stroke="#fff" strokeWidth="1" />
                 <rect x="280" y="193" width="30" height="14" rx="4" fill="rgba(255,255,255,0.2)" stroke="#fff" strokeWidth="1" />
               </g>
               
               {/* Synapse */}
               <g className={`transition-all duration-300 ${activeNode === 'synapse' ? 'opacity-100' : 'opacity-40'}`}>
                 <circle cx="350" cy="200" r="24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
                 <circle cx="350" cy="200" r="8" fill="#f59e0b" />
                 <circle cx="370" cy="185" r="2" fill="#f59e0b" className={activeNode === 'synapse' ? 'animate-ping' : ''} />
                 <circle cx="375" cy="200" r="2" fill="#f59e0b" className={activeNode === 'synapse' ? 'animate-ping' : ''} style={{ animationDelay: '0.3s' }} />
                 <circle cx="370" cy="215" r="2" fill="#f59e0b" className={activeNode === 'synapse' ? 'animate-ping' : ''} style={{ animationDelay: '0.6s' }} />
               </g>

               {/* Hitboxes */}
               <circle cx="70" cy="200" r="60" fill="transparent" className="cursor-pointer" onClick={() => setActiveNode('dendrite')} />
               <circle cx="130" cy="200" r="45" fill="transparent" className="cursor-pointer" onClick={() => setActiveNode('soma')} />
               <rect x="180" y="170" width="140" height="60" fill="transparent" className="cursor-pointer" onClick={() => setActiveNode('axon')} />
               <circle cx="350" cy="200" r="40" fill="transparent" className="cursor-pointer" onClick={() => setActiveNode('synapse')} />
             </svg>

             {/* Floating Labels */}
             <div className={`absolute top-[20%] left-[10%] text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded pointer-events-none transition-colors ${activeNode === 'dendrite' ? 'bg-blue-500 text-white' : 'text-blue-300 bg-black/40'}`}>Dendrites</div>
             <div className={`absolute bottom-[20%] left-[28%] text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded pointer-events-none transition-colors ${activeNode === 'soma' ? 'bg-white text-black' : 'text-white bg-black/40'}`}>Soma</div>
             <div className={`absolute top-[20%] right-[30%] text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded pointer-events-none transition-colors ${activeNode === 'axon' ? 'bg-blue-300 text-black' : 'text-white/50 bg-black/40'}`}>Axon</div>
             <div className={`absolute bottom-[20%] right-[5%] text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded pointer-events-none transition-colors ${activeNode === 'synapse' ? 'bg-amber-500 text-black' : 'text-amber-500 bg-black/40'}`}>Synapse</div>
           </div>
           <div className="mt-4 text-xs font-mono text-gray-500 tracking-widest uppercase animate-pulse">Click diagram elements to explore</div>
      </div>
      <div className="w-full lg:w-1/2 flex flex-col justify-center min-h-[250px]">
        <AnimatePresence mode="wait">
          {activeContent && (
            <DiagramDetail 
              key={activeNode}
              title={activeContent.title}
              desc={activeContent.desc}
              textColor={activeContent.textColor}
              borderColor={activeContent.borderColor}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function IcebergDiagram({ content }: { content: DiagramContent }) {
  const [activeNode, setActiveNode] = useState<string>('ego');

  const activeContent = content[activeNode];

  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 h-full items-center">
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center relative p-4">
           <div className="w-full max-w-sm aspect-square relative border border-white/10 rounded-full overflow-hidden bg-[#050505]">
             <svg viewBox="0 0 400 400" className="w-full h-full">
               <rect x="0" y="160" width="400" height="240" fill="rgba(59,130,246,0.15)" />
               <line x1="0" y1="160" x2="400" y2="160" stroke="#3b82f6" strokeWidth="2" opacity="0.8" strokeDasharray="8 4" />
               
               <g className={`transition-all duration-300 ${activeNode === 'ego' ? 'opacity-100' : 'opacity-40'}`}>
                 <path d="M120,160 L180,60 L240,160 Z" fill="url(#iceWhite)" />
               </g>
               
               <g className={`transition-all duration-300 ${activeNode === 'superego' ? 'opacity-100' : 'opacity-40'}`}>
                 <path d="M120,160 L240,160 L280,240 L100,240 Z" fill="url(#iceDark1)" opacity="0.8" />
               </g>

               <g className={`transition-all duration-300 ${activeNode === 'id' ? 'opacity-100' : 'opacity-40'}`}>
                 <path d="M100,240 L280,240 L320,340 L80,340 Z" fill="url(#iceDark2)" opacity="0.9" />
               </g>
               
               <defs>
                 <linearGradient id="iceWhite" x1="0%" y1="0%" x2="0%" y2="100%">
                   <stop offset="0%" stopColor="#ffffff" />
                   <stop offset="100%" stopColor="#e2e8f0" />
                 </linearGradient>
                 <linearGradient id="iceDark1" x1="0%" y1="0%" x2="0%" y2="100%">
                   <stop offset="0%" stopColor="#94a3b8" />
                   <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.5" />
                 </linearGradient>
                 <linearGradient id="iceDark2" x1="0%" y1="0%" x2="0%" y2="100%">
                   <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                   <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.3" />
                 </linearGradient>
               </defs>

               {/* Hitboxes */}
               <path d="M100,50 L300,50 L300,160 L100,160 Z" fill="transparent" className="cursor-pointer" onClick={() => setActiveNode('ego')} />
               <path d="M0,160 L400,160 L400,240 L0,240 Z" fill="transparent" className="cursor-pointer" onClick={() => setActiveNode('superego')} />
               <path d="M0,240 L400,240 L400,400 L0,400 Z" fill="transparent" className="cursor-pointer" onClick={() => setActiveNode('id')} />
             </svg>
             
             <div className={`absolute top-[20%] left-1/2 -translate-x-1/2 text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-1 rounded pointer-events-none transition-colors ${activeNode === 'ego' ? 'bg-slate-800 text-white' : 'text-slate-800 bg-white/80'}`}>Ego</div>
             <div className={`absolute top-[48%] left-1/2 -translate-x-1/2 text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded pointer-events-none border transition-colors ${activeNode === 'superego' ? 'bg-blue-400 text-black border-blue-400' : 'text-blue-300 bg-black/60 border-blue-500/30'}`}>Superego</div>
             <div className={`absolute bottom-[20%] left-1/2 -translate-x-1/2 text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded pointer-events-none border transition-colors ${activeNode === 'id' ? 'bg-amber-500 text-black border-amber-500' : 'text-amber-500 bg-black/60 border-amber-500/30'}`}>Id</div>
           </div>
           <div className="mt-4 text-xs font-mono text-gray-500 tracking-widest uppercase animate-pulse">Click diagram regions to explore</div>
      </div>
      <div className="w-full lg:w-1/2 flex flex-col justify-center min-h-[250px]">
        <AnimatePresence mode="wait">
          {activeContent && (
            <DiagramDetail 
              key={activeNode}
              title={activeContent.title}
              desc={activeContent.desc}
              textColor={activeContent.textColor}
              borderColor={activeContent.borderColor}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const diagrams = [
  {
    id: 'neuron',
    title: 'The Neural Machinery',
    subtitle: 'The fundamental unit of thought',
    icon: <Share2 size={18} />,
    Content: NeuronDiagram,
    data: {
      dendrite: {
        title: "Dendrites (Input)",
        desc: "Tree-like 'tentacles' extending from the cell body that receive neurotransmitters from neighboring neurons. They act as the primary antennas for electrical signaling.",
        textColor: "text-blue-400",
        borderColor: "border-blue-400"
      },
      soma: {
        title: "Soma (Cell Body)",
        desc: "The central engine. It acts as a calculator, arithmetically combining incoming excitatory (+) and inhibitory (-) signals.",
        textColor: "text-white",
        borderColor: "border-white/50"
      },
      axon: {
        title: "Axon (Output)",
        desc: "A wire-like extension that transmits the all-or-nothing electrical signal. Often coated in myelin sheath for insulation and speed.",
        textColor: "text-blue-200",
        borderColor: "border-blue-200"
      },
      synapse: {
        title: "The Synaptic Cleft",
        desc: "The microscopic gap where electrical signals convert into chemical messages to bridge the void to the next cell. This is where psychopharmacological drugs operate.",
        textColor: "text-amber-500",
        borderColor: "border-amber-500"
      }
    }
  },
  {
    id: 'iceberg',
    title: 'The Freudian Iceberg',
    subtitle: 'The topography of the mind',
    icon: <Layers size={18} />,
    Content: IcebergDiagram,
    data: {
      ego: {
        title: "Ego (Conscious)",
        desc: "The small visible tip navigating the external world. It operates on the 'Reality Principle,' desperately trying to keep balance.",
        textColor: "text-white",
        borderColor: "border-white/50"
      },
      superego: {
        title: "Superego (Preconscious)",
        desc: "Lurking just below the surface. The internalized societal rules—a rigid, irrational enforcer of morality, demanding purity.",
        textColor: "text-blue-400",
        borderColor: "border-blue-400"
      },
      id: {
        title: "Id (Deep Unconscious)",
        desc: "The massive, hidden foundation. Blind, animalistic drives operating on the 'Pleasure Principle,' seeking immediate gratification.",
        textColor: "text-amber-500",
        borderColor: "border-amber-500"
      }
    }
  }
];

export function DiagramViewer({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const activeDiagram = diagrams[activeTab];
  const ActiveContentComponent = activeDiagram.Content;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 md:p-8"
        >
           <motion.div 
             initial={{ scale: 0.95, opacity: 0, y: 20 }}
             animate={{ scale: 1, opacity: 1, y: 0 }}
             exit={{ scale: 0.95, opacity: 0, y: 20 }}
             className="w-full max-w-6xl h-[95vh] md:h-[85vh] bg-[#0A0A0A] border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden relative"
           >
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 border-b border-white/5 gap-4">
                <div className="flex items-center gap-2 md:gap-4 overflow-x-auto max-w-full pb-2 md:pb-0">
                  {diagrams.map((d, i) => (
                    <button 
                      key={d.id}
                      onClick={() => setActiveTab(i)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all text-xs md:text-sm font-mono tracking-widest uppercase whitespace-nowrap ${activeTab === i ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}
                    >
                      {d.icon}
                      {d.title}
                    </button>
                  ))}
                </div>
                <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors shrink-0 absolute top-6 right-6 sm:relative sm:top-auto sm:right-auto">
                  <X />
                </button>
              </div>
              
              {/* Content area */}
              <div className="flex-1 overflow-y-auto p-6 md:p-12 relative bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/5 via-[#0A0A0A] to-[#0A0A0A]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="h-full"
                  >
                    <div className="mb-8 md:mb-12">
                       <h3 className="text-4xl md:text-5xl font-display italic text-white mb-2">{diagrams[activeTab].title}</h3>
                       <p className="text-blue-400 font-mono text-sm tracking-widest uppercase">{diagrams[activeTab].subtitle}</p>
                    </div>
                    <ActiveContentComponent content={activeDiagram.data} />
                  </motion.div>
                </AnimatePresence>
              </div>
           </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
