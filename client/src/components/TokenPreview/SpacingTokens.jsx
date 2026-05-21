import React, { useState } from 'react';

export default function SpacingTokens({ spacing, theme }) {
  const { scale, baseFontSize } = spacing;
  const [selectedPadding, setSelectedPadding] = useState(scale[0]?.value || '0px');
  const [selectedMargin, setSelectedMargin] = useState(scale[0]?.value || '0px');

  return (
    <div className="space-y-16">
      <section>
        <div className="mb-10 pb-4 border-b border-slate-200 dark:border-white/5 flex items-center justify-between">
           <h2 className="text-3xl font-black text-slate-900 dark:text-white">Spacing Scale</h2>
           <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase">Base Font Size: {baseFontSize}</div>
        </div>

        <div className="space-y-6">
          {scale.map((step, i) => {
            const pxValue = parseInt(step.value);
            return (
              <div key={i} className="flex items-center gap-6 group">
                <div className="w-24 flex-shrink-0">
                  <div className="text-[10px] font-bold text-slate-400 dark:text-slate-600 uppercase tracking-widest mb-0.5">Scale {i + 1}</div>
                  <div className="text-xs font-mono text-slate-900 dark:text-white">{step.value}</div>
                </div>
                
                <div className="flex-1 bg-slate-100 dark:bg-slate-900/50 h-8 rounded-lg overflow-hidden relative border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none">
                  <div 
                    className="h-full bg-teal-500/10 dark:bg-teal-500/20 border-r border-teal-500/50"
                    style={{ width: `${pxValue * 2}px`, maxWidth: '100%' }}
                  />
                  <div className="absolute inset-y-0 left-0 flex items-center px-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase">Frequency: {step.count}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="bg-white dark:bg-slate-900/50 rounded-3xl p-10 border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none">
          <div className="mb-10">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Spacing Visualizer</h3>
            <p className="text-slate-500 text-sm">Preview how spacing tokens affect component layout.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="space-y-4">
                <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">Padding</label>
                <div className="flex flex-wrap gap-2">
                   {scale.slice(0, 8).map((step) => (
                     <button
                      key={step.value}
                      onClick={() => setSelectedPadding(step.value)}
                      className={`
                        px-3 py-1.5 rounded-lg font-mono text-[10px] border transition-all
                        ${selectedPadding === step.value 
                          ? 'bg-teal-500 text-slate-950 border-teal-500 shadow-lg shadow-teal-500/20' 
                          : 'bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'
                        }
                      `}
                     >
                      {step.value}
                     </button>
                   ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">Margin</label>
                <div className="flex flex-wrap gap-2">
                   {scale.slice(0, 8).map((step) => (
                     <button
                      key={step.value}
                      onClick={() => setSelectedMargin(step.value)}
                      className={`
                        px-3 py-1.5 rounded-lg font-mono text-[10px] border transition-all
                        ${selectedMargin === step.value 
                          ? 'bg-teal-500 text-slate-950 border-teal-500 shadow-lg shadow-teal-500/20' 
                          : 'bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'
                        }
                      `}
                     >
                      {step.value}
                     </button>
                   ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center p-8 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-white/5 overflow-hidden shadow-inner">
               <div 
                className="bg-teal-500/5 dark:bg-teal-500/10 border border-teal-500/20 dark:border-teal-500/30 rounded-xl shadow-sm"
                style={{ padding: selectedPadding }}
               >
                  <div 
                    className="bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/20 dark:border-indigo-500/30 w-32 h-32 rounded-lg flex items-center justify-center text-[10px] font-mono text-indigo-600 dark:text-indigo-400 text-center px-4"
                    style={{ margin: selectedMargin }}
                  >
                    M: {selectedMargin}<br/>P: {selectedPadding}
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
