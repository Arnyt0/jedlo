"use client";

import { useEffect, useMemo, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";

type Criterion = {
  number: string;
  title: string;
  level: "A" | "AA";
  en301549: string;
};

type ResultRow = {
  wcagSc: string;
  result: string;
  notes: string | null;
  testedBy: string | null;
  confirmed: boolean;
};

export function ConformanceMatrix({ siteId }: { siteId: string }) {
  const [criteria, setCriteria] = useState<Criterion[]>([]);
  const [results, setResults] = useState<ResultRow[]>([]);
  const [suggestions, setSuggestions] = useState<Record<string, string[]>>({});
  const [testedBy, setTestedBy] = useState("");
  const [drafts, setDrafts] = useState<
    Record<string, { result: string; notes: string }>
  >({});
  const [message, setMessage] = useState("");

  async function load() {
    const response = await fetch(`/api/sites/${siteId}/conformance`);
    const data = await response.json();
    if (!response.ok) return;
    setCriteria(data.criteria || []);
    setResults(data.results || []);
    setSuggestions(data.suggestions || {});
    const next: Record<string, { result: string; notes: string }> = {};
    for (const row of data.results || []) {
      next[row.wcagSc] = { result: row.result, notes: row.notes || "" };
    }
    setDrafts(next);
  }

  useEffect(() => {
    load();
  }, [siteId]);

  const completed = useMemo(
    () => results.filter((r) => r.confirmed).length,
    [results]
  );

  async function save(number: string) {
    const draft = drafts[number] || { result: "supports", notes: "" };
    setMessage("");
    const response = await fetch(`/api/sites/${siteId}/conformance`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        wcagSc: number,
        result: draft.result,
        notes: draft.notes,
        testedBy,
        confirmed: true,
        suggestedFromScan: Boolean(suggestions[number]?.length),
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      setMessage(data.error || "Save failed");
      return;
    }
    setMessage(`Saved ${number}`);
    await load();
  }

  return (
    <div className="space-y-6">
      <Alert variant="warning" title="Manual confirmation required">
        Suggestions from automated scans are hints only. Nothing is recorded
        until you explicitly confirm a result. The matrix never auto-completes.
      </Alert>

      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label htmlFor="tester" className="mb-1 block text-sm font-semibold">
            Tester name
          </label>
          <Input
            id="tester"
            value={testedBy}
            onChange={(e) => setTestedBy(e.target.value)}
            placeholder="Your name"
          />
        </div>
        <p className="text-sm text-muted-foreground">
          Progress: {completed}/{criteria.length} confirmed
        </p>
      </div>
      {message ? <p className="text-sm text-success" role="status">{message}</p> : null}

      <div className="overflow-x-auto rounded-xl border border-border bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-border bg-slate-50">
            <tr>
              <th className="px-3 py-3">Criterion</th>
              <th className="px-3 py-3">EN 301 549</th>
              <th className="px-3 py-3">Result</th>
              <th className="px-3 py-3">Notes</th>
              <th className="px-3 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {criteria.map((c) => {
              const draft = drafts[c.number] || {
                result: "supports",
                notes: "",
              };
              const suggestion = suggestions[c.number];
              return (
                <tr key={c.number} className="border-b border-border align-top">
                  <td className="px-3 py-3">
                    <div className="font-semibold">
                      {c.number} ({c.level}) — {c.title}
                    </div>
                    {suggestion?.length ? (
                      <p className="mt-1 text-xs text-warning">
                        Suggested from automated scan ({suggestion.join(", ")}
                        ) — confirm manually
                      </p>
                    ) : null}
                  </td>
                  <td className="px-3 py-3">{c.en301549}</td>
                  <td className="px-3 py-3">
                    <Select
                      value={draft.result}
                      onChange={(e) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [c.number]: { ...draft, result: e.target.value },
                        }))
                      }
                      aria-label={`Result for ${c.number}`}
                    >
                      <option value="supports">Supports</option>
                      <option value="partially_supports">Partially supports</option>
                      <option value="does_not_support">Does not support</option>
                      <option value="not_applicable">Not applicable</option>
                    </Select>
                  </td>
                  <td className="px-3 py-3">
                    <Textarea
                      rows={2}
                      value={draft.notes}
                      onChange={(e) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [c.number]: { ...draft, notes: e.target.value },
                        }))
                      }
                      aria-label={`Notes for ${c.number}`}
                    />
                  </td>
                  <td className="px-3 py-3">
                    <Button size="sm" onClick={() => save(c.number)}>
                      Confirm
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
