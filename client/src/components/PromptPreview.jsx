import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { copyToClipboard, downloadFile } from '../utils/exportHelpers';

export default function PromptPreview({ prompt: initialPrompt, url, onClose, onReset }) {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [copied, setCopied] = useState(false);

  const wordCount = prompt.split(/\s+/).filter(Boolean).length;

  const handleCopy = async () => {
    const success = await copyToClipboard(prompt);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = (format) => {
    const ext = format === 'md' ? 'md' : 'txt';
    const domain = new URL(url.startsWith('http') ? url : `https://${url}`).hostname;
    downloadFile(prompt, `designlift-prompt-${domain}.${ext}`);
  };

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[60] bg-slate-950 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-slate-900/50 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
             <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">AI RECREATION BRIEF</span>
             <span className="text-sm font-mono text-teal-400">{url}</span>
          </div>
          <div className="h-4 w-px bg-white/10 mx-2" />
          <span className="text-[10px] font-mono text-slate-500">{wordCount} WORDS</span>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={onReset}
            className="text-[10px] font-bold text-slate-500 hover:text-white uppercase tracking-widest transition-colors"
          >
            Reset Original
          </button>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 relative overflow-hidden flex bg-slate-950">
        {/* Line Numbers Fake */}
        <div className="w-12 bg-slate-900/30 border-r border-white/5 py-8 flex flex-col items-center gap-1 select-none pointer-events-none">
           {Array.from({ length: 100 }).map((_, i) => (
             <span key={i} className="text-[10px] font-mono text-slate-700 h-5 flex items-center">{i + 1}</span>
           ))}
        </div>
        
        <textarea 
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="flex-1 bg-transparent p-8 font-mono text-sm text-slate-300 leading-relaxed focus:outline-none resize-none overflow-y-auto custom-scrollbar"
          spellCheck="false"
        />
      </div>

      {/* Footer Controls */}
      <div className="p-6 border-t border-white/5 bg-slate-900/80 backdrop-blur-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex gap-2">
           <button 
            onClick={() => handleDownload('md')}
            className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-xs font-bold text-white transition-all flex items-center gap-2"
           >
             <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
             Markdown
           </button>
           <button 
            onClick={() => handleDownload('txt')}
            className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-xs font-bold text-white transition-all flex items-center gap-2"
           >
             <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
             Plain Text
           </button>
        </div>

        <button 
          onClick={handleCopy}
          className={`
            px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-2xl flex items-center gap-3
            ${copied ? 'bg-teal-500 text-slate-950' : 'bg-white text-slate-950 hover:bg-teal-400'}
          `}
        >
          {copied ? (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              COPIED TO CLIPBOARD
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
              COPY PROMPT BRIEF
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}
