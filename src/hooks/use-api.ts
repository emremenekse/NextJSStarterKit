"use client";

import { useCallback, useEffect, useState } from "react";

type UseApiOptions<TData> = {
  immediate?: boolean;
  initialData?: TData | null;
  onSuccess?: (data: TData) => void;
  onError?: (error: string) => void;
};

export function useApi<TData, TArgs extends unknown[] = []>(
  apiFn?: (...args: TArgs) => Promise<TData>,
  options: UseApiOptions<TData> = {}
) {
  const { immediate = false, initialData = null, onSuccess, onError } = options;
  const [data, setData] = useState<TData | null>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(
    async (...args: TArgs): Promise<TData | null> => {
      if (!apiFn) {
        const message = "No API function provided to useApi.";
        setError(message);
        onError?.(message);
        return null;
      }

      try {
        setLoading(true);
        setError(null);
        const result = await apiFn(...args);
        setData(result);
        onSuccess?.(result);
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        setError(message);
        onError?.(message);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [apiFn, onError, onSuccess]
  );

  const reset = useCallback(() => {
    setData(initialData);
    setError(null);
    setLoading(false);
  }, [initialData]);

  useEffect(() => {
    if (immediate && apiFn) {
      void execute(...([] as unknown as TArgs));
    }
  }, [apiFn, execute, immediate]);

  return {
    data,
    loading,
    error,
    setData,
    execute,
    reset,
  };
}
