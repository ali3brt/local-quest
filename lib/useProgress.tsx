import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Progress } from './types';
import { loadProgress, saveProgress } from './storage';

type CtxType = {
  progress: Progress;
  markCompleted: (questId: string, badge?: string) => void;
  reset: () => void;
  setDaily: (questId: string) => void;
};

const Ctx = createContext<CtxType | null>(null);

export function ProgressProvider({ children }:{ children: React.ReactNode }) {
  const [progress, setProgress] = useState<Progress>({ completedQuestIds: [], badges: [] });

  useEffect(() => { (async () => setProgress(await loadProgress()))(); }, []);
  useEffect(() => { saveProgress(progress); }, [progress]);

  const api: CtxType = useMemo(() => ({
    progress,
    markCompleted: (questId, badge) => setProgress(p => ({
      ...p,
      completedQuestIds: [...new Set([...(p.completedQuestIds||[]), questId])],
      badges: badge ? [...new Set([...(p.badges||[]), badge])] : (p.badges||[])
    })),
    reset: () => setProgress({ completedQuestIds: [], badges: [] }),
    setDaily: (questId) => setProgress(p => ({ ...p, lastDailyQuestId: questId, lastDailyDate: new Date().toISOString().slice(0,10) }))
  }), [progress]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useProgress(){ const c = useContext(Ctx); if (!c) throw new Error('useProgress outside provider'); return c; }
