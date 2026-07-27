"use client";

import { FormEvent, useId, useState } from "react";
import { Container } from "@/components/layout/Container";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";

export default function ContactPage() {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    const next: Record<string, string> = {};
    if (!name) next.name = "Name is required.";
    if (!email) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Enter a valid email.";
    }
    if (!message) next.message = "Message is required.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSubmitted(true);
  }

  return (
    <main id="main-content" className="py-12">
      <Container>
        <div className="mx-auto max-w-xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Contact</h1>
          <p className="mt-3 text-muted-foreground">
            Questions about Solo/Agency plans, documentation workflows, or the
            free tools — send a message. This form stores nothing server-side in
            the free-site scaffold; wire it to Resend before launch.
          </p>

          {submitted ? (
            <Alert className="mt-8" variant="success" title="Message captured locally">
              Thanks. In production this will send via email. For now, email
              hello@accessdossier.eu with your request.
            </Alert>
          ) : (
            <form
              className="mt-8 space-y-5 rounded-2xl border border-border bg-white p-6 shadow-sm"
              onSubmit={onSubmit}
              noValidate
            >
              <div>
                <Label htmlFor={`${id}-name`} required>
                  Name
                </Label>
                <Input
                  id={`${id}-name`}
                  name="name"
                  autoComplete="name"
                  error={!!errors.name}
                  aria-describedby={errors.name ? `${id}-name-error` : undefined}
                />
                {errors.name ? (
                  <p id={`${id}-name-error`} className="mt-1 text-sm text-danger" role="alert">
                    {errors.name}
                  </p>
                ) : null}
              </div>
              <div>
                <Label htmlFor={`${id}-email`} required>
                  Email
                </Label>
                <Input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  error={!!errors.email}
                  aria-describedby={errors.email ? `${id}-email-error` : undefined}
                />
                {errors.email ? (
                  <p id={`${id}-email-error`} className="mt-1 text-sm text-danger" role="alert">
                    {errors.email}
                  </p>
                ) : null}
              </div>
              <div>
                <Label htmlFor={`${id}-message`} required>
                  Message
                </Label>
                <Textarea
                  id={`${id}-message`}
                  name="message"
                  error={!!errors.message}
                  aria-describedby={errors.message ? `${id}-message-error` : undefined}
                />
                {errors.message ? (
                  <p id={`${id}-message-error`} className="mt-1 text-sm text-danger" role="alert">
                    {errors.message}
                  </p>
                ) : null}
              </div>
              <Button type="submit">Send message</Button>
            </form>
          )}
        </div>
      </Container>
    </main>
  );
}
