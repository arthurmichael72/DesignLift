import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function BreakpointTokens({ breakpoints, theme }) {
  const [frameWidth, setFrameWidth] = useState(1440);

  const sortedBreakpoints = [...breakpoints].sort((a, b) => parseInt(a.value) - parseInt(b.value));

  const getCurrentBreakpoint = (width) => {
    return sortedBreakpoints.filter(b => parseInt(b.value) <= width).pop() || { label: 'mobile', value: '0px' };
  };

  const activeBP = getCurrentBreakpoint(frameWidth);

  return (
    <div className="space-y-16">
      <section>
        <div className="mb-12 pb-4 border-b border-slate-200 dark:border-white/5 flex items-center justify-between">
           <h2 className="text-3xl font-black text-slate-900 dark:text-white">Breakpoints</h2>
           <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Active:</span>
              <span className="px-2 py-0.5 bg-teal-500/10 border border-teal-500/20 rounded text-teal-600 dark:text-teal-400 text-[10px] font-bold uppercase">{activeBP.label} ({frameWidth}px)</span>
           </div>
        </div>

        {/* Ruler Visualization */}
        <div className="relative h-24 bg-slate-100 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-white/5 mb-20 px-8 flex items-end shadow-inner transition-colors">
           {/* Ticks */}
           <div className="absolute inset-x-8 bottom-0 flex justify-between items-end h-full pointer-events-none opacity-20">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className={`w-px ${theme === 'dark' ? 'bg-white' : 'bg-slate-900'} ${i % 5 === 0 ? 'h-6' : 'h-3'}`} />
              ))}
           </div>

           {/* Breakpoint Markers */}
           {sortedBreakpoints.map((bp, i) => {
              const pos = (parseInt(bp.value) / 1920) * 100;
              return (
                <div 
                  key={i} 
                  className="absolute bottom-0 flex flex-col items-center"
                  style={{ left: `${pos}%` }}
                >
                  <div className="w-px h-12 bg-teal-500 shadow-[0_0_8px_rgba(45,212,191,0.5)]" />
                  <div className="absolute -top-16 flex flex-col items-center whitespace-nowrap">
                    <span className="text-xs font-black text-slate-900 dark:text-white mb-1 uppercase tracking-tighter">{bp.label}</span>
                    <span className="text-[10px] font-mono text-teal-600 dark:text-teal-400 bg-white dark:bg-slate-950 px-1.5 py-0.5 rounded border border-slate-200 dark:border-white/10 shadow-sm">{bp.value}</span>
                  </div>
                </div>
              );
           })}
        </div>
      </section>

      <section>
        <div className="bg-white dark:bg-slate-900/50 rounded-3xl p-10 border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none">
           <div className="mb-10 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Canvas Simulator</h3>
                <p className="text-slate-500 text-sm">Visualize layout transitions across your design system.</p>
              </div>
              <div className="flex gap-2">
                 {[414, 768, 1024, 1440].map(w => (
                   <button 
                    key={w}
                    onClick={() => setFrameWidth(w)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-all ${frameWidth === w ? (theme === 'dark' ? 'bg-white text-slate-950 border-white' : 'bg-slate-900 text-white border-slate-900') : 'bg-slate-50 dark:bg-white/5 text-slate-400 border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10'}`}
                   >
                    {w}PX
                   </button>
                 ))}
              </div>
           </div>

           <div className="relative bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-slate-200 dark:border-white/5 overflow-hidden flex flex-col items-center py-10 transition-colors">
              <input 
                type="range" 
                min="320" 
                max="1440" 
                step="1"
                value={frameWidth}
                onChange={(e) => setFrameWidth(parseInt(e.target.value))}
                className="w-full max-w-xl mb-10 accent-teal-500 cursor-ew-resize"
              />

              <motion.div 
                animate={{ width: frameWidth }}
                className="h-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl relative flex items-center justify-center p-8 transition-all shadow-lg dark:shadow-inner"
              >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(45,212,191,0.05)_0%,_transparent_70%)]" />
                  <div className="text-center relative z-10">
                     <div className="text-4xl font-black text-slate-200 dark:text-white/20 mb-4 uppercase tracking-tighter transition-colors">{activeBP.label}</div>
                     <div className="text-[10px] font-mono text-slate-400 dark:text-slate-600">RESOLUTION: {frameWidth} x 320</div>
                  </div>
                  
                  {/* Resize Handle Handle Mockup */}
                  <div className="absolute inset-y-0 -right-2 w-4 flex flex-col items-center justify-center cursor-ew-resize">
                     <div className="w-1 h-12 bg-teal-500/30 rounded-full" />
                  </div>
              </motion.div>
           </div>
        </div>
      </section>
    </div>
  );
}
