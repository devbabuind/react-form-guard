import { useCallback, useEffect, useMemo, useState } from 'react';

export type UseFormGuardOptions = {
  enabled?: boolean;
  message?: string;
};

export type UseFormGuardResult = {
  isDirty: boolean;
  setDirty: (next?: boolean) => void;
  reset: () => void;
};

const DEFAULT_MESSAGE = 'You have unsaved changes. Are you sure you want to leave?';

export function useFormGuard(options: UseFormGuardOptions = {}): UseFormGuardResult {
  const { enabled = true, message } = options;
  const [isDirty, setIsDirty] = useState(false);

  const setDirty = useCallback((next: boolean = true) => {
    setIsDirty(Boolean(next));
  }, []);

  const reset = useCallback(() => {
    setIsDirty(false);
  }, []);

  useEffect(() => {
    if (!enabled || !isDirty) return;
    if (typeof window === 'undefined') return;

    const handler = (event: BeforeUnloadEvent) => {
      const text = message || DEFAULT_MESSAGE;
      event.preventDefault();
      event.returnValue = text;
      return text;
    };

    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [enabled, isDirty, message]);

  return useMemo(
    () => ({ isDirty, setDirty, reset }),
    [isDirty, setDirty, reset]
  );
}
