const WORKER_URL = process.env.WORKER_URL || "http://127.0.0.1:8787";
const WORKER_SECRET = process.env.WORKER_SECRET || "dev-worker-secret";

export type WorkerFinding = {
  ruleId: string;
  impact: "critical" | "serious" | "moderate" | "minor";
  help: string;
  helpUrl: string;
  wcag: string[];
  wcagCriteria?: string[];
  nodes: number;
};

export type WorkerScanResult = {
  id: string;
  url: string;
  scannedAt: string;
  findings: WorkerFinding[];
  note: string;
  axeVersion: string | null;
  error: string | null;
};

export async function runWorkerSingleScan(
  url: string,
  timeoutMs = 30_000
): Promise<WorkerScanResult> {
  const response = await fetch(`${WORKER_URL}/v1/scan`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${WORKER_SECRET}`,
    },
    body: JSON.stringify({ url, timeoutMs }),
    signal: AbortSignal.timeout(timeoutMs + 5_000),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Worker scan failed");
  }
  return data as WorkerScanResult;
}

export async function isWorkerHealthy(): Promise<boolean> {
  try {
    const response = await fetch(`${WORKER_URL}/health`, {
      signal: AbortSignal.timeout(2000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
