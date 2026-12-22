"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/** Shared demo state so the four flows connect: RevOps → AE → SDR → Sales leader. */
export interface StoryState {
  buildStep: number; // how far RevOps got in the build chat
  published: boolean; // RevOps published the app
  aeDone: string[]; // AE tasks completed
  handoffs: string[]; // AE → SDR hand-offs
  sdrDone: string[]; // SDR tasks completed
  signalsApproved: boolean; // sales leader approved the signal set
  memories: { account: string; text: string; kind: string }[]; // feedback Hunter stored
  guardrails: Record<string, boolean>; // RevOps permission toggles
  layouts: Record<string, string[]>; // customizable home: widget ids per persona
  notes: Record<string, string>; // AE notes attached to hand-offs, by account id
  managerNotes: Record<string, string>; // sales manager notes by account id (written on /leader)
  leaderDone: string[]; // leader items acted on
  slack: boolean; // Slack connected
  peek: "side" | "sheet"; // detail container: Notion-style side panel or bottom sheet
  views: Record<string, string>; // Finder view per persona
  autoApprove: string[]; // auto-approve permissions a rep saved after a bulk act
  briefFeedback: string[]; // RevOps feedback on the daily brief artifact
  calRound: number; // RevOps signal calibration round (5 sample wins per round)
  calNotes: string[]; // RevOps feedback on sample wins
  aeCap: number; // monthly Flex Credit cap per AE
  autoAskOff: boolean; // the rep chose "Don't show again" on the auto-approve prompt
  autoRequests: { who: string; type: string; status: "pending" | "approved" | "declined" }[]; // reps' requests to auto-approve customer-facing types; RevOps decides
}

export const defaultGuardrails: Record<string, boolean> = {
  approveCustomerFacing: true,
  internalAuto: true,
  sdrSendsTier34: true,
  autoUpdateCrm: false,
  repsChangeSignals: false,
  repsAutoFollowups: true,
  assetsOnStrong: true,
};

const initial: StoryState = { buildStep: 0, published: false, aeDone: [], handoffs: [], sdrDone: [], signalsApproved: false, memories: [], guardrails: defaultGuardrails, layouts: {}, notes: {}, managerNotes: {}, leaderDone: [], slack: false, peek: "side", views: {}, autoApprove: [], briefFeedback: [], calRound: 1, calNotes: [], aeCap: 15000, autoAskOff: false, autoRequests: [] };

type ListKey = "aeDone" | "handoffs" | "sdrDone" | "leaderDone" | "autoApprove" | "briefFeedback" | "calNotes";
type Ctx = { s: StoryState; set: (patch: Partial<StoryState>) => void; push: (key: ListKey, id: string) => void; remember: (account: string, kind: string, text: string) => void; reset: () => void };
const StoryCtx = createContext<Ctx | null>(null);
const KEY = "hunter-tam-story-v9";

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
