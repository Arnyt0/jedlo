"use client";

import { useEffect, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";

type Report = {
  id: string;
  generatedAt: string;
  pdfUrl: string | null;
};

export function ReportsPanel({
  siteId,
  paid,
}: {
  siteId: string;
  paid: boolean;
}) {
  const [reports, setReports] = useState<Report[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    const response = await fetch(`/api/sites/${siteId}/reports`);
    const data = await response.json();
    if (response.ok) setReports(data.reports || []);
  }

  useEffect(() => {
    load();
  }, [siteId]);

  async function generate() {
    setError("");
    setLoading(true);
    try {
      const response = await fetch(`/api/sites/${siteId}/reports`, {
        method: "POST",
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Could not generate report.");
        return;
      }
      await load();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Alert variant="info">
        Reports snapshot matrix + scan data into immutable JSON at generation
        time. Historical reports are never rebuilt from live data.
      </Alert>
      <Button onClick={generate} disabled={!paid || loading}>
        {loading ? "Generating…" : "Generate conformance report"}
      </Button>
      {!paid ? (
        <p className="text-sm text-muted-foreground">PDF reports are a paid feature.</p>
      ) : null}
      {error ? (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
      <ul className="divide-y divide-border rounded-xl border border-border bg-white">
        {reports.length === 0 ? (
          <li className="px-4 py-3 text-sm text-muted-foreground">No reports yet.</li>
        ) : (
          reports.map((report) => (
            <li
              key={report.id}
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm"
            >
              <span>
                {report.id.slice(0, 10)} ·{" "}
                {new Date(report.generatedAt).toLocaleString("en-GB")}
              </span>
              <a
                href={`/internal/report-template/${report.id}`}
                className="font-semibold text-primary underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open HTML snapshot (print / save as PDF)
              </a>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
