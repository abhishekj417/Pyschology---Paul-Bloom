import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export function Hero({ onOpenDiagrams }: { onOpenDiagrams?: () => void }) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center"
      >
        <motion.p
          variants={itemVariants}
          className="text-blue-400 font-mono text-sm tracking-widest mb-4 uppercase"
        >
          PART I: THE MACHINERY
        </motion.p>
        
        <motion.h1 
          variants={itemVariants}
          className="font-display text-6xl md:text-8xl italic leading-tight theatrical-shadow mb-8"
        >
          What are we <br/><span className="text-amber-500">made of?</span>
        </motion.h1>
        
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto font-light mb-12"
        >
          A journey from the physical machinery of the brain to the hidden depths of human motivation.
        </motion.p>
        
        <motion.div
           variants={itemVariants}
           className="mt-4 flex flex-col sm:flex-row gap-6"
        >
          <button 
            onClick={() => document.getElementById('machinery')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-blue-500 hover:text-white transition-all cursor-pointer"
          >
            Continue Scroll
          </button>
          <button 
            onClick={onOpenDiagrams}
            className="px-8 py-3 border border-white/20 rounded-full hover:bg-white/10 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            Explore Diagrams <ArrowDown size={16} />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
