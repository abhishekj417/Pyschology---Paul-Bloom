import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Brain, Layers, Zap, Info, ArrowDown } from 'lucide-react';

const navItems = [
  { id: 'hero', label: 'Origin' },
  { id: 'machinery', label: 'Machinery' },
  { id: 'hard-problem', label: 'The Hard Problem' },
  { id: 'checkpoint-1', label: 'Reflection I' },
  { id: 'freud', label: 'The Unconscious' },
  { id: 'iceberg', label: 'Inner Conflict' },
  { id: 'checkpoint-2', label: 'Reflection II' },
  { id: 'legacy', label: 'Legacy' }
];

export function Navigation() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      let current = sections[0]?.id || 'hero';
      for (const section of sections) {
        if (section && section.offsetTop <= scrollPosition) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeIndex = navItems.findIndex(i => i.id === activeSection);
  const activeLabel = navItems[activeIndex]?.label || 'Origin';

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-white origin-left z-50 opacity-20"
        style={{ scaleX }}
      />
      <nav className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center">
        <div className="flex flex-col items-center gap-1">
          {navItems.map((item, i) => {
            const isActive = i <= activeIndex;
            const isLast = i === navItems.length - 1;
            return (
              <React.Fragment key={item.id}>
                <a href={`#${item.id}`} className="group relative">
                  <div className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${isActive ? 'bg-blue-500 border-blue-500 shadow-[0_0_15px_#3b82f6]' : 'border-blue-500/40 hover:border-blue-500'}`} />
                  <div className={`absolute left-6 top-1/2 -translate-y-1/2 text-[10px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap ${isActive ? 'text-blue-400' : 'text-gray-500'}`}>
                    {item.label}
                  </div>
                </a>
                {!isLast && (
                  <div className={`w-0.5 h-10 transition-colors duration-300 ml-[1px] ${i < activeIndex ? 'bg-blue-500' : 'bg-blue-500/20'}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>
        <div className="mt-8 text-[10px] uppercase tracking-[0.3em] opacity-40 [writing-mode:vertical-rl] rotate-180">
          Chapter {String(activeIndex + 1).padStart(2, '0')}: {activeLabel}
        </div>
      </nav>
    </>
  );
}
