import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export default function TypographyTokens({ typography, theme }) {
  const [previewText, setPreviewText] = useState('The quick brown fox jumps over the lazy dog');
  const { families, scale } = typography;

  // Attempt to load Google Fonts
  useEffect(() => {
    const fontNames = families.map(f => f.value.split(',')[0].trim());
    if (fontNames.length === 0) return;

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    const query = fontNames.map(name => name.replace(/ /g, '+')).join('|');
    link.href = `https://fonts.googleapis.com/css2?family=${query}:wght@400;500;600;700&display=swap`;
    
    document.head.appendChild(link);
    return () => {
      if (document.head.contains(link)) {
        document.head.removeChild(link);
      }
    };
  }, [families]);

  return (
    <div className="space-y-16">
      <section>
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200 dark:border-white/5">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Font Families</h2>
          <div className="flex items-center gap-3">
             <span className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Preview:</span>
             <input 
              type="text" 
              value={previewText}
              onChange={(e) => setPreviewText(e.target.value)}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-lg px-3 py-1 text-xs text-teal-600 dark:text-teal-400 focus:outline-none focus:border-teal-500 w-48 transition-all"
             />
          </div>
        </div>

        <div className="space-y-8">
          {families.map((family, i) => (
            <div key={i} className="group p-6 rounded-3xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 transition-all shadow-sm dark:shadow-none">
              <div className="flex items-center justify-between mb-4">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Family</span>
                  <span className="text-sm font-mono text-teal-600 dark:text-teal-400">{family.value}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1 block">Usage</span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-tighter">Seen {family.count} times</span>
                </div>
              </div>
              <div 
                className="text-4xl text-slate-900 dark:text-white leading-tight overflow-hidden break-words"
                style={{ fontFamily: family.value }}
              >
                {previewText}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-10 pb-4 border-b border-slate-200 dark:border-white/5">
           <h2 className="text-3xl font-black text-slate-900 dark:text-white">Type Scale</h2>
        </div>
        
        <div className="space-y-2">
          {scale.map((step, i) => (
            <div key={i} className="group flex flex-col md:flex-row md:items-center gap-4 py-8 border-b border-slate-200 dark:border-white/5 last:border-0">
               <div className="w-24 flex-shrink-0">
                  <div className="text-[10px] font-bold text-slate-400 dark:text-slate-600 uppercase tracking-widest mb-1">Step {i + 1}</div>
                  <div className="text-xs font-mono text-teal-600 dark:text-teal-500/80">{parseInt(step.fontSize) > 32 ? 'Display' : parseInt(step.fontSize) > 18 ? 'Heading' : 'Body'}</div>
               </div>
               
               <div className="flex-1 min-w-0">
                  <div 
                    className="text-slate-900 dark:text-white truncate"
                    style={{ 
                      fontSize: step.fontSize, 
                      fontWeight: step.fontWeight,
                      lineHeight: step.lineHeight
                    }}
                  >
                    {previewText}
                  </div>
               </div>

               <div className="flex flex-wrap gap-3 md:w-64 justify-end">
                  <div className="px-2 py-1 bg-slate-100 dark:bg-white/5 rounded-md border border-slate-200 dark:border-white/5 font-mono text-[10px] text-slate-500 dark:text-slate-400 uppercase">
                    SIZE: {step.fontSize}
                  </div>
                  <div className="px-2 py-1 bg-slate-100 dark:bg-white/5 rounded-md border border-slate-200 dark:border-white/5 font-mono text-[10px] text-slate-500 dark:text-slate-400 uppercase">
                    WEIGHT: {step.fontWeight}
                  </div>
                  <div className="px-2 py-1 bg-slate-100 dark:bg-white/5 rounded-md border border-slate-200 dark:border-white/5 font-mono text-[10px] text-slate-500 dark:text-slate-400 uppercase">
                    LH: {step.lineHeight}
                  </div>
               </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
