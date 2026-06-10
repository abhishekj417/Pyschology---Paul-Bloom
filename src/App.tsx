import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { BrainMachinery } from './components/BrainMachinery';
import { HardProblem } from './components/HardProblem';
import { FreudIntro } from './components/FreudIntro';
import { IcebergModel } from './components/IcebergModel';
import { Legacy } from './components/Legacy';
import { DiagramViewer } from './components/DiagramViewer';
import { Checkpoint } from './components/Checkpoint';

export default function App() {
  const [isDiagramOpen, setIsDiagramOpen] = useState(false);

  return (
    <div className="bg-[#050505] min-h-screen selection:bg-zinc-800 selection:text-white text-white font-sans overflow-hidden flex flex-col relative w-full">
      
      {/* Background Atmospheric Elements */}
      <div className="fixed top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none z-0">
        <div className="absolute top-1/4 right-10 w-[400px] h-[400px] bg-blue-600 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-20 w-[300px] h-[300px] bg-amber-600 rounded-full blur-[100px]"></div>
      </div>

      <div className="flex-1 overflow-x-hidden pb-32">
        <Navigation />
        <Hero onOpenDiagrams={() => setIsDiagramOpen(true)} />
        <BrainMachinery />
        <HardProblem />
        
        <Checkpoint 
          id="checkpoint-1"
          question="If we are just biology, what happens to free will?"
          context="Before we transition to the shadow side of the mind, consider Francis Crick's Astonishing Hypothesis. If your identity is no more than the behavior of a vast assembly of nerve cells, where does responsibility lie?"
          insight="This tension forms the crux of the modern humanist dilemma. We can either reject the mechanistic science, reject the values of intrinsic meaning, or attempt to reconcile them. The biological view perfectly explains the hardware, but completely fails to explain the subjective 'feeling' of making a choice."
        />

        <FreudIntro />
        <IcebergModel />

        <Checkpoint 
          id="checkpoint-2"
          question="What is wanting this through you?"
          context="Freud suggests the conscious self is a stressed mediator sitting between deeper forces. Think of a recent moment you acted completely irrationally. If it wasn't 'you' deciding, what structural element (Id or Superego) was speaking?"
          insight="The 'dynamic unconscious' implies that we constantly perform false attribution. We rationalize our desires after the fact because the heart's true reasons are hidden. The most profound realization is accepting that we are often oblivious to the factors driving our own prejudices and passions."
        />

        <Legacy />
      </div>

      {/* Bottom Global Metadata Bar */}
      <footer className="h-20 border-t border-white/5 bg-[#050505] flex items-center px-12 justify-between fixed bottom-0 left-0 right-0 z-50">
        <div className="hidden md:flex gap-8 items-center text-[11px] uppercase tracking-[0.2em] text-gray-500">
          <span>01. The Physicalist View</span>
          <span className="opacity-20">/</span>
          <span>02. The Psychological Turn</span>
          <span className="opacity-20">/</span>
          <span className="text-white">03. The Divided Mind</span>
        </div>
        <div className="flex gap-4 ml-auto">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center cursor-pointer hover:bg-white/5 transition-colors">
            ↑
          </button>
        </div>
      </footer>

      <DiagramViewer isOpen={isDiagramOpen} onClose={() => setIsDiagramOpen(false)} />
    </div>
  );
}


