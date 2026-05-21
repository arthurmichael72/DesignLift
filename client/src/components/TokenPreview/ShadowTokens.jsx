import React, { useState } from 'react';

export default function ShadowTokens({ shadows, theme }) {
  const [previewTheme, setPreviewTheme] = useState('dark');
  const { boxShadows, textShadows } = shadows;

  return (
    <div className="space-y-16">
      <section>
        <div className="flex items-center justify-between mb-10 pb-4 border-b border-slate-200 dark:border-white/5">
           <h2 className="text-3xl font-black text-slate-900 dark:text-white">Box Shadows</h2>
           <div className="flex bg-slate-100 dark:bg-slate-900 rounded-lg p-1 border border-slate-200 dark:border-white/10 shadow-inner">
              <button 
                onClick={() => setPreviewTheme('light')}
                className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${previewTheme === 'light' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-300'}`}
              >
                LIGHT
              </button>
              <button 
                onClick={() => setPreviewTheme('dark')}
                className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${previewTheme === 'dark' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-300'}`}
              >
                DARK
              </button>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {boxShadows.length > 0 ? (
            boxShadows.map((shadow, i) => (
              <div 
                key={i} 
                className={`group p-10 rounded-3xl border transition-all shadow-sm dark:shadow-none ${previewTheme === 'light' ? 'bg-slate-100 border-slate-200' : 'bg-slate-950 border-white/5'}`}
              >
                <div 
                  className={`aspect-video w-full rounded-2xl flex flex-col items-center justify-center p-6 border transition-colors ${previewTheme === 'light' ? 'bg-white text-slate-900 border-slate-200' : 'bg-slate-900 text-white border-white/5'}`}
                  style={{ boxShadow: shadow.value }}
                >
                   <span className="text-xs font-bold uppercase tracking-widest opacity-50 mb-2">Shadow Specimen</span>
                   <span className="text-[10px] font-mono opacity-30 text-center max-w-[200px] line-clamp-2">{shadow.value}</span>
                </div>
                
                <div className="mt-8 flex items-end justify-between">
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Token {i + 1}</div>
                    <div className="text-xs font-mono text-teal-600 dark:text-teal-400 max-w-[250px] truncate" title={shadow.value}>{shadow.value}</div>
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 dark:text-slate-600 bg-black/5 dark:bg-white/5 px-2 py-1 rounded-md">USED {shadow.count}x</div>
                </div>
              </div>
            ))
          ) : (
             <div className="col-span-2 py-20 border-2 border-dashed border-slate-200 dark:border-white/5 rounded-3xl flex flex-col items-center justify-center text-slate-400 dark:text-slate-600">
                <svg className="w-12 h-12 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
                <p className="text-sm font-medium">No box shadows detected on the source site.</p>
             </div>
          )}
        </div>
      </section>

      {textShadows.length > 0 && (
        <section>
          <div className="mb-10 pb-4 border-b border-slate-200 dark:border-white/5">
             <h2 className="text-3xl font-black text-slate-900 dark:text-white">Text Shadows</h2>
          </div>
          <div className="space-y-8">
            {textShadows.map((shadow, i) => (
              <div key={i} className="p-8 rounded-3xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 flex items-center gap-12 shadow-sm dark:shadow-none">
                 <div className="text-5xl font-black text-slate-900 dark:text-white flex-1" style={{ textShadow: shadow.value }}>
                    DesignLift
                 </div>
                 <div className="w-64 space-y-2">
                    <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">CSS Property</div>
                    <div className="text-xs font-mono text-teal-600 dark:text-teal-400 break-all">{shadow.value}</div>
                 </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
