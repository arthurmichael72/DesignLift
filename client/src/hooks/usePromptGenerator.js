import { useState, useCallback } from 'react';
import { assemblePrompt } from '../utils/promptAssembler';

export function usePromptGenerator() {
  const [prompt, setPrompt] = useState(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);

  const generate = useCallback(async (url) => {
    setStatus('loading');
    setError(null);
    
    try {
      const response = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to generate prompt');
      }

      const data = await response.json();
      const assembled = assemblePrompt(data);
      setPrompt(assembled);
      setStatus('success');
      return data;
    } catch (err) {
      setError(err);
      setStatus('error');
      throw err;
    }
  }, []);

  const reset = useCallback(() => {
    setPrompt(null);
    setStatus('idle');
    setError(null);
  }, []);

  return { prompt, status, error, generate, reset };
}
