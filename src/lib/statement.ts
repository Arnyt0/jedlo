export type ComplianceStatus = "full" | "partial" | "none";

export type NonConformanceReason =
  | "non_conformance"
  | "disproportionate_burden"
  | "out_of_scope";

export type NonConformance = {
  id: string;
  description: string;
  reason: NonConformanceReason;
  alternativeText: string;
  wcagRefs: string;
};

export type EvaluationMethod = "self_assessment" | "third_party";

export type StatementData = {
  // Step 1
  legalName: string;
  websiteUrl: string;
  country: string;
  contactEmail: string;
  contactPhone: string;
  // Step 2
  complianceStatus: ComplianceStatus | "";
  // Step 3
  nonConformances: NonConformance[];
  // Step 4
  datePrepared: string;
  dateLastReviewed: string;
  evaluationMethod: EvaluationMethod | "";
  // Step 5
  feedbackContact: string;
  responseTime: string;
  // Optional session scan hint (for warning only)
  criticalIssueCount?: number;
};

export const STORAGE_KEY = "accessdossier-statement-wizard-v1";

export const DEFAULT_STATEMENT: StatementData = {
  legalName: "",
  websiteUrl: "",
  country: "",
  contactEmail: "",
  contactPhone: "",
  complianceStatus: "",
  nonConformances: [
    {
      id: "nc-1",
      description: "",
      reason: "non_conformance",
      alternativeText: "",
      wcagRefs: "",
    },
  ],
  datePrepared: "",
  dateLastReviewed: "",
  evaluationMethod: "",
  feedbackContact: "",
  responseTime: "We aim to reply within 14 working days.",
  criticalIssueCount: 0,
};

export const COMPLIANCE_LABELS: Record<ComplianceStatus, string> = {
  full: "fully compliant",
  partial: "partially compliant",
  none: "not compliant",
};

export const REASON_LABELS: Record<NonConformanceReason, string> = {
  non_conformance: "non-compliance",
  disproportionate_burden: "disproportionate burden",
  out_of_scope: "the content is outside the scope of the applicable legislation",
};

export function createNonConformance(): NonConformance {
  return {
    id: `nc-${crypto.randomUUID()}`,
    description: "",
    reason: "non_conformance",
    alternativeText: "",
    wcagRefs: "",
  };
}

export function loadStatement(): StatementData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return { ...DEFAULT_STATEMENT, ...JSON.parse(raw) } as StatementData;
  } catch {
    return null;
  }
}

export function saveStatement(data: StatementData): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function clearStatement(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(STORAGE_KEY);
}
