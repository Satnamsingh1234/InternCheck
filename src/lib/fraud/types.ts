export type RiskCategory =
  | "Low risk"
  | "Medium risk"
  | "High risk"
  | "Critical risk"
  | "Insufficient information";

/** Raw form values. Numbers stay strings so "" means "not provided". */
export interface OfferInput {
  company: string;
  website: string;
  title: string;
  email: string;
  desc: string;
  stipend: string;
  fee: string;
  cin: string;
}

export interface Signal {
  title: string;
  detail: string;
}

export interface Analysis {
  score: number;
  category: RiskCategory;
  color: string; // CSS variable, e.g. var(--low)
  warnings: Signal[];
  positives: Signal[];
  missing: Signal[];
  steps: string[];
  filled: number;
}

export interface HistoryItem {
  date: string;
  company: string;
  score: number;
  category: RiskCategory;
}

export interface ReportItem {
  date: string;
  company: string;
  amount: string;
  summary: string;
}

export const emptyOffer: OfferInput = {
  company: "", website: "", title: "", email: "",
  desc: "", stipend: "", fee: "", cin: "",
};
