import React, { useState } from 'react';
import { motion } from 'motion/react';
import * as formatter from '../utils/tokenFormatter';
import { downloadFile, copyToClipboard, generateFilename } from '../utils/exportHelpers';

const EXPORT_FORMATS = [
  {
    id: 'dtcg',
    name: 'W3C Design Tokens',
    desc: 'Community standard format for design tools and engineering.',
    ext: 'json',
    formatter: formatter.toDTCG,
    mime: 'application/json'
  },
  {
    id: 'css',
    name: 'CSS Custom Properties',
    desc: 'Ready-to-use :root variables for your stylesheets.',
    ext: 'css',
    formatter: formatter.toCSSProperties,
    mime: 'text/css'
  },
  {
    id: 'tailwind',
    name: 'Tailwind Config',
    desc: 'Extend your tailwind.config.js with extracted matches.',
    ext: 'js',
    formatter: formatter.toTailwindConfig,
    mime: 'text/javascript'
  },
  {
    id: 'tokens-studio',
    name: 'Tokens Studio',
    desc: 'Import directly into the Tokens Studio Figma plugin.',
    ext: 'json',
    formatter: formatter.toTokensStudio,
    mime: 'application/json'
  },
  {
    id: 'scss',
    name: 'SCSS Variables',
    desc: 'SASS compatible variables for pre-processed styles.',
    ext: 'scss',
    formatter: formatter.toSCSS,
    mime: 'text/x-scss'
  }
];

export default function ExportPanel({ tokens }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleDownload = (format) => {
    const content = format.formatter(tokens);
    const filename = generateFilename(format.id, format.ext);
    downloadFile(content, filename, format.mime);
  };

  const handleCopy = async (format) => {
    const content = format.formatter(tokens);
    const success = await copyToClipboard(content);
    if (success) {
      setCopiedId(format.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div className="space-y-8">
      <div className="mb-10">
        <h2 className="text-3xl font-black text-white mb-2">Export Tokens</h2>
        <p className="text-slate-500">Choose your preferred format to integrate into your workflow.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {EXPORT_FORMATS.map((format) => (
          <div 
            key={format.id}
            className="group p-6 rounded-3xl bg-slate-900/50 border border-white/5 hover:border-teal-500/30 transition-all flex flex-col"
          >
            <div className="flex-1 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-teal-500/10 rounded-xl flex items-center justify-center text-teal-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                </div>
                <div className="text-[10px] font-mono text-slate-600 uppercase">.{format.ext}</div>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{format.name}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{format.desc}</p>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => handleDownload(format)}
                className="flex-1 py-2.5 bg-teal-500 text-slate-950 rounded-xl text-xs font-bold hover:bg-teal-400 transition-all active:scale-95"
              >
                Download
              </button>
              <button 
                onClick={() => handleCopy(format)}
                className="px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-white transition-all active:scale-95 relative"
              >
                {copiedId === format.id ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
