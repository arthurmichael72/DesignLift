import { useState, useCallback, useRef } from 'react';

export const useExtraction = () => {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  const extract = useCallback(async (url) => {
    // Abort previous request if any
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();
    setStatus('loading');
    setError(null);

    try {
      const response = await fetch('/api/extract', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        const errorData = await response.json();
        const err = new Error(errorData.message || errorData.error || 'Failed to extract design tokens');
        err.type = errorData.error;
        throw err;
      }

      const result = await response.json();
      setData(result);
      setStatus('success');
      return result;
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError(err);
      setStatus('error');
      throw err;
    } finally {
      abortControllerRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setStatus('idle');
    setError(null);
  }, []);

  return { data, status, error, extract, reset };
};
