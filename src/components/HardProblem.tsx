import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SocraticPrimer } from './SocraticPrimer';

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
  const [step, setStep] = useState(0);
  const [showTechnical, setShowTechnical] = useState(false);

  const primers = [
    {
      question: "Imagine we build a highly advanced robot perfectly capable of pulling its hand away from a hot stove. Did the robot actually feel the heat?",
      intuition: "We usually assume the robot just processed inputs and executed outputs, feeling nothing on the inside. But if your brain is also just a biological machine processing inputs—electrical signals—why doesn't it just process information 'in the dark'? Why is there a 'you' experiencing what it's like to be alive?"
    },
    {
      question: "Can you explain the color red to someone born blind using only physics and math?",
      intuition: "You can fully describe the wavelength of light (700 nanometers), the anatomy of the retina, and the electrical signals in the optic nerve. But none of that math explains the 'experience' of redness. Physics describes the structure, but misses the subjective 'feeling' entirely."
    }
  ];

  return (
    <section id="hard-problem" className="py-32 relative overflow-hidden bg-transparent z-10 flex flex-col items-center min-h-screen justify-center">
      <div className="max-w-4xl mx-auto px-6 text-center w-full relative z-10">
        
        {primers.map((p, i) => (
          i <= step && (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <SocraticPrimer 
                question={p.question}
                intuition={p.intuition}
                onComplete={() => {
                  if (i === primers.length - 1) {
                    setShowTechnical(true);
                  } else if (i === step) {
                    setStep(step + 1);
                  }
                }}
              />
            </motion.div>
          )
        ))}

        <AnimatePresence>
          {showTechnical && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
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
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
