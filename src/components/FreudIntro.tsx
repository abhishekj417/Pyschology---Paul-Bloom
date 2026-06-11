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

export function FreudIntro() {
  const [showTechnical, setShowTechnical] = useState(false);

  return (
    <section id="freud" className="min-h-screen flex flex-col justify-center py-24 bg-transparent text-white relative z-10">
      <div className="max-w-5xl mx-auto px-6 w-full">
        
        <SocraticPrimer 
          question="Have you ever vividly remembered 'reasons' for a decision, only to realize later your logic was totally made up to justify a gut feeling?"
          intuition="Think about walking into a room and instantly disliking someone before they even speak. You didn't consciously think through their micro-expressions or body language. Another part of your brain did the math in the shadows, and just handed 'you' the final feeling. You then invent reasons to justify an operation you were completely blind to."
          onComplete={() => setShowTechnical(true)}
        />

        <AnimatePresence>
          {showTechnical && (
            <motion.div
               initial={{ opacity: 0, y: 40 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="text-center"
            >
              <motion.div variants={itemVariants} className="text-blue-400 font-mono text-sm tracking-widest uppercase mb-8">
                PART II: THE PSYCHOLOGICAL TURN
              </motion.div>
              <motion.h2 variants={itemVariants} className="font-display text-6xl md:text-8xl italic leading-tight theatrical-shadow mb-8">
                Not masters of our <br/><span className="text-amber-500">own house.</span>
              </motion.h2>
              <motion.div variants={containerVariants} className="max-w-3xl mx-auto text-xl md:text-2xl text-gray-400 font-light leading-relaxed space-y-6 text-left p-12 glass rounded-3xl mt-16 neural-glow">
                <motion.p variants={itemVariants}>
                  There is a particular, jarring species of vertigo that occurs when we realize we are not the masters of our own house. Even if biology explains the hardware, the software is clouded in shadow.
                </motion.p>
                <motion.p variants={itemVariants}>
                  Freud shattered the Enlightenment illusion that humans are deeply rational creatures fully aware of their own motives. He did not merely propose a clinical method; he offered a grand theory unifying the nursery and the battlefield, arguing that our conscious self is merely a small, stressed mediator sitting between deeper, louder forces.
                </motion.p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
