'use client';

import { useCallback, useState } from 'react';

/**
 * Retry hook.
 *
 * Wraps an async function and provides a `retry` callback that
 * re-invokes it. Tracks the number of attempts so the UI can show
 * "Retrying (n)..." feedback.
 */
export function useRetry<T>(fn: () => Promise<T>) {
  const [attempts, setAttempts] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fn();
      setData(result);
      setAttempts(0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setAttempts((a) => a + 1);
    } finally {
      setLoading(false);
    }
  }, [fn]);

  const retry = useCallback(() => {
    execute();
  }, [execute]);

  return { data, loading, error, attempts, execute, retry };
}
