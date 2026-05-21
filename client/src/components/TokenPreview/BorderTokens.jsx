import React from 'react';

export default function BorderTokens({ borders, theme }) {
  const { radii, widths } = borders;

  return (
    <div className="space-y-16">
      <section>
        <div className="mb-10 pb-4 border-b border-slate-200 dark:border-white/5 flex items-center justify-between">
           <h2 className="text-3xl font-black text-slate-900 dark:text-white">Border Radii</h2>
           <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest">{radii.length} Tokens</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {radii.map((radius, i) => (
            <div key={i} className="group p-6 rounded-3xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 transition-all text-center shadow-sm dark:shadow-none">
              <div 
                className="aspect-square w-24 mx-auto bg-teal-500/5 dark:bg-teal-500/10 border border-teal-500/20 dark:border-teal-500/30 mb-6 flex items-center justify-center"
                style={{ borderRadius: radius.value }}
              >
                <div className="w-12 h-12 border-2 border-teal-500/50" style={{ borderRadius: radius.value }} />
              </div>
              <div className="text-xs font-bold text-slate-900 dark:text-white mb-1 uppercase tracking-widest">Radius {i + 1}</div>
              <div className="text-[10px] font-mono text-teal-600 dark:text-teal-400 mb-2">{radius.value}</div>
              <div className="text-[10px] font-bold text-slate-400 dark:text-slate-600 uppercase">USED {radius.count}x</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-10 pb-4 border-b border-slate-200 dark:border-white/5 flex items-center justify-between">
           <h2 className="text-3xl font-black text-slate-900 dark:text-white">Border Widths</h2>
           <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest">{widths.length} Tokens</span>
        </div>

        <div className="space-y-4">
          {widths.map((width, i) => (
            <div key={i} className="flex items-center gap-8 p-6 rounded-3xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none">
              <div className="w-32 flex-shrink-0">
                <div className="text-xs font-bold text-slate-900 dark:text-white mb-1 uppercase tracking-widest">Width {i + 1}</div>
                <div className="text-[10px] font-mono text-teal-600 dark:text-teal-400">{width.value}</div>
              </div>
              
              <div className="flex-1 flex items-center gap-4">
                 {[1, 2, 3, 4].map(idx => (
                    <div 
                      key={idx} 
                      className="h-10 grow border-teal-500/30 dark:border-teal-500/50 bg-teal-500/5 rounded-lg"
                      style={{ borderWidth: width.value }}
                    />
                 ))}
              </div>

              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-600 uppercase">Seen {width.count} times</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="bg-white dark:bg-slate-900/50 rounded-3xl p-10 border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none">
          <div className="mb-10">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Matrix Preview</h3>
            <p className="text-slate-500 text-sm">See how different radii and widths interact.</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
             {radii.slice(0, 3).map(r => (
               widths.slice(0, 2).map(w => (
                 <div 
                  key={`${r.value}-${w.value}`}
                  className="aspect-square bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border border-slate-200 dark:border-white/5 hover:border-teal-500/30 transition-all shadow-inner"
                  style={{ borderRadius: r.value, borderWidth: w.value, borderColor: 'rgba(45, 212, 191, 0.3)' }}
                 >
                    <span className="text-[8px] font-mono text-slate-400 dark:text-slate-500 uppercase">R: {r.value}</span>
                    <span className="text-[8px] font-mono text-slate-400 dark:text-slate-500 uppercase">W: {w.value}</span>
                 </div>
               ))
             ))}
          </div>
        </div>
      </section>
    </div>
  );
}
