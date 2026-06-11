import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap } from 'lucide-react';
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

export function BrainMachinery() {
  const [step, setStep] = useState(0);
  const [showTechnical, setShowTechnical] = useState(false);

  const primers = [
    {
      question: "Imagine you accidentally touch a hot stove. Where exactly do you feel the pain? Is it in your hand... or in your head?",
      intuition: "Intuitively, it feels like the pain is in your hand. But if you were given an anesthetic block that cuts off the nerve signals to your brain, your hand would still be burning, yet you would feel absolutely nothing. The entire experience of pain, along with color, sound, and thought, is constructed entirely in the dark, silent theater of your skull."
    },
    {
      question: "If you take a single gear from a clock, it doesn't know what time it is. Does a single brain cell know who you are?",
      intuition: "No single neuron can think, much like no single drop of water can make a wave. The 'mind' is not a physical object, but a pattern of interaction between 86 billion mindless cells. You are not the cells—you are the pattern in which they connect."
    }
  ];

  return (
    <section id="machinery" className="min-h-screen py-24 relative z-10 bg-transparent flex flex-col justify-center">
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
              className="grid md:grid-cols-2 gap-16 items-center"
            >
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
            <motion.p variants={itemVariants} className="text-blue-400 font-mono text-sm tracking-widest mb-4 uppercase">
              The Architecture
            </motion.p>
            <motion.h2 variants={itemVariants} className="font-display text-5xl md:text-6xl italic leading-tight theatrical-shadow mb-6">The <span className="text-blue-400">Physicalist</span> View</motion.h2>
            <motion.p variants={itemVariants} className="text-xl text-gray-400 font-light mb-8 leading-relaxed">
              For centuries, the prevailing understanding of human existence was defined by Cartesian Dualism—the idea that humans possessed an immaterial soul separate from the physical body. Modern science has shifted toward a unified, physicalist view, captured by Francis Crick in his "Astonishing Hypothesis."
            </motion.p>
            <motion.blockquote variants={itemVariants} className="border-l-2 border-amber-500/50 pl-6 my-8 italic text-lg text-gray-300">
              "The Astonishing Hypothesis is that you, your joys and your sorrows, your memories and your ambitions, your sense of personal identity and free will are in fact no more than the behavior of a vast assembly of nerve cells and their associated molecules."
            </motion.blockquote>
          </motion.div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            <ConceptCard 
              title="The Neuron" 
              desc='The fundamental unit of thought. Dendrites receive signals, the soma arithmetically combines them, and the axon transmits them via an "all-or-nothing" electrical firing mechanism.'
              icon={<Zap className="text-blue-400" />}
            />
            <ConceptCard 
              title="The Synapse" 
              desc="Neurons do not actually touch. They are separated by a tiny, infinitesimal chasm roughly one ten-thousandth of a millimeter wide, bridged by neurotransmitters delivering excitatory or inhibitory instructions."
              icon={<div className="w-6 h-6 rounded-full border-2 border-amber-500 border-dashed neural-glow" />}
            />
            <ConceptCard 
              title="Agonists & Antagonists" 
              desc="Chemical keys. Drugs like Prozac or L-DOPA act as agonists, boosting signals. Alcohol is a depressant, yet it makes people act uninhibited by first inhibiting the social brakes of the frontal lobes."
              icon={<div className="w-6 h-6 bg-blue-500/20 rounded border border-blue-500" />}
            />
          </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function ConceptCard({ title, desc, icon }: { title: string, desc: string, icon: React.ReactNode }) {
  return (
    <motion.div 
      variants={itemVariants}
      className="p-8 rounded-3xl glass hover:bg-white/5 transition-all cursor-default"
    >
      <div className="flex items-center gap-4 mb-4">
        {icon}
        <h3 className="text-2xl italic font-display">{title}</h3>
      </div>
      <p className="text-gray-400 leading-relaxed text-sm md:text-base">{desc}</p>
    </motion.div>
  );
}
