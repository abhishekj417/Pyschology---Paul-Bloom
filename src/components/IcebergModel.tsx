import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Shield, MessageSquareWarning } from 'lucide-react';
import { SocraticPrimer } from './SocraticPrimer';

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

export function IcebergModel() {
  const [step, setStep] = useState(0);
  const [showTechnical, setShowTechnical] = useState(false);

  const primers = [
    {
      question: "Have you ever aggressively promised you'd never do something, only to do exactly that thing hours later?",
      intuition: "We usually believe our minds are singular: an 'I' that decides what we want and then acts. But what if we are actually multiple competing agents locked in a boardroom? One agent wants the forbidden object, one wants the social approval of abstaining, and 'you' are just the stressed CEO trying to keep the company from collapsing under the tension."
    },
    {
      question: "Have you ever felt an intense, irrational anger at a stranger for a minor flaw?",
      intuition: "We often despise in others the traits we subconsciously fear in ourselves. Rather than confronting our own buried insecurities, we project them outward so we can safely attack them in someone else. The Ego uses the external world as a mirror for its inner conflicts."
    }
  ];

  return (
    <section id="iceberg" className="py-24 bg-transparent text-white relative z-10 flex flex-col items-center justify-center min-h-screen">
      <div className="max-w-6xl mx-auto px-6 w-full">
        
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
               className="grid lg:grid-cols-2 gap-16 items-start"
            >
              <motion.div
                 variants={containerVariants}
                 initial="hidden"
                 animate="visible"
              >
                <motion.h2 variants={itemVariants} className="font-display text-5xl md:text-6xl italic leading-tight theatrical-shadow mb-6 text-amber-500">The Divided Mind</motion.h2>
                <motion.p variants={itemVariants} className="text-xl text-gray-400 mb-12 font-light">
                  Freud's "hydraulic" theory of the mind suggests our personality is the byproduct of a violent, internal conflict between three distinct, irrational actors:
                </motion.p>
                
                <div className="space-y-4">
                  <StructureCard 
                    title="Super-Ego"
                    desc='Often mistaken for a wise moral guide, it is actually an equally "stupid" internalizing of parental and societal shame—a screaming voice demanding purity.'
                    color="border-blue-500/30 bg-blue-500/10 text-blue-100"
                  />
                  <StructureCard 
                    title="Ego"
                    desc='The strained mediator operating on the "Reality Principle." It navigates reality while managing the "leaks" from the conflicting forces above and below.'
                    color="border-white/20 glass text-white"
                  />
                  <StructureCard 
                    title="Id"
                    desc='The primal factory. Outrageously stupid, blind, animalistic drives seeking immediate gratification through the "Pleasure Principle."'
                    color="border-amber-500/30 bg-amber-500/10 text-amber-100"
                  />
                </div>
              </motion.div>

              <motion.div 
                 variants={containerVariants}
                 initial="hidden"
                 animate="visible"
                 className="space-y-8"
              >
                <motion.div variants={itemVariants} className="p-8 glass rounded-3xl neural-glow">
                  <h3 className="font-display italic text-3xl mb-4 flex items-center gap-3 text-white">
                    <MessageSquareWarning className="text-blue-400" />
                    Slips & Summaries
                  </h3>
                  <p className="text-gray-400 mb-6 font-light leading-relaxed">
                    When the pressure of the Id's forbidden desires becomes too great, the Ego fails. The unconscious leaks through dreams, jokes, and "Freudian slips" as windows into our hidden desires.
                  </p>

                  <div className="my-8">
                    <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-3 ml-1 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>
                      Hover to psychoanalyze
                    </div>
                    <InteractiveSlip 
                      conscious="I'm delighted you could make it, I completely forgot to invite you!" 
                      unconscious="I explicitly did not want you here." 
                    />
                    <InteractiveSlip 
                      conscious="We should definitely catch up sometime soon." 
                      unconscious="I hope I never see you again." 
                    />
                  </div>

                  <div className="bg-[#050505] p-6 rounded-2xl text-sm font-mono text-amber-500/80 border border-amber-500/20">
                    <span className="text-blue-400 block mb-2">// The "List Ten Reasons" Paradox</span>
                    Asking people to list 10 reasons why they love their partner decreases satisfaction. Why? Because the heart's true reasons are unconscious. When forced to rationalize and inevitably struggling, the mind makes a faulty deduction: "This is hard, so I must not actually like them."
                  </div>
                </motion.div>
                
                <motion.div variants={itemVariants} className="p-8 border-2 border-dashed border-white/20 rounded-3xl bg-white/5">
                  <h3 className="font-display italic text-3xl mb-4 flex items-center gap-3 text-white">
                    <Shield className="text-amber-500" />
                    Defense Mechanisms
                  </h3>
                  <p className="text-gray-400 font-light leading-relaxed">
                    To protect against anxiety, the Ego deploys defenses: Repression, Displacement (kicking the dog instead of the boss), and Projection (hating someone because they reflect your own buried flaws).
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        
      </div>
    </section>
  );
}

function StructureCard({ title, desc, color }: { title: string, desc: string, color: string }) {
  return (
    <motion.div
      variants={itemVariants}
      className={`p-6 border rounded-2xl ${color}`}
    >
      <h4 className="italic text-2xl font-display mb-2">{title}</h4>
      <p className="opacity-80 font-light">{desc}</p>
    </motion.div>
  );
}

function InteractiveSlip({ conscious, unconscious }: { conscious: string, unconscious: string }) {
  return (
    <div className="relative group cursor-crosshair w-full overflow-hidden rounded-xl border border-white/10 bg-[#050505] mb-3">
       {/* Conscious State */}
       <div className="p-4 transition-all duration-500 group-hover:opacity-0 group-hover:-translate-y-4">
         <span className="text-[10px] uppercase tracking-widest text-blue-400/50 mb-2 block font-mono">Conscious Utterance</span>
         <span className="text-gray-300 font-serif italic text-lg leading-snug block">"{conscious}"</span>
       </div>
       
       {/* Unconscious State */}
       <div className="absolute inset-0 p-4 transition-all duration-500 opacity-0 translate-y-4 flex flex-col justify-center bg-amber-500/10 group-hover:opacity-100 group-hover:translate-y-0">
         <span className="text-[10px] uppercase tracking-widest text-amber-500/50 mb-2 block font-mono">Unconscious Motive</span>
         <span className="text-amber-400 font-serif italic text-lg shadow-amber-500/50 leading-snug block">"{unconscious}"</span>
       </div>
    </div>
  );
}
