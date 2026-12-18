"use client";

import { createContext, useContext, type ReactNode } from "react";
import { PASSING_SCORE } from "@/data/students";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface PassScoreContextValue {
  passScore: number;
  setPassScore: (score: number) => void;
}

const PassScoreContext = createContext<PassScoreContextValue | undefined>(
  undefined
);

interface PassScoreProviderProps {
  children: ReactNode;
}

export function PassScoreProvider({ children }: PassScoreProviderProps) {
  const [passScore, setStoredPassScore] = useLocalStorage<number>(
    "students-pass-score",
    PASSING_SCORE
  );

  const setPassScore = (score: number) => {
    const clamped = Math.max(0, Math.min(100, Number.isNaN(score) ? 0 : score));
    setStoredPassScore(clamped);
  };

  return (
    <PassScoreContext.Provider value={{ passScore, setPassScore }}>
      {children}
    </PassScoreContext.Provider>
  );
}

export function usePassScore(): PassScoreContextValue {
  const context = useContext(PassScoreContext);
  if (!context) {
    throw new Error("usePassScore must be used within PassScoreProvider");
  }
  return context;
}
