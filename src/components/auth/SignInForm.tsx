"use client";

import Link from "next/link";
import { FormEvent, useId, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { authClient } from "@/lib/auth-client";

export function SignInForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    const trimmed = email.trim().toLowerCase();
    if (!trimmed) {
      setError("Email is required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const result = await authClient.signIn.magicLink({
        email: trimmed,
        callbackURL: "/app",
        name: trimmed.split("@")[0],
      });
      if (result.error) {
        setError(result.error.message || "Could not send sign-in link.");
        return;
      }
      setSent(true);
    } catch {
      setError("Could not send sign-in link. Try again.");
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <Alert variant="success" title="Check your email">
        If an account can be created for <strong>{email}</strong>, a sign-in
        link is on its way. In local development the link is also printed in
        the server console. The link expires in 15 minutes.
      </Alert>
    );
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit} noValidate>
      <Alert variant="info" title="Passwordless sign-in">
        AccessDossier uses email magic links only — no passwords to forget or
        leak.
      </Alert>

      <div>
        <Label htmlFor={`${id}-email`} required>
          Work email
        </Label>
        <Input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={!!error}
          aria-describedby={error ? `${id}-email-error` : undefined}
        />
        {error ? (
          <p id={`${id}-email-error`} className="mt-1 text-sm text-danger" role="alert">
            {error}
          </p>
        ) : null}
      </div>

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Sending link…" : "Email me a sign-in link"}
      </Button>

      <p className="text-sm text-muted-foreground">
        Free tools stay free —{" "}
        <Link href="/statement-generator" className="font-semibold underline">
          statement generator
        </Link>{" "}
        and{" "}
        <Link href="/checker" className="font-semibold underline">
          checker
        </Link>{" "}
        never require an account.
      </p>
    </form>
  );
}
