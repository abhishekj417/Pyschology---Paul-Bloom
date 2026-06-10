import React from 'react';
import { motion } from 'motion/react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export function HardProblem() {
  return (
    <section id="hard-problem" className="py-32 relative overflow-hidden bg-transparent z-10 flex items-center min-h-[80vh]">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="glass p-16 rounded-3xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none" />
          <motion.h2 variants={itemVariants} className="font-display text-5xl md:text-6xl italic leading-tight theatrical-shadow mb-8 relative z-10">
            The <span className="text-amber-500">Hard Problem</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed mb-8 relative z-10 max-w-2xl mx-auto">
            If we are just biological machines—sodium and potassium flowing across membranes—where does the <span className="text-blue-400 italic font-medium">feeling</span> come from? How does the physical "irritation" of nervous tissue give rise to the subjective "feel" of a sunset, or the joy of a child?
          </motion.p>
          <motion.blockquote variants={itemVariants} className="border-l-2 border-blue-500/50 pl-6 my-8 italic text-lg text-gray-300 relative z-10 text-left max-w-xl mx-auto">
            "How it is that anything so remarkable as a state of consciousness comes about as a result of irritating nervous tissue, is just as unaccountable as the appearance of the Djinn when Aladdin rubs his lamp." <br/>— <span className="text-sm font-sans not-italic text-gray-500 mt-2 block">Thomas Huxley</span>
          </motion.blockquote>
          
          <motion.div variants={itemVariants} className="inline-block mt-4 border border-blue-500/30 bg-blue-500/10 text-blue-400 px-6 py-3 rounded-full font-mono text-sm uppercase tracking-widest relative z-10 neural-glow">
            Subjectivity remains a mystery
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
