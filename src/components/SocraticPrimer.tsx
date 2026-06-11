import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lightbulb, ChevronDown } from 'lucide-react';

export function SocraticPrimer({ 
  question, 
  intuition, 
  onComplete 
}: { 
  question: string;
  intuition: string;
  onComplete?: () => void;
}) {
  const [isRevealed, setIsRevealed] = useState(false);

  const handleReveal = () => {
    setIsRevealed(true);
    if (onComplete) {
      setTimeout(onComplete, 800);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-24 glass p-8 md:p-12 rounded-3xl relative overflow-hidden group border border-white/5 shadow-2xl">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-50" />
      
      <div className="flex items-center gap-3 mb-6 mt-2">
        <Lightbulb className="text-amber-500 animate-pulse" size={24} />
        <span className="text-[10px] uppercase tracking-widest text-amber-500/80 font-mono">Foundational Question</span>
      </div>

      <h3 className="font-display text-3xl md:text-5xl italic mb-8 text-white leading-tight">
        {question}
      </h3>

      {!isRevealed ? (
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleReveal}
          className="flex items-center gap-3 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm font-medium tracking-wide transition-colors cursor-pointer border border-white/10"
        >
          Explore the Intuition
          <ChevronDown size={16} />
        </motion.button>
      ) : (
        <motion.div 
          initial={{ opacity: 0, height: 0, marginTop: 0 }}
          animate={{ opacity: 1, height: 'auto', marginTop: '2rem' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <div className="p-6 md:p-8 bg-blue-900/20 border border-blue-500/20 rounded-2xl relative">
            <span className="text-[10px] uppercase tracking-widest text-blue-400 font-mono mb-4 block">The First Principle</span>
            <p className="text-lg md:text-xl text-gray-300 font-light leading-relaxed">
              {intuition}
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
