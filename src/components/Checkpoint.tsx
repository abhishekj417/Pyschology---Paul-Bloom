import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, MessageSquare } from 'lucide-react';

export function Checkpoint({ 
  id,
  question, 
  context, 
  insight 
}: { 
  id: string;
  question: string;
  context: string;
  insight: string;
}) {
  const [isRevealed, setIsRevealed] = useState(false);
  const [reflection, setReflection] = useState('');

  return (
    <section id={id} className="relative z-10 py-16 px-6">
      <div className="max-w-3xl mx-auto p-8 md:p-12 glass rounded-3xl border border-blue-500/20 relative overflow-hidden group hover:border-blue-500/40 transition-colors">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-amber-500 to-transparent opacity-50" />
        
        <div className="flex items-center gap-3 mb-6">
          <MessageSquare className="text-blue-400" size={24} />
          <span className="text-[10px] uppercase tracking-widest text-blue-400 font-mono">Reflection Checkpoint</span>
        </div>

        <h3 className="font-display italic text-3xl md:text-4xl mb-4 text-white p-2">{question}</h3>
        <p className="font-light text-gray-400 mb-8 leading-relaxed px-2">{context}</p>

        {!isRevealed ? (
          <div className="space-y-4">
            <textarea 
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="Record your thoughts here..."
              className="w-full bg-[#050505] border border-white/10 rounded-xl p-4 text-gray-300 font-light focus:outline-none focus:border-blue-500/50 transition-colors resize-none min-h-[120px]"
            />
            <button 
              onClick={() => setIsRevealed(true)}
              disabled={reflection.length === 0}
              className="px-6 py-3 bg-white/10 hover:bg-blue-500/20 text-white rounded-full text-sm tracking-wide transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-white/10 hover:border-blue-500/30 cursor-pointer"
            >
              Reveal Synthesis
            </button>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-blue-900/10 border border-blue-500/20 rounded-xl"
          >
            <div className="flex items-start gap-4">
              <Sparkles className="text-amber-500 shrink-0 mt-1" size={20} />
              <div>
                <span className="text-[10px] uppercase tracking-widest text-amber-500/80 font-mono mb-2 block">Synthesis</span>
                <p className="text-gray-300 font-light leading-relaxed">{insight}</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
