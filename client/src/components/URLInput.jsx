import React, { useState } from 'react';
import { motion } from 'motion/react';

const EXAMPLES = ['stripe.com', 'linear.app', 'notion.so', 'vercel.com'];

export default function URLInput({ onExtract, isLoading, error, mode }) {
  const [url, setUrl] = useState('');

  const handleSubmit = (e, type) => {
    e.preventDefault();
    if (!url) return;

    let targetUrl = url.trim();
    if (!/^https?:\/\//i.test(targetUrl)) {
      targetUrl = 'https://' + targetUrl;
    }
    
    onExtract(targetUrl, type);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={(e) => handleSubmit(e, 'extract')} className="relative group">
        <div className="absolute inset-0 bg-teal-500/20 blur-2xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        
        <div className="relative flex flex-col md:flex-row items-center bg-slate-900 border border-slate-800 rounded-2xl p-2 focus-within:border-teal-500/50 focus-within:ring-1 focus-within:ring-teal-500/20 transition-all shadow-2xl">
          <div className="hidden md:flex pl-4 pr-2 text-slate-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path>
            </svg>
          </div>
          
          <input 
            type="text" 
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste any website URL..."
            disabled={isLoading}
            className="flex-1 bg-transparent border-none py-4 px-2 text-white font-mono text-lg focus:outline-none placeholder:text-slate-600"
          />
          
          <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto mt-2 md:mt-0 px-2 pb-2 md:p-0">
            <button 
              type="button"
              onClick={(e) => handleSubmit(e, 'prompt')}
              disabled={isLoading || !url}
              className={`
                px-4 py-3 rounded-xl font-bold text-xs transition-all border
                ${isLoading && mode === 'prompt' 
                  ? 'border-teal-500/50 text-teal-500/50 animate-pulse' 
                  : (mode === 'prompt' ? 'bg-teal-500 text-slate-950 border-teal-500' : 'border-teal-500/50 text-teal-500 hover:bg-teal-500 hover:text-slate-950')
                }
              `}
            >
              {isLoading && mode === 'prompt' ? 'Generating...' : 'Generate Prompt'}
            </button>

            <button 
              type="submit"
              disabled={isLoading || !url}
              className={`
                px-6 py-3 rounded-xl font-bold text-xs transition-all
                ${isLoading && mode === 'extract'
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed animate-pulse' 
                  : 'bg-teal-500 text-slate-950 hover:bg-teal-400 active:scale-95 shadow-lg shadow-teal-500/20'
                }
              `}
            >
              {isLoading && mode === 'extract' ? 'Extracting...' : 'Extract Design System'}
            </button>
          </div>
        </div>
        
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center"
          >
            {error}
          </motion.div>
        )}
      </form>

      {!isLoading && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Examples:</span>
          {EXAMPLES.map((example) => (
            <button
              key={example}
              onClick={() => setUrl(example)}
              className="px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-slate-400 text-sm hover:bg-slate-800 hover:text-white hover:border-slate-600 transition-all cursor-pointer"
            >
              {example}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
