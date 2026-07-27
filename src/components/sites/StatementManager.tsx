"use client";

import { FormEvent, useEffect, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";

type StatementRow = {
  id: string;
  version: number;
  status: string;
  slug: string | null;
  publishedAt: string | null;
  complianceStatus: string;
  createdAt: string;
};

export function StatementManager({
  siteId,
  paid,
  defaults,
}: {
  siteId: string;
  paid: boolean;
  defaults: {
    legalName: string;
    websiteUrl: string;
    contactEmail: string;
    country: string;
  };
}) {
  const [list, setList] = useState<StatementRow[]>([]);
  const [legalName, setLegalName] = useState(defaults.legalName);
  const [websiteUrl, setWebsiteUrl] = useState(defaults.websiteUrl);
  const [contactEmail, setContactEmail] = useState(defaults.contactEmail);
  const [complianceStatus, setComplianceStatus] = useState<"full" | "partial" | "none">("partial");
  const [description, setDescription] = useState("");
  const [reason, setReason] = useState("non_conformance");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function refresh() {
    const response = await fetch(`/api/sites/${siteId}/statement`);
    const data = await response.json();
    if (response.ok) setList(data.statements || []);
  }

  useEffect(() => {
    refresh();
  }, [siteId]);

  async function save(action: "save" | "publish") {
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const response = await fetch(`/api/sites/${siteId}/statement`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          complianceStatus,
          contentJson: {
            legalName,
            websiteUrl,
            contactEmail,
            country: defaults.country,
            datePrepared: new Date().toISOString().slice(0, 10),
            dateLastReviewed: new Date().toISOString().slice(0, 10),
            evaluationMethod: "self_assessment",
            feedbackContact: contactEmail,
            responseTime: "We aim to reply within 14 working days.",
          },
          nonConformances: description
            ? [{ description, reason, alternativeText: "", wcagRefs: "" }]
            : [],
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Save failed.");
        return;
      }
      setMessage(
        action === "publish"
          ? `Published at /s/${data.statement.slug}`
          : `Draft v${data.statement.version} saved.`
      );
      await refresh();
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    save("save");
  }

  return (
    <div className="space-y-8">
      <Alert variant="info">
        You declare compliance status. Publishing creates a new immutable
        version. This is documentation — not certification.
      </Alert>

      <form className="space-y-4 rounded-2xl border border-border bg-white p-6" onSubmit={onSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="legalName">Legal name</Label>
            <Input id="legalName" value={legalName} onChange={(e) => setLegalName(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="websiteUrl">Website URL</Label>
            <Input id="websiteUrl" value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="contactEmail">Contact email</Label>
            <Input id="contactEmail" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="compliance">Compliance status (your declaration)</Label>
            <Select
              id="compliance"
              value={complianceStatus}
              onChange={(e) =>
                setComplianceStatus(e.target.value as "full" | "partial" | "none")
              }
            >
              <option value="full">Fully compliant</option>
              <option value="partial">Partially compliant</option>
              <option value="none">Not compliant</option>
            </Select>
          </div>
        </div>
        <div>
          <Label htmlFor="nc">Non-accessible content (optional for draft)</Label>
          <Textarea id="nc" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div>
          <Label htmlFor="reason">Reason</Label>
          <Select id="reason" value={reason} onChange={(e) => setReason(e.target.value)}>
            <option value="non_conformance">Non-conformance</option>
            <option value="disproportionate_burden">Disproportionate burden</option>
            <option value="out_of_scope">Outside scope</option>
          </Select>
        </div>
        {error ? <p className="text-sm text-danger" role="alert">{error}</p> : null}
        {message ? <p className="text-sm text-success" role="status">{message}</p> : null}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={loading}>
            Save draft version
          </Button>
          <Button
            type="button"
            variant="secondary"
            disabled={loading || !paid}
            onClick={() => save("publish")}
          >
            Publish hosted statement
          </Button>
        </div>
        {!paid ? (
          <p className="text-sm text-muted-foreground">
            Hosted /s/[slug] publishing is a paid upgrade.
          </p>
        ) : null}
      </form>

      <section>
        <h2 className="text-xl font-bold">Version history</h2>
        <ul className="mt-4 divide-y divide-border rounded-xl border border-border bg-white">
          {list.length === 0 ? (
            <li className="px-4 py-3 text-sm text-muted-foreground">No versions yet.</li>
          ) : (
            list.map((row) => (
              <li key={row.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
                <span>
                  v{row.version} · {row.status} · {row.complianceStatus}
                </span>
                {row.slug ? (
                  <a href={`/s/${row.slug}`} className="font-semibold text-primary underline">
                    /s/{row.slug}
                  </a>
                ) : (
                  <span className="text-muted-foreground">Draft</span>
                )}
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  );
}
