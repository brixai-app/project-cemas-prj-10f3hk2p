import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { MotionPreference, MotionPreferenceState } from '@/types';

type MotionPreferenceContextValue = MotionPreferenceState & {
  setPreference: (preference: MotionPreference) => void;
};

const MotionPreferenceContext = createContext<MotionPreferenceContextValue | undefined>(undefined);

const STORAGE_KEY = 'revolution-of-color-motion-preference';

function getSystemPreference(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getStoredPreference(): MotionPreference | null {
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === 'system' || value === 'reduce' || value === 'full' ? value : null;
  } catch {
    return null;
  }
}

export function MotionPreferenceProvider({ children }: { children?: React.ReactNode }) {
  const [preference, setPreferenceState] = useState<MotionPreference>(() => getStoredPreference() ?? 'system');
  const [systemReduced, setSystemReduced] = useState<boolean>(() => getSystemPreference());

  useEffect(() => {
    const media = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;

    const handleChange = () => setSystemReduced(media?.matches ?? false);
    handleChange();

    if (!media) return undefined;

    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', handleChange);
      return () => media.removeEventListener('change', handleChange);
    }

    media.addListener(handleChange);
    return () => media.removeListener(handleChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, preference);
    } catch {
      void 0;
    }
  }, [preference]);

  const reduced = preference === 'reduce' || (preference === 'system' && systemReduced);

  const value = useMemo<MotionPreferenceContextValue>(
    () => ({
      preference,
      reduced,
      setPreference: (nextPreference: MotionPreference) => setPreferenceState(nextPreference),
    }),
    [preference, reduced]
  );

  return <MotionPreferenceContext.Provider value={value}>{children}</MotionPreferenceContext.Provider>;
}

export function useMotionPreference() {
  const context = useContext(MotionPreferenceContext);
  if (!context) {
    return {
      preference: 'system' as MotionPreference,
      reduced: getSystemPreference(),
      setPreference: () => void 0,
    };
  }
  return context;
}

export default MotionPreferenceContext;
export { MotionPreferenceContext };
