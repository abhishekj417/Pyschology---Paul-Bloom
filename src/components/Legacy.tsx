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

export function Legacy() {
  const [step, setStep] = useState(0);
  const [showTechnical, setShowTechnical] = useState(false);

  const primers = [
    {
      question: "Is it possible for an idea to be completely unscientific, yet entirely true?",
      intuition: "Strict science demands predictability and falsifiability. Freud offered neither. You can't put the 'Id' in a test tube. Yet, anyone who has ever sabotaged a perfectly good relationship out of nowhere intuitively knows that invisible, irrational forces act upon them. Sometimes the poetry of the mind is more accurate than the math."
    },
    {
      question: "Why do we still talk about 'bottling up' our emotions, or 'venting' our anger, as if the mind is a steam engine?",
      intuition: "Because Freud’s 'hydraulic' model of the mind—where pressure builds and must be released—feels undeniably true to the human experience. Even if neuroscience maps synapses instead of steam valves, Freud gave us the perfect vocabulary to describe what it actually feels like to be human."
    }
  ];

  return (
    <section id="legacy" className="py-32 bg-transparent text-white border-t border-white/10 relative z-10 flex flex-col justify-center min-h-screen">
      <div className="max-w-4xl mx-auto px-6 text-center w-full">
        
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
             >
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.h2 variants={itemVariants} className="font-display text-5xl md:text-7xl italic leading-tight theatrical-shadow mb-16 text-white pt-12">
                  The <span className="text-blue-400">Dual</span> Legacy
                </motion.h2>
                
                <motion.div variants={containerVariants} className="grid md:grid-cols-2 gap-12 text-left mb-16">
                  <motion.div variants={itemVariants} className="p-8 glass rounded-3xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/20 rounded-full blur-[50px] -mt-10 -mr-10"></div>
                    <h3 className="font-display italic text-3xl mb-4 text-amber-500 border-b border-white/10 pb-4">Victim of His Own Success</h3>
                    <p className="text-gray-400 font-light leading-relaxed">
                      Freud reshaped how humanity views itself. Concepts that once felt like radical heresy—defense mechanisms, unconscious motivation—have transitioned from theory to common sense. We use his vocabulary without even realizing we are citing a 19th-century Viennese doctor.
                    </p>
                  </motion.div>
                  <motion.div variants={itemVariants} className="p-8 glass rounded-3xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-[50px] -mt-10 -mr-10"></div>
                    <h3 className="font-display italic text-3xl mb-4 border-b border-white/10 pb-4 text-blue-400">The Scientific Critique</h3>
                    <p className="text-gray-400 font-light leading-relaxed">
                      Yet, modern science often rejects him. Karl Popper critiqued psychoanalysis for being "unfalsifiable"—so flexible it could explain any behavior in retrospect. The Einstein snub remains legendary: he dismissed Freud as "just a psychologist" untouched by true scientific rigor.
                    </p>
                  </motion.div>
                </motion.div>
                
                <motion.div variants={itemVariants} className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent w-full my-16" />
                
                <motion.p variants={itemVariants} className="text-xl md:text-3xl font-light text-gray-300 max-w-3xl mx-auto leading-relaxed border-l-4 border-amber-500 pl-8 text-left italic">
                  "We are biological circuitry firing chemical signals across synapses, haunted by invisible motives and desires we cannot explicitly name."
                </motion.p>
                
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        
      </div>
    </section>
  );
}
