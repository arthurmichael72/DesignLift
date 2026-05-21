import React from 'react';
import chroma from 'chroma-js';
import { motion } from 'motion/react';

export default function StyleGuide({ data }) {
  const { tokens, meta } = data;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans p-8 md:p-16 max-w-5xl mx-auto shadow-2xl print:shadow-none print:p-0 my-8 print:my-0 rounded-3xl print:rounded-none">
      {/* Hide in print */}
      <div className="flex justify-end mb-12 print:hidden">
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all active:scale-95"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
          Print Style Guide
        </button>
      </div>

      <header className="border-b-4 border-slate-900 pb-12 mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-6xl font-black tracking-tighter mb-4">Design System</h1>
            <p className="text-slate-500 font-mono text-sm">Extracted from {meta.url}</p>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Generated</div>
            <div className="font-mono text-sm">{new Date(meta.extractedAt).toLocaleDateString()}</div>
          </div>
        </div>
      </header>

      {/* Colors Section */}
      <section className="mb-24">
        <h2 className="text-3xl font-bold mb-10 pb-2 border-b border-slate-200">Color Palette</h2>
        
        {/* Primary Swatches */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {Object.entries(tokens.colors).flatMap(([_, list]) => list).slice(0, 4).map((c, i) => (
            <div key={i} className="flex flex-col gap-3">
              <div className="aspect-square rounded-2xl shadow-inner border border-slate-100" style={{ backgroundColor: c.value }} />
              <div>
                <div className="font-bold text-sm uppercase font-mono">{c.value}</div>
                <div className="text-xs text-slate-400">Primary {i + 1}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Categories */}
        <div className="space-y-12">
          {Object.entries(tokens.colors).map(([cat, list]) => list.length > 0 && (
            <div key={cat}>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">{cat}</h3>
              <div className="flex flex-wrap gap-4">
                {list.map((c, i) => (
                  <div key={i} className="group flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg shadow-sm border border-slate-100" style={{ backgroundColor: c.value }} />
                    <span className="font-mono text-[10px] text-slate-600 uppercase">{c.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Sample UI Mockup */}
        <div className="mt-16 bg-slate-50 rounded-3xl p-10 border border-slate-100">
          <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
             <div className="h-32" style={{ backgroundColor: tokens.colors.backgrounds?.[0]?.value || '#f8fafc' }} />
             <div className="p-8">
                <h4 className="text-xl font-bold mb-3" style={{ color: tokens.colors.text?.[0]?.value }}>Visual Language</h4>
                <p className="text-sm leading-relaxed mb-6" style={{ color: tokens.colors.text?.[1]?.value || tokens.colors.text?.[0]?.value }}>
                  Example mockup demonstrating the interplay of extracted background, text, and active tokens.
                </p>
                <button 
                  className="px-6 py-2.5 rounded-lg text-sm font-bold shadow-lg"
                  style={{ 
                    backgroundColor: tokens.colors.interactive?.[0]?.value || '#10b981',
                    color: chroma && chroma(tokens.colors.interactive?.[0]?.value || '#10b981').luminance() > 0.5 ? '#000' : '#fff'
                  }}
                >
                  Action Button
                </button>
             </div>
          </div>
        </div>
      </section>

      {/* Typography Section */}
      <section className="mb-24">
        <h2 className="text-3xl font-bold mb-10 pb-2 border-b border-slate-200">Typography</h2>
        
        <div className="space-y-16">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Font Families</h3>
            <div className="space-y-6">
              {tokens.typography.families.map((f, i) => (
                <div key={i} className="border-l-4 border-slate-100 pl-6 py-2">
                  <div className="text-sm font-mono text-slate-400 mb-2">{f.value}</div>
                  <div className="text-4xl" style={{ fontFamily: f.value }}>The quick brown fox jumps over the lazy dog.</div>
                </div>
              ))}
            </div>
          </div>

          <div>
             <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Type Specs</h3>
             <div className="space-y-6">
                {tokens.typography.scale.slice(-5).reverse().map((s, i) => (
                  <div key={i} className="flex items-baseline gap-8 border-b border-slate-50 pb-6 last:border-0">
                    <span className="w-20 text-[10px] font-mono text-slate-400">{s.fontSize}</span>
                    <span className="text-slate-900 truncate" style={{ fontSize: s.fontSize, fontWeight: s.fontWeight, lineHeight: s.lineHeight }}>
                      Example Heading Level {i + 1}
                    </span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Spacing & Radii */}
      <section className="mb-24 grid md:grid-cols-2 gap-20">
         <div>
            <h2 className="text-3xl font-bold mb-10 pb-2 border-b border-slate-200">Spacing</h2>
            <div className="space-y-4">
              {tokens.spacing.scale.map((s, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="w-12 text-[10px] font-mono text-slate-400">{s.value}</span>
                  <div className="bg-slate-200 rounded" style={{ height: '8px', width: s.value }} />
                </div>
              ))}
            </div>
         </div>
         <div>
            <h2 className="text-3xl font-bold mb-10 pb-2 border-b border-slate-200">Radii</h2>
            <div className="flex flex-wrap gap-4">
              {tokens.borders.radii.map((r, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                   <div className="w-16 h-16 bg-slate-100 border-2 border-slate-200" style={{ borderRadius: r.value }} />
                   <span className="text-[10px] font-mono text-slate-400">{r.value}</span>
                </div>
              ))}
            </div>
         </div>
      </section>

      {/* Reference Table */}
      <section className="mb-24">
        <h2 className="text-3xl font-bold mb-10 pb-2 border-b border-slate-200">Reference Table</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-4 py-3 border border-slate-100 font-bold uppercase">Token Name</th>
                <th className="px-4 py-3 border border-slate-100 font-bold uppercase">Value</th>
                <th className="px-4 py-3 border border-slate-100 font-bold uppercase">Usage</th>
              </tr>
            </thead>
            <tbody>
              {tokens.typography.scale.map((s, i) => (
                 <tr key={`typo-${i}`}>
                    <td className="px-4 py-3 border border-slate-100">font-size-{i+1}</td>
                    <td className="px-4 py-3 border border-slate-100">{s.fontSize}</td>
                    <td className="px-4 py-3 border border-slate-100">{s.count}</td>
                 </tr>
              ))}
              {tokens.spacing.scale.map((s, i) => (
                 <tr key={`spacing-${i}`}>
                    <td className="px-4 py-3 border border-slate-100">spacing-{i+1}</td>
                    <td className="px-4 py-3 border border-slate-100">{s.value}</td>
                    <td className="px-4 py-3 border border-slate-100">{s.count}</td>
                 </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <footer className="text-center text-slate-300 text-[10px] uppercase tracking-[0.2em] pt-12 border-t border-slate-100">
         Generated by DesignLift Engine
      </footer>
    </div>
  );
}
