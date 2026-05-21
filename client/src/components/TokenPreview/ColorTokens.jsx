import React, { useState, useMemo } from 'react';
import chroma from 'chroma-js';
import { motion, AnimatePresence } from 'motion/react';

export default function ColorTokens({ colors, theme }) {
  const [selectedColors, setSelectedColors] = useState([]);
  
  // Flatten all colors for the palette bar
  const allColors = useMemo(() => {
    const flat = [];
    Object.values(colors).forEach(list => {
      list.forEach(c => flat.push(c));
    });
    return flat.sort((a, b) => b.count - a.count);
  }, [colors]);

  const totalUsage = useMemo(() => allColors.reduce((acc, curr) => acc + curr.count, 0), [allColors]);

  const toggleSelectColor = (color) => {
    setSelectedColors(prev => {
      if (prev.find(c => c.value === color.value)) {
        return prev.filter(c => c.value !== color.value);
      }
      if (prev.length >= 2) {
        return [prev[1], color];
      }
      return [...prev, color];
    });
  };

  const contrastInfo = useMemo(() => {
    if (selectedColors.length < 2) return null;
    const c1 = selectedColors[0].value;
    const c2 = selectedColors[1].value;
    const ratio = chroma.contrast(c1, c2);
    
    return {
      ratio: ratio.toFixed(2),
      aa: ratio >= 4.5,
      aaa: ratio >= 7,
      aaLarge: ratio >= 3,
      aaaLarge: ratio >= 4.5
    };
  }, [selectedColors]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // Maybe add a toast here later
  };

  return (
    <div className="space-y-12">
      {/* Palette Bar */}
      <section className="bg-slate-100/80 dark:bg-slate-900/50 p-6 rounded-3xl border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none">
        <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">Frequency Distribution</h3>
        <div className="flex h-12 w-full rounded-xl overflow-hidden border border-slate-200 dark:border-white/10">
          {allColors.slice(0, 15).map((color, i) => (
            <div 
              key={i}
              className="h-full"
              style={{ 
                backgroundColor: color.value, 
                width: `${(color.count / totalUsage) * 100}%`,
                minWidth: '4px'
              }}
              title={`${color.value} (${color.count} uses)`}
            />
          ))}
        </div>
      </section>

      {/* Contrast Checker */}
      <AnimatePresence>
        {selectedColors.length > 0 && (
          <motion.section 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-teal-500/10 border border-teal-500/20 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs font-bold text-teal-400 uppercase tracking-widest">Contrast Checker</h3>
                <button onClick={() => setSelectedColors([])} className="text-teal-400/50 hover:text-teal-400 text-xs font-bold">CLEAR</button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-4">
                    {selectedColors.map((c, i) => (
                      <div key={i} className="w-16 h-16 rounded-full border-4 border-white dark:border-slate-950 shadow-xl" style={{ backgroundColor: c.value }} />
                    ))}
                    {selectedColors.length < 2 && (
                      <div className="w-16 h-16 rounded-full border-4 border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-700 text-xs">
                        +
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-500 dark:text-slate-400 text-sm italic">
                      {selectedColors.length < 2 
                        ? 'Select another color to compare contrast ratios.' 
                        : 'Contrast ratio for the two colors selected.'
                      }
                    </p>
                  </div>
                </div>

                {contrastInfo && (
                  <div className="flex gap-4">
                    <div className="flex-1 bg-white dark:bg-slate-950/50 p-4 rounded-2xl text-center border border-slate-100 dark:border-none shadow-sm dark:shadow-none">
                      <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">{contrastInfo.ratio}:1</div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Ratio</div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 flex-[2]">
                      {[
                        { label: 'AA', pass: contrastInfo.aa },
                        { label: 'AAA', pass: contrastInfo.aaa },
                        { label: 'AA LRG', pass: contrastInfo.aaLarge },
                        { label: 'AAA LRG', pass: contrastInfo.aaaLarge },
                      ].map(test => (
                        <div key={test.label} className={`flex items-center justify-between px-3 py-1.5 rounded-lg text-[10px] font-bold ${test.pass ? 'bg-teal-500/20 text-teal-400' : 'bg-red-500/10 text-red-400'}`}>
                          <span>{test.label}</span>
                          <span>{test.pass ? 'PASS' : 'FAIL'}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Color Groups */}
      {Object.entries(colors).map(([category, items]) => (
        items.length > 0 && (
          <section key={category}>
              <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-white/5 pb-2">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">{category}</h3>
                <span className="text-[10px] font-mono text-slate-400 dark:text-slate-600">{items.length} UNIQUE COLORS</span>
              </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {items.map((color, i) => {
                const isSelected = selectedColors.find(c => c.value === color.value);
                const rgb = chroma(color.value).css();
                const hsl = chroma(color.value).css('hsl');
                
                return (
                  <motion.div 
                    key={i} 
                    whileHover={{ scale: 1.02 }}
                    className="group relative"
                  >
                    <div 
                      onClick={() => toggleSelectColor(color)}
                      className={`
                        aspect-square w-full rounded-2xl border transition-all cursor-pointer relative overflow-hidden shadow-xl
                        ${isSelected ? 'ring-2 ring-teal-500 ring-offset-4 dark:ring-offset-slate-950 border-teal-500' : 'border-slate-200 dark:border-white/10'}
                      `}
                      style={{ backgroundColor: color.value }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                         <div className="flex justify-between items-center text-[8px] text-white/70 font-mono">
                            <span>RGB</span>
                            <span className="text-white truncate max-w-[50px]">{rgb}</span>
                         </div>
                      </div>
                      
                      {color.count > 10 && (
                        <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded-md bg-black/30 backdrop-blur-md text-[8px] font-bold text-white/80 border border-white/10 uppercase">
                          Common
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-3 px-1 flex flex-col gap-1">
                      <div className="flex items-center justify-between">
                        <button 
                          onClick={() => copyToClipboard(color.value)}
                          className="text-xs font-bold text-slate-900 dark:text-white hover:text-teal-500 transition-colors uppercase font-mono"
                        >
                          {color.value}
                        </button>
                        <div className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter">x{color.count}</div>
                      </div>
                      <div className="text-[9px] text-slate-400 dark:text-slate-600 truncate uppercase font-mono">
                        {hsl}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>
        )
      ))}
    </div>
  );
}
