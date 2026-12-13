import { useCallback, useEffect, useState } from 'react';

export default function useFetch(url) {
  const [state, setState] = useState({ status: url ? 'loading' : 'idle', data: null, error: '' });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!url) { setState({ status: 'idle', data: null, error: '' }); return undefined; }
    const controller = new AbortController();
    const load = async () => {
      setState(previous => ({ ...previous, status: 'loading', error: '' }));
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        const data = await response.json();
        if (!controller.signal.aborted) setState({ status: 'success', data, error: '' });
      } catch (error) {
        if (error.name !== 'AbortError') setState({ status: 'error', data: null, error: error.message || 'Network error' });
      }
    };
    load();
    return () => controller.abort();
  }, [url, attempt]);
  const retry = useCallback(() => setAttempt(value => value + 1), []);
  return { ...state, retry };
}
