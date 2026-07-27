"use client";

import { useEffect, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";

type Scan = {
  id: string;
  status: string;
  pagesScanned: number;
  maxPages: number;
  createdAt: string;
  finishedAt: string | null;
  errorMessage: string | null;
};

type Finding = {
  id: string;
  ruleId: string;
  impact: string;
  help: string | null;
  helpUrl: string | null;
  wcagCriteria: string[] | null;
  scanPageId: string;
};

export function ScansPanel({
  siteId,
  paid,
}: {
  siteId: string;
  paid: boolean;
}) {
  const [scans, setScans] = useState<Scan[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [findings, setFindings] = useState<Finding[]>([]);
  const [pages, setPages] = useState<{ id: string; url: string; status: string }[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadScans() {
    const response = await fetch(`/api/sites/${siteId}/scans`);
    const data = await response.json();
    if (response.ok) setScans(data.scans || []);
  }

  useEffect(() => {
    loadScans();
    const timer = setInterval(loadScans, 4000);
    return () => clearInterval(timer);
  }, [siteId]);

  useEffect(() => {
    if (!selected) return;
    let cancelled = false;
    (async () => {
      const response = await fetch(`/api/sites/${siteId}/scans/${selected}`);
      const data = await response.json();
      if (!cancelled && response.ok) {
        setFindings(data.findings || []);
        setPages(data.pages || []);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [selected, siteId]);

  async function startScan(maxPages: number) {
    setError("");
    setLoading(true);
    try {
      const response = await fetch(`/api/sites/${siteId}/scans`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ maxPages }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Could not start scan.");
        return;
      }
      setSelected(data.scan.id);
      await loadScans();
    } finally {
      setLoading(false);
    }
  }

  const grouped = (["critical", "serious", "moderate", "minor"] as const)
    .map((impact) => ({
      impact,
      items: findings.filter((f) => f.impact === impact),
    }))
    .filter((g) => g.items.length);

  return (
    <div className="space-y-6">
      <Alert variant="info">
        Automated testing detects roughly 25–33% of WCAG issues. Manual testing
        is required for a complete assessment.
      </Alert>

      <div className="flex flex-wrap gap-3">
        <Button onClick={() => startScan(1)} disabled={loading}>
          {loading ? "Queuing…" : "Scan homepage"}
        </Button>
        <Button
          variant="secondary"
          onClick={() => startScan(100)}
          disabled={loading || !paid}
        >
          Crawl up to 100 pages
        </Button>
      </div>
      {!paid ? (
        <p className="text-sm text-muted-foreground">
          Multi-page crawls are a paid feature.
        </p>
      ) : null}
      {error ? (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}

      <div className="overflow-x-auto rounded-xl border border-border bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-border bg-slate-50">
            <tr>
              <th className="px-4 py-3">Scan</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Pages</th>
              <th className="px-4 py-3">Created</th>
            </tr>
          </thead>
          <tbody>
            {scans.length === 0 ? (
              <tr>
                <td className="px-4 py-4 text-muted-foreground" colSpan={4}>
                  No scans yet.
                </td>
              </tr>
            ) : (
              scans.map((scan) => (
                <tr key={scan.id} className="border-b border-border">
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      className="font-semibold text-primary underline"
                      onClick={() => setSelected(scan.id)}
                    >
                      {scan.id.slice(0, 8)}
                    </button>
                  </td>
                  <td className="px-4 py-3 capitalize">{scan.status}</td>
                  <td className="px-4 py-3">
                    {scan.pagesScanned}/{scan.maxPages}
                  </td>
                  <td className="px-4 py-3">
                    {new Date(scan.createdAt).toLocaleString("en-GB")}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selected ? (
        <section className="space-y-4" aria-label="Scan details">
          <h3 className="text-lg font-bold">Findings</h3>
          <p className="text-sm text-muted-foreground">
            {pages.length} page record(s) · {findings.length} finding(s)
          </p>
          {grouped.length === 0 ? (
            <Alert variant="success">No automated findings stored for this scan yet.</Alert>
          ) : (
            grouped.map((group) => (
              <div key={group.impact} className="rounded-xl border border-border bg-white">
                <h4 className="border-b border-border px-4 py-3 font-semibold capitalize">
                  {group.impact} ({group.items.length})
                </h4>
                <ul className="divide-y divide-border">
                  {group.items.map((item) => (
                    <li key={item.id} className="px-4 py-3">
                      <p className="font-medium">{item.help || item.ruleId}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.ruleId}
                        {item.wcagCriteria?.length
                          ? ` · ${item.wcagCriteria.join(", ")}`
                          : ""}
                      </p>
                      {item.helpUrl ? (
                        <a
                          href={item.helpUrl}
                          className="text-sm font-semibold text-primary underline"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Help
                        </a>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </section>
      ) : null}
    </div>
  );
}
