"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";

export function BillingActions({
  plan,
  allowDevBilling,
}: {
  plan: string;
  allowDevBilling: boolean;
}) {
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function checkout(selected: "solo" | "agency") {
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const response = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: selected }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Checkout unavailable.");
        return;
      }
      if (data.url) window.location.href = data.url;
    } finally {
      setLoading(false);
    }
  }

  async function devActivate(selected: "solo" | "agency") {
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const response = await fetch("/api/billing/dev-activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: selected }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Could not activate.");
        return;
      }
      setMessage(`Activated ${data.plan} (development). Reload to refresh gating.`);
      window.location.reload();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Current effective plan: <strong>{plan}</strong>
      </p>
      <div className="flex flex-wrap gap-3">
        <Button disabled={loading} onClick={() => checkout("solo")}>
          Checkout Solo · €149/yr
        </Button>
        <Button
          variant="secondary"
          disabled={loading}
          onClick={() => checkout("agency")}
        >
          Checkout Agency · €399/yr
        </Button>
      </div>
      {allowDevBilling ? (
        <Alert variant="warning" title="Development billing bypass">
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" variant="secondary" onClick={() => devActivate("solo")}>
              Activate Solo locally
            </Button>
            <Button size="sm" variant="secondary" onClick={() => devActivate("agency")}>
              Activate Agency locally
            </Button>
          </div>
        </Alert>
      ) : null}
      {error ? (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
      {message ? (
        <p className="text-sm text-success" role="status">
          {message}
        </p>
      ) : null}
    </div>
  );
}
