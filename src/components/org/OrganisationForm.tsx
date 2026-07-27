"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { COUNTRY_OPTIONS } from "@/lib/enforcement-bodies";

export function OrganisationForm(props: {
  initial: {
    name: string;
    legalName: string;
    country: string;
    contactEmail: string;
    contactPhone: string;
    enforcementBodyUrl: string;
  };
}) {
  const [form, setForm] = useState(props.initial);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/organisation", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Update failed.");
        return;
      }
      setMessage("Organisation saved.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="max-w-xl space-y-4 rounded-2xl border border-border bg-white p-6" onSubmit={onSubmit}>
      <div>
        <Label htmlFor="name">Display name</Label>
        <Input
          id="name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>
      <div>
        <Label htmlFor="legalName">Legal name</Label>
        <Input
          id="legalName"
          value={form.legalName}
          onChange={(e) => setForm({ ...form, legalName: e.target.value })}
        />
      </div>
      <div>
        <Label htmlFor="country">Country</Label>
        <Select
          id="country"
          value={form.country}
          onChange={(e) => setForm({ ...form, country: e.target.value })}
        >
          {COUNTRY_OPTIONS.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <Label htmlFor="contactEmail">Contact email</Label>
        <Input
          id="contactEmail"
          type="email"
          value={form.contactEmail}
          onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
        />
      </div>
      <div>
        <Label htmlFor="contactPhone">Contact phone</Label>
        <Input
          id="contactPhone"
          value={form.contactPhone}
          onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
        />
      </div>
      <div>
        <Label htmlFor="enforcementBodyUrl">Enforcement body URL</Label>
        <Input
          id="enforcementBodyUrl"
          value={form.enforcementBodyUrl}
          onChange={(e) =>
            setForm({ ...form, enforcementBodyUrl: e.target.value })
          }
        />
      </div>
      {error ? <p className="text-sm text-danger" role="alert">{error}</p> : null}
      {message ? <p className="text-sm text-success" role="status">{message}</p> : null}
      <Button type="submit" disabled={loading}>
        {loading ? "Saving…" : "Save organisation"}
      </Button>
    </form>
  );
}
