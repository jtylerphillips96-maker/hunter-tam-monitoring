export type Strength = "Strong" | "Medium" | "Weak";
export type Tier = 1 | 2 | 3 | 4;
export type SignalKind = "Job change" | "Earnings call" | "Hiring surge";
export type Persona = "AE" | "SDR";

export interface Receipt {
  source: string;
  date: string;
  description: string;
  confirmed: boolean;
}

export interface SignalHit {
  kind: SignalKind;
  strength: Strength;
  headline: string;
  receipt: Receipt;
}

export interface Meeting {
  time: string;
  account: string;
  title: string;
  sinceLastTouch: string;
  ask: string;
}

export interface Approval {
  id: string;
  account: string;
  action: string;
  to: string;
  channel: string;
  draft: string;
}

export interface FocusAccount {
  id: string;
  name: string;
  tier: Tier;
  stage: string;
  signals: SignalHit[];
  hunterDid: string[];
  creditsSpent: string;
  accountPlan: string;
  quotaImpact: string;
  conflict?: { steps: string[]; resolution: string };
}

export interface WatchAccount {
  id: string;
  name: string;
  tier: Tier;
  profile: string;
  signal: SignalHit;
  hunterDid: string;
  wouldTip: string[];
}

export interface SdrTask {
  account: string;
  tier: Tier;
  task: string;
  flag: "AE-led · don't cold-touch" | "Don't touch today · AE meeting" | "Yours to work";
}

export interface Brief {
  seller: string;
  date: string;
  meetings: Meeting[];
  approvals: Approval[];
  focus: FocusAccount[];
  watching: WatchAccount[];
  dismissed: { account: string; why: string }[];
  quota: { closed: number; quota: number; weeksLeft: number; note: string };
}
