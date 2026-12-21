"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/** Shared demo state so the four flows connect: RevOps → AE → SDR → Sales leader. */
export interface StoryState {
  buildStep: number; // how far RevOps got in the build chat
  published: boolean; // RevOps published the app
  aeDone: string[]; // AE tasks completed
  handoffs: string[]; // AE → SDR hand-offs
  promoted: string[]; // accounts the AE promoted from Keep watching
  sdrDone: string[]; // SDR tasks completed
  signalsApproved: boolean; // sales leader approved the signal set
  memories: { account: string; text: string; kind: string }[]; // feedback Hunter stored
  guardrails: Record<string, boolean>; // RevOps permission toggles
  layouts: Record<string, string[]>; // customizable home: widget ids per persona
  notes: Record<string, string>; // AE notes attached to hand-offs, by account id
}

export const defaultGuardrails: Record<string, boolean> = {
  approveCustomerFacing: true,
  internalAuto: true,
  sdrSendsTier34: true,
  autoUpdateCrm: false,
  repsChangeSignals: false,
};

const initial: StoryState = { buildStep: 0, published: false, aeDone: [], handoffs: [], promoted: [], sdrDone: [], signalsApproved: false, memories: [], guardrails: defaultGuardrails, layouts: {}, notes: {} };

type Ctx = { s: StoryState; set: (patch: Partial<StoryState>) => void; push: (key: "aeDone" | "handoffs" | "promoted" | "sdrDone", id: string) => void; remember: (account: string, kind: string, text: string) => void; reset: () => void };
const StoryCtx = createContext<Ctx | null>(null);
const KEY = "hunter-tam-story-v5";

export function StoryProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<StoryState>(initial);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setS({ ...initial, ...JSON.parse(raw) });
    } catch {}
  }, []);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  }, [s, loaded]);
  const value: Ctx = {
    s,
    set: (patch) => setS((p) => ({ ...p, ...patch })),
    push: (key, id) => setS((p) => ({ ...p, [key]: p[key].includes(id) ? p[key] : [...p[key], id] })),
    remember: (account, kind, text) => setS((p) => ({ ...p, memories: [...p.memories, { account, kind, text }] })),
    reset: () => setS(initial),
  };
  return <StoryCtx.Provider value={value}>{children}</StoryCtx.Provider>;
}

export function useStory() {
  const c = useContext(StoryCtx);
  if (!c) throw new Error("StoryProvider missing");
  return c;
}
