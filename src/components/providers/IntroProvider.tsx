"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

type IntroContextValue = {
  /** True once the preloader has finished (or was skipped). */
  done: boolean;
  /** True when the full first-visit intro played. Hero uses this to pick a longer reveal. */
  played: boolean;
  finish: (played: boolean) => void;
};

const IntroContext = createContext<IntroContextValue | null>(null);

export function IntroProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState({ done: false, played: false });

  const finish = useCallback((played: boolean) => {
    setState((prev) => (prev.done ? prev : { done: true, played }));
  }, []);

  const value = useMemo(() => ({ ...state, finish }), [state, finish]);

  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
}

export function useIntro() {
  const ctx = useContext(IntroContext);
  if (!ctx) throw new Error("useIntro must be used inside <IntroProvider>");
  return ctx;
}
