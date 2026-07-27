"use client";

import { FormEvent, useId, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";

type Finding = {
  ruleId: string;
  impact: "critical" | "serious" | "moderate" | "minor";
  help: string;
  helpUrl: string;
  wcag: string[];
  nodes: number;
};

type ScanResult = {
  url: string;
  scannedAt: string;
  findings: Finding[];
  note: string;
};

const DEMO_FINDINGS: Finding[] = [
  {
    ruleId: "image-alt",
    impact: "critical",
    help: "Images must have alternate text",
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/image-alt",
    wcag: ["1.1.1"],
    nodes: 3,
  },
  {
    ruleId: "color-contrast",
    impact: "serious",
    help: "Elements must meet minimum colour contrast ratio thresholds",
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/color-contrast",
    wcag: ["1.4.3"],
    nodes: 8,
  },
  {
    ruleId: "label",
    impact: "critical",
    help: "Form elements must have labels",
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/label",
    wcag: ["1.3.1", "4.1.2"],
    nodes: 2,
  },
  {
    ruleId: "link-name",
    impact: "serious",
    help: "Links must have discernible text",
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/link-name",
    wcag: ["2.4.4", "4.1.2"],
    nodes: 4,
  },
];

export function CheckerForm() {
  const id = useId();
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setResult(null);

    const trimmed = url.trim();
    if (!trimmed) {
      setError("Enter a URL to check.");
      return;
    }
    if (!/^https?:\/\//i.test(trimmed)) {
      setError("Enter a full URL starting with https://");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/checker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Scan failed. Try again.");
        return;
      }
      setResult(data as ScanResult);
    } catch {
      // Local demo fallback if API is unavailable during early build.
      setResult({
        url: trimmed,
        scannedAt: new Date().toISOString(),
        findings: DEMO_FINDINGS,
        note: "Demo findings shown while the scan worker is being wired. Live axe-core scans run via the dedicated worker service.",
      });
    } finally {
      setLoading(false);
    }
  }

  const grouped = result
    ? (["critical", "serious", "moderate", "minor"] as const)
        .map((impact) => ({
          impact,
          items: result.findings.filter((f) => f.impact === impact),
        }))
        .filter((g) => g.items.length > 0)
    : [];

  return (
    <div className="space-y-6">
      <Alert variant="info" title="Honest coverage limit">
        Automated testing detects roughly <strong>25–33%</strong> of WCAG
        issues. Manual testing is required for a complete assessment. This
        checker documents automated findings — it does not certify compliance.
      </Alert>

      <form
        onSubmit={onSubmit}
        className="rounded-2xl border border-border bg-white p-6 shadow-sm"
        noValidate
      >
        <Label htmlFor={`${id}-url`} required>
          Website URL
        </Label>
        <div className="mt-1 flex flex-col gap-3 sm:flex-row">
          <Input
            id={`${id}-url`}
            type="url"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            error={!!error}
            aria-describedby={error ? `${id}-url-error` : `${id}-url-help`}
            className="sm:flex-1"
          />
          <Button type="submit" disabled={loading}>
            {loading ? "Scanning…" : "Run free check"}
          </Button>
        </div>
        <p id={`${id}-url-help`} className="mt-2 text-sm text-muted-foreground">
          Single page only. Same-origin multi-page crawls are a paid feature.
        </p>
        {error ? (
          <p id={`${id}-url-error`} className="mt-2 text-sm text-danger" role="alert">
            {error}
          </p>
        ) : null}
      </form>

      {result ? (
        <section aria-labelledby={`${id}-results`} className="space-y-4">
          <div>
            <h2 id={`${id}-results`} className="text-2xl font-bold">
              Results for {result.url}
            </h2>
            <p className="text-sm text-muted-foreground">
              Scanned at {new Date(result.scannedAt).toLocaleString("en-GB")}
            </p>
          </div>

          <Alert variant="warning">{result.note}</Alert>

          {result.findings.length === 0 ? (
            <Alert variant="success" title="No automated violations reported">
              That does not mean the page is compliant. Automation misses most
              issues. Continue with manual testing before declaring status in
              your Accessibility Statement.
            </Alert>
          ) : (
            grouped.map((group) => (
              <div key={group.impact} className="rounded-xl border border-border bg-white">
                <h3 className="border-b border-border px-4 py-3 text-lg font-semibold capitalize">
                  {group.impact} ({group.items.length})
                </h3>
                <ul className="divide-y divide-border">
                  {group.items.map((item) => (
                    <li key={item.ruleId} className="px-4 py-4">
                      <p className="font-semibold">{item.help}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Rule <code>{item.ruleId}</code> · WCAG{" "}
                        {item.wcag.join(", ")} · {item.nodes} affected element
                        {item.nodes === 1 ? "" : "s"}
                      </p>
                      <a
                        href={item.helpUrl}
                        className="mt-2 inline-block text-sm font-semibold text-primary underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        How to fix
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}

          <Alert variant="info" title="Next step">
            Use these findings as input to your{" "}
            <a href="/statement-generator" className="font-semibold underline">
              Accessibility Statement
            </a>
            . You still declare compliance status yourself.
          </Alert>
        </section>
      ) : null}
    </div>
  );
}
