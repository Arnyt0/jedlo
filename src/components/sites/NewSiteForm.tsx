"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";

export function NewSiteForm({ canAdd }: { canAdd: boolean }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [baseUrl, setBaseUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, baseUrl }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Could not create site.");
        return;
      }
      router.push(`/app/sites/${data.site.id}`);
      router.refresh();
    } catch {
      setError("Could not create site.");
    } finally {
      setLoading(false);
    }
  }

  if (!canAdd) {
    return (
      <Alert variant="warning" title="Paid feature">
        Managed sites, multi-page crawls, hosted statements, and PDF reports
        require Solo (€149/yr) or Agency (€399/yr). Free tools stay ungated.{" "}
        <a href="/app/settings/billing" className="font-semibold underline">
          View billing
        </a>
      </Alert>
    );
  }

  return (
    <form className="max-w-lg space-y-5 rounded-2xl border border-border bg-white p-6 shadow-sm" onSubmit={onSubmit} noValidate>
      <div>
        <Label htmlFor="site-name" required>
          Site name
        </Label>
        <Input
          id="site-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Marketing site"
        />
      </div>
      <div>
        <Label htmlFor="site-url" required>
          Base URL
        </Label>
        <Input
          id="site-url"
          type="url"
          value={baseUrl}
          onChange={(e) => setBaseUrl(e.target.value)}
          placeholder="https://example.com"
        />
      </div>
      {error ? (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
      <Button type="submit" disabled={loading}>
        {loading ? "Saving…" : "Add site"}
      </Button>
    </form>
  );
}
