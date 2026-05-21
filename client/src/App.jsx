import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import URLInput from './components/URLInput';
import LoadingState from './components/LoadingState';
import Toast from './components/Toast';
import PromptPreview from './components/PromptPreview';
import { useExtraction } from './hooks/useExtraction';
import { usePromptGenerator } from './hooks/usePromptGenerator';

// Token Preview Components
import ColorTokens from './components/TokenPreview/ColorTokens';
import TypographyTokens from './components/TokenPreview/TypographyTokens';
import SpacingTokens from './components/TokenPreview/SpacingTokens';
import ShadowTokens from './components/TokenPreview/ShadowTokens';
import BorderTokens from './components/TokenPreview/BorderTokens';
import BreakpointTokens from './components/TokenPreview/BreakpointTokens';
import StyleGuide from './components/StyleGuide';
import ExportPanel from './components/ExportPanel';

export default function App() {
  const { data, status, error, extract, reset: resetExtraction } = useExtraction();
  const { prompt, status: promptStatus, generate, reset: resetPrompt } = usePromptGenerator();
  
  const [activeTab, setActiveTab] = useState('colors');
  const [toasts, setToasts] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [mode, setMode] = useState('idle'); // 'idle' | 'extracting' | 'generating'
  const [cachedResponses, setCachedResponses] = useState({});
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const addToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);

  const reset = useCallback(() => {
    resetExtraction();
    resetPrompt();
    setMode('idle');
  }, [resetExtraction, resetPrompt]);

  const handleExtract = async (url, type = 'extract') => {
    setMode(type === 'prompt' ? 'generating' : 'extracting');
    
    try {
      let result;
      if (cachedResponses[url]) {
        console.log('Using cached response for:', url);
        result = cachedResponses[url];
        // If we extracted but now want a prompt (or vice versa), the data is already there
        // useExtraction and usePromptGenerator would need the same data
      }

      if (type === 'extract') {
        result = await extract(url);
        addToast(`Extraction complete — ${result.meta.elementCount} tokens analyzed`);
      } else {
        result = await generate(url);
        addToast("Recreation prompt generated and ready", "success");
      }

      // Cache the response
      setCachedResponses(prev => ({ ...prev, [url]: result }));
    } catch (err) {
      addToast(err.message || "Operation failed", 'error');
      setMode('idle');
    }
  };

  const isIdle = (status === 'idle' || status === 'error') && mode !== 'generating';
  const isLoading = status === 'loading' || promptStatus === 'loading';
  const isSuccess = status === 'success';
  const isPromptSuccess = promptStatus === 'success';

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Cmd/Ctrl + K -> Focus Input (Reset to entry)
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        reset();
      }
      // Cmd/Ctrl + E -> Export Panel
      if (isSuccess && (e.metaKey || e.ctrlKey) && e.key === 'e') {
        e.preventDefault();
        setActiveTab('export');
        addToast('Export panel opened', 'info');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [reset, isSuccess, addToast]);

  const renderContent = () => {
    if (!data) return null;
    const { tokens } = data;

    switch (activeTab) {
      case 'colors': return <ColorTokens colors={tokens.colors} theme={theme} />;
      case 'typography': return <TypographyTokens typography={tokens.typography} theme={theme} />;
      case 'spacing': return <SpacingTokens spacing={tokens.spacing} theme={theme} />;
      case 'shadows': return <ShadowTokens shadows={tokens.shadows} theme={theme} />;
      case 'borders': return <BorderTokens borders={tokens.borders} theme={theme} />;
      case 'breakpoints': return <BreakpointTokens breakpoints={tokens.breakpoints} theme={theme} />;
      case 'guide': return <StyleGuide data={data} theme={theme} />;
      case 'export': return <ExportPanel tokens={tokens} theme={theme} />;
      default: return <ColorTokens colors={tokens.colors} theme={theme} />;
    }
  };

  return (
    <div className={`flex flex-col h-screen w-full font-sans transition-colors duration-500 overflow-hidden relative selection:bg-teal-500/30 selection:text-teal-200 ${
      theme === 'dark' ? 'dark bg-slate-950 text-slate-300' : 'bg-slate-50 text-slate-700'
    }`}>
      {/* Background Ambient Grain/Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className={`absolute -top-[20%] -left-[10%] w-[60%] h-[60%] blur-[120px] rounded-full ${
          theme === 'dark' ? 'bg-teal-500/20' : 'bg-teal-500/10'
        }`} />
        <div className={`absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] blur-[120px] rounded-full ${
          theme === 'dark' ? 'bg-blue-600/10' : 'bg-blue-600/5'
        }`} />
      </div>

      {/* Theme Toggle Floating (Landing) */}
      {isIdle && (
        <button 
          onClick={toggleTheme}
          className={`fixed top-8 right-8 z-50 p-3 rounded-2xl border transition-all ${
            theme === 'dark' 
              ? 'bg-slate-900/50 border-white/5 text-teal-400 hover:bg-white/5' 
              : 'bg-white border-slate-200 text-teal-600 shadow-xl hover:bg-slate-50'
          }`}
        >
          {theme === 'dark' ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 9h-1m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"></path></svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
          )}
        </button>
      )}

      <AnimatePresence mode="wait">
        <AnimatePresence>
          {toasts.map(toast => (
            <Toast 
              key={toast.id} 
              message={toast.message} 
              type={toast.type} 
              onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} 
            />
          ))}
        </AnimatePresence>

        {isIdle && (
          <motion.div 
            key="entry"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 flex flex-col items-center justify-center p-6 relative z-10"
          >
            <div className="mb-12 text-center">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold uppercase tracking-widest mb-6"
              >
                <span>🚀 Alpha v1.0</span>
              </motion.div>
              <h1 className={`text-6xl md:text-7xl font-black tracking-tighter mb-6 ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}>
                Design<span className="text-teal-500">Lift</span>
              </h1>
              <p className={`text-xl max-w-xl mx-auto leading-relaxed ${
                theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
              }`}>
                Unlock the design language of any website. Extract colors, typography, and spacing tokens in seconds.
              </p>
            </div>
            
            <URLInput 
              onExtract={handleExtract} 
              isLoading={isLoading} 
              error={error?.message} 
              mode={mode}
            />
            
            <div className={`mt-12 flex items-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em] ${
              theme === 'dark' ? 'text-slate-600' : 'text-slate-400'
            }`}>
               <div className="flex items-center gap-2">
                  <kbd className={`px-1.5 py-0.5 rounded border uppercase tracking-tighter font-mono ${
                    theme === 'dark' ? 'border-white/5 bg-white/5 text-slate-500' : 'border-slate-200 bg-white text-slate-400'
                  }`}>⌘K</kbd>
                  <span>Quick Focus</span>
               </div>
               <div className="flex items-center gap-2">
                  <kbd className={`px-1.5 py-0.5 rounded border uppercase tracking-tighter font-mono ${
                    theme === 'dark' ? 'border-white/5 bg-white/5 text-slate-500' : 'border-slate-200 bg-white text-slate-400'
                  }`}>⌘E</kbd>
                  <span>Export Panel</span>
               </div>
            </div>
          </motion.div>
        )}

        {isLoading && (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex items-center justify-center relative z-10"
          >
            <LoadingState 
              url={data?.meta?.url || 'Processing...'} 
              title={mode === 'generating' ? "Generating AI Prompt" : "Analyzing Design System"}
              steps={mode === 'generating' ? [
                { message: "Connecting to site...", duration: 2000 },
                { message: "Mapping page structure...", duration: 4000 },
                { message: "Reading layout patterns...", duration: 4000 },
                { message: "Extracting design tokens...", duration: 4000 },
                { message: "Assembling your prompt...", duration: 6000 },
              ] : undefined}
            />
          </motion.div>
        )}

        {isSuccess && (
          <motion.div 
            key="results"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col h-full w-full relative z-10"
          >
            {/* Results Header */}
            <header className={`h-16 backdrop-blur-xl border-b flex items-center justify-between px-6 flex-shrink-0 transition-colors ${
              theme === 'dark' ? 'bg-slate-900/50 border-white/5' : 'bg-white/80 border-slate-200 shadow-sm'
            }`}>
              <div className="flex items-center gap-4">
                <button 
                  onClick={reset}
                  className={`p-2 rounded-lg transition-colors ${
                    theme === 'dark' ? 'hover:bg-white/5 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                </button>
                <div className={`h-6 w-px ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-200'}`} />
                <div className="flex flex-col">
                  <span className={`font-bold text-sm line-clamp-1 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{data.meta.title}</span>
                  <span className={`text-[10px] font-mono ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>{data.meta.url}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={toggleTheme}
                  className={`p-2 rounded-lg transition-colors ${
                    theme === 'dark' ? 'hover:bg-white/5 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
                  }`}
                  title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                >
                  {theme === 'dark' ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 9h-1m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"></path></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
                  )}
                </button>
                <button 
                  onClick={() => handleExtract(data.meta.url, 'prompt')}
                  className={`px-4 py-2 border rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                    theme === 'dark' ? 'bg-white/5 hover:bg-white/10 border-white/10 text-white' : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-900'
                  }`}
                >
                  <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                  Generate Prompt
                </button>
                <button 
                  onClick={() => extract(data.meta.url)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-semibold transition-all cursor-pointer"
                >
                  Refresh
                </button>
                <button className="px-4 py-2 bg-teal-500 text-slate-950 rounded-lg text-sm font-bold shadow-lg shadow-teal-500/20 hover:bg-teal-400 transition-all cursor-pointer">
                  Export Tokens
                </button>
              </div>
            </header>

            <div className="flex flex-1 overflow-hidden relative">
              {/* Left Sidebar */}
              <AnimatePresence>
                {isSidebarOpen && (
                    <motion.nav 
                      initial={{ x: -260 }}
                      animate={{ x: 0 }}
                      exit={{ x: -260 }}
                      className={`absolute inset-y-0 left-0 w-64 z-50 md:relative border-r p-4 space-y-1 flex-shrink-0 transition-colors ${
                        theme === 'dark' ? 'bg-slate-900 md:bg-slate-900/30 border-white/5' : 'bg-slate-100 md:bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-4 px-3">
                        <div className={`text-[10px] font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>Design Tokens</div>
                        <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-slate-600">
                           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                      </div>
                      {[
                        { id: 'colors', label: 'Colors' },
                        { id: 'typography', label: 'Typography' },
                        { id: 'spacing', label: 'Spacing' },
                        { id: 'shadows', label: 'Shadows' },
                        { id: 'borders', label: 'Borders' },
                        { id: 'breakpoints', label: 'Breakpoints' },
                        { id: 'guide', label: 'Full Style Guide' },
                        { id: 'export', label: 'Export Tokens' }
                      ].map((item) => (
                        <button 
                          key={item.id}
                          onClick={() => {
                            setActiveTab(item.id);
                            if (window.innerWidth < 768) setIsSidebarOpen(false);
                          }}
                          className={`
                            w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                            ${activeTab === item.id 
                              ? (theme === 'dark' ? 'bg-teal-500/10 text-teal-400 shadow-sm shadow-teal-500/5' : 'bg-teal-500/10 text-teal-600 shadow-sm shadow-teal-500/5')
                              : (theme === 'dark' ? 'text-slate-400 hover:bg-white/5 hover:text-slate-200' : 'text-slate-500 hover:bg-black/5 hover:text-slate-900')
                            }
                          `}
                        >
                          <div className={`w-1.5 h-1.5 rounded-full ${activeTab === item.id ? 'bg-teal-500' : (theme === 'dark' ? 'bg-slate-600' : 'bg-slate-300')}`} />
                          {item.label}
                        </button>
                      ))}
                    </motion.nav>
                )}
              </AnimatePresence>

              {/* Mobile Sidebar Toggle */}
              {!isSidebarOpen && (
                <button 
                  onClick={() => setIsSidebarOpen(true)}
                  className="fixed bottom-6 left-6 z-50 w-12 h-12 bg-teal-500 text-slate-950 rounded-full flex items-center justify-center shadow-2xl md:hidden"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                </button>
              )}

              {/* Token Content */}
              <main className={`flex-1 overflow-y-auto p-10 custom-scrollbar transition-colors ${theme === 'dark' ? 'bg-slate-950' : 'bg-white'}`}>
                 <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {renderContent()}
                    </motion.div>
                 </AnimatePresence>
              </main>

              {/* Right Sidebar - Output */}
              <aside className={`w-80 border-l flex flex-col flex-shrink-0 hidden xl:flex transition-colors ${
                theme === 'dark' ? 'bg-slate-900/50 border-white/5' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className={`p-5 border-b ${theme === 'dark' ? 'border-white/5' : 'border-slate-200'}`}>
                  <h3 className={`font-bold text-sm mb-1 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>JSON Tokens</h3>
                  <p className="text-slate-500 text-[10px] uppercase tracking-widest font-bold">W3C Specification</p>
                </div>
                <div className={`flex-1 p-5 overflow-auto custom-scrollbar font-mono text-[11px] leading-relaxed italic ${
                  theme === 'dark' ? 'text-teal-300/60 bg-slate-950/20' : 'text-teal-700/80 bg-slate-100/50'
                }`}>
                   <pre className="not-italic">
                      {JSON.stringify(data.tokens, null, 2)}
                   </pre>
                </div>
              </aside>
            </div>
          </motion.div>
        )}
        {isPromptSuccess && (
          <PromptPreview 
            prompt={prompt} 
            url={data?.meta?.url || ''} 
            onClose={() => {
              if (data) {
                // If we have data, we just hide the prompt and show the design system
                resetPrompt();
                setMode('extracting');
              } else {
                reset();
              }
            }}
            onReset={() => handleExtract(data.meta.url, 'prompt')}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
