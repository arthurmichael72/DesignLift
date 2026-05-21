import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const DEFAULT_STEPS = [
  { message: "Connecting to site...", duration: 2000 },
  { message: "Scanning the DOM...", duration: 4000 },
  { message: "Extracting colors & typography...", duration: 4000 },
  { message: "Analyzing spacing & layout...", duration: 4000 },
  { message: "Building your design system...", duration: 6000 },
];

export default function LoadingState({ url, steps = DEFAULT_STEPS, title = "Analyzing Design System" }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, steps[currentStep].duration);
      return () => clearTimeout(timer);
    }
  }, [currentStep, steps]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] py-20 px-6 text-center">
      <div className="mb-12 relative">
        {/* Animated Grid of Squares */}
        <div className="grid grid-cols-6 gap-2 w-48 h-48">
          {Array.from({ length: 36 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0.1, backgroundColor: '#1e293b' }}
              animate={{ 
                opacity: [0.1, 0.8, 0.1],
                backgroundColor: ['#1e293b', '#2dd4bf', '#1e293b'],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.05,
                ease: "easeInOut"
              }}
              className="w-full h-full rounded-sm"
            />
          ))}
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin"></div>
        </div>
      </div>

      <div className="max-w-md w-full">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 font-mono truncate px-4">
          {url}
        </p>

        <div className="space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-teal-600 dark:text-teal-400 font-medium"
            >
              {steps[currentStep].message}
            </motion.div>
          </AnimatePresence>

          <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: "0%" }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-teal-500 shadow-[0_0_10px_rgba(45,212,191,0.5)]"
            />
          </div>

          <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-widest">
            <span>Progress</span>
            <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
