"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { COUNTRY_OPTIONS, getEnforcementBody } from "@/lib/enforcement-bodies";
import {
  COMPLIANCE_LABELS,
  DEFAULT_STATEMENT,
  NonConformanceReason,
  StatementData,
  clearStatement,
  createNonConformance,
  loadStatement,
  saveStatement,
} from "@/lib/statement";
import {
  buildStatementHtml,
  buildStatementMarkdown,
} from "@/lib/statement-output";

const STEPS = [
  "Organisation",
  "Compliance status",
  "Non-accessible content",
  "Preparation",
  "Feedback & enforcement",
  "Your statement",
] as const;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-sm text-danger" role="alert">
      {message}
    </p>
  );
}

export function StatementWizard() {
  const formId = useId();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<StatementData>(DEFAULT_STATEMENT);
  const [hydrated, setHydrated] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState<"html" | "md" | null>(null);

  useEffect(() => {
    const saved = loadStatement();
    if (saved) setData(saved);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveStatement(data);
  }, [data, hydrated]);

  const markdown = useMemo(() => buildStatementMarkdown(data), [data]);
  const html = useMemo(() => buildStatementHtml(data), [data]);
  const enforcement = getEnforcementBody(data.country);

  const showFullComplianceWarning =
    data.complianceStatus === "full" &&
    (data.criticalIssueCount ?? 0) > 0;

  function update<K extends keyof StatementData>(key: K, value: StatementData[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  function validateStep(current: number): boolean {
    const nextErrors: Record<string, string> = {};

    if (current === 0) {
      if (!data.legalName.trim()) nextErrors.legalName = "Legal name is required.";
      if (!data.websiteUrl.trim()) nextErrors.websiteUrl = "Website URL is required.";
      else if (!/^https?:\/\//i.test(data.websiteUrl.trim())) {
        nextErrors.websiteUrl = "Enter a full URL starting with https://";
      }
      if (!data.country) nextErrors.country = "Select a country.";
      if (!data.contactEmail.trim()) {
        nextErrors.contactEmail = "Contact email is required.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contactEmail.trim())) {
        nextErrors.contactEmail = "Enter a valid email address.";
      }
    }

    if (current === 1) {
      if (!data.complianceStatus) {
        nextErrors.complianceStatus = "Select a compliance status. You declare this — the tool does not.";
      }
    }

    if (current === 2) {
      if (
        data.complianceStatus !== "full" &&
        !data.nonConformances.some((n) => n.description.trim())
      ) {
        nextErrors.nonConformances =
          "Add at least one non-accessible content item, or choose fully compliant if that is your self-declaration.";
      }
    }

    if (current === 3) {
      if (!data.datePrepared) nextErrors.datePrepared = "Date prepared is required.";
      if (!data.dateLastReviewed) {
        nextErrors.dateLastReviewed = "Date last reviewed is required.";
      }
      if (!data.evaluationMethod) {
        nextErrors.evaluationMethod = "Select an evaluation method.";
      }
    }

    if (current === 4) {
      if (!data.feedbackContact.trim()) {
        nextErrors.feedbackContact = "Feedback contact is required.";
      }
      if (!data.responseTime.trim()) {
        nextErrors.responseTime = "State an expected response time.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function goNext() {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function goBack() {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  }

  async function copyText(kind: "html" | "md") {
    const text = kind === "html" ? html : markdown;
    await navigator.clipboard.writeText(text);
    setCopied(kind);
    window.setTimeout(() => setCopied(null), 2000);
  }

  function resetWizard() {
    clearStatement();
    setData(DEFAULT_STATEMENT);
    setStep(0);
    setErrors({});
  }

  if (!hydrated) {
    return (
      <p className="text-muted-foreground" role="status">
        Loading wizard…
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <ol className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6" aria-label="Wizard progress">
        {STEPS.map((label, index) => {
          const current = index === step;
          const done = index < step;
          return (
            <li
              key={label}
              className={`rounded-lg border px-3 py-2 text-sm ${
                current
                  ? "border-primary bg-accent font-semibold text-primary"
                  : done
                    ? "border-border bg-muted text-foreground"
                    : "border-border text-muted-foreground"
              }`}
              aria-current={current ? "step" : undefined}
            >
              <span className="block text-xs uppercase tracking-wide opacity-80">
                Step {index + 1}
              </span>
              {label}
            </li>
          );
        })}
      </ol>

      <Alert variant="info" title="This tool documents — it does not certify">
        You are producing your own self-declared Accessibility Statement based on
        your own findings. AccessDossier is not an auditor and does not warrant
        that any site is legally compliant.
      </Alert>

      {step < 5 ? (
        <form
          className="space-y-6 rounded-[1.5rem] border-[3px] border-ink bg-white p-6 shadow-[6px_6px_0_#12122a]"
          onSubmit={(e) => {
            e.preventDefault();
            goNext();
          }}
          noValidate
        >
          <h2 className="text-xl font-bold">{STEPS[step]}</h2>

          {step === 0 ? (
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor={`${formId}-legalName`} required>
                  Organisation legal name
                </Label>
                <Input
                  id={`${formId}-legalName`}
                  value={data.legalName}
                  onChange={(e) => update("legalName", e.target.value)}
                  error={!!errors.legalName}
                  aria-describedby={errors.legalName ? `${formId}-legalName-error` : undefined}
                  autoComplete="organization"
                />
                <FieldError id={`${formId}-legalName-error`} message={errors.legalName} />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor={`${formId}-websiteUrl`} required>
                  Website URL
                </Label>
                <Input
                  id={`${formId}-websiteUrl`}
                  type="url"
                  placeholder="https://example.com"
                  value={data.websiteUrl}
                  onChange={(e) => update("websiteUrl", e.target.value)}
                  error={!!errors.websiteUrl}
                  aria-describedby={errors.websiteUrl ? `${formId}-websiteUrl-error` : undefined}
                />
                <FieldError id={`${formId}-websiteUrl-error`} message={errors.websiteUrl} />
              </div>
              <div>
                <Label htmlFor={`${formId}-country`} required>
                  Country
                </Label>
                <Select
                  id={`${formId}-country`}
                  value={data.country}
                  onChange={(e) => update("country", e.target.value)}
                  error={!!errors.country}
                  aria-describedby={errors.country ? `${formId}-country-error` : undefined}
                >
                  <option value="">Select country</option>
                  {COUNTRY_OPTIONS.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </Select>
                <FieldError id={`${formId}-country-error`} message={errors.country} />
              </div>
              <div>
                <Label htmlFor={`${formId}-contactEmail`} required>
                  Contact email
                </Label>
                <Input
                  id={`${formId}-contactEmail`}
                  type="email"
                  value={data.contactEmail}
                  onChange={(e) => update("contactEmail", e.target.value)}
                  error={!!errors.contactEmail}
                  aria-describedby={errors.contactEmail ? `${formId}-contactEmail-error` : undefined}
                  autoComplete="email"
                />
                <FieldError id={`${formId}-contactEmail-error`} message={errors.contactEmail} />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor={`${formId}-contactPhone`}>Contact phone (optional)</Label>
                <Input
                  id={`${formId}-contactPhone`}
                  type="tel"
                  value={data.contactPhone}
                  onChange={(e) => update("contactPhone", e.target.value)}
                  autoComplete="tel"
                />
              </div>
            </div>
          ) : null}

          {step === 1 ? (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                <strong>You</strong> declare the compliance status. The tool never
                picks this for you. It can warn, but it will not block your choice.
              </p>
              <fieldset>
                <legend className="mb-3 text-sm font-semibold">
                  Compliance with EN 301 549 / WCAG 2.2 AA{" "}
                  <span className="text-danger" aria-hidden="true">
                    *
                  </span>
                </legend>
                <div className="space-y-3">
                  {(
                    Object.entries(COMPLIANCE_LABELS) as Array<
                      [keyof typeof COMPLIANCE_LABELS, string]
                    >
                  ).map(([value, label]) => (
                    <label
                      key={value}
                      className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 hover:bg-muted"
                    >
                      <input
                        type="radio"
                        name="complianceStatus"
                        value={value}
                        checked={data.complianceStatus === value}
                        onChange={() => update("complianceStatus", value)}
                        className="mt-1 h-4 w-4"
                      />
                      <span>
                        <span className="font-semibold capitalize">{label}</span>
                        <span className="mt-1 block text-sm text-muted-foreground">
                          {value === "full" &&
                            "You believe the website fully meets the applicable requirements."}
                          {value === "partial" &&
                            "Some requirements are not met; list them in the next step."}
                          {value === "none" &&
                            "The website does not currently meet the applicable requirements."}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
                <FieldError
                  id={`${formId}-compliance-error`}
                  message={errors.complianceStatus}
                />
              </fieldset>

              <div>
                <Label htmlFor={`${formId}-critical`}>
                  Optional: critical issues found in a recent automated scan
                </Label>
                <Input
                  id={`${formId}-critical`}
                  type="number"
                  min={0}
                  value={data.criticalIssueCount ?? 0}
                  onChange={(e) =>
                    update("criticalIssueCount", Number(e.target.value) || 0)
                  }
                />
                <p className="mt-1 text-sm text-muted-foreground">
                  Used only to show a warning if you select “fully compliant”.
                  Automated testing detects roughly 25–33% of WCAG issues.
                </p>
              </div>

              {showFullComplianceWarning ? (
                <Alert variant="warning" title="Unlikely to be accurate" role="alert">
                  Your session notes {(data.criticalIssueCount ?? 0)} critical
                  automated issue
                  {(data.criticalIssueCount ?? 0) === 1 ? "" : "s"}. Declaring
                  “fully compliant” is unlikely to be accurate. You can still
                  continue — the declaration remains yours.
                </Alert>
              ) : null}
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Itemise non-accessible content. Each entry needs a reason:
                non-conformance, disproportionate burden, or outside scope.
              </p>
              {errors.nonConformances ? (
                <FieldError
                  id={`${formId}-nc-error`}
                  message={errors.nonConformances}
                />
              ) : null}
              {data.nonConformances.map((item, index) => (
                <fieldset
                  key={item.id}
                  className="space-y-3 rounded-xl border border-border p-4"
                >
                  <legend className="px-1 font-semibold">
                    Item {index + 1}
                  </legend>
                  <div>
                    <Label htmlFor={`${formId}-desc-${item.id}`} required>
                      Description
                    </Label>
                    <Textarea
                      id={`${formId}-desc-${item.id}`}
                      value={item.description}
                      onChange={(e) => {
                        const value = e.target.value;
                        update(
                          "nonConformances",
                          data.nonConformances.map((n) =>
                            n.id === item.id ? { ...n, description: value } : n
                          )
                        );
                      }}
                    />
                  </div>
                  <div>
                    <Label htmlFor={`${formId}-reason-${item.id}`} required>
                      Reason
                    </Label>
                    <Select
                      id={`${formId}-reason-${item.id}`}
                      value={item.reason}
                      onChange={(e) => {
                        const value = e.target.value as NonConformanceReason;
                        update(
                          "nonConformances",
                          data.nonConformances.map((n) =>
                            n.id === item.id ? { ...n, reason: value } : n
                          )
                        );
                      }}
                    >
                      <option value="non_conformance">Non-conformance</option>
                      <option value="disproportionate_burden">
                        Disproportionate burden
                      </option>
                      <option value="out_of_scope">Outside scope of legislation</option>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor={`${formId}-alt-${item.id}`}>
                      Accessible alternative (optional)
                    </Label>
                    <Input
                      id={`${formId}-alt-${item.id}`}
                      value={item.alternativeText}
                      onChange={(e) => {
                        const value = e.target.value;
                        update(
                          "nonConformances",
                          data.nonConformances.map((n) =>
                            n.id === item.id
                              ? { ...n, alternativeText: value }
                              : n
                          )
                        );
                      }}
                    />
                  </div>
                  <div>
                    <Label htmlFor={`${formId}-wcag-${item.id}`}>
                      WCAG success criteria (optional)
                    </Label>
                    <Input
                      id={`${formId}-wcag-${item.id}`}
                      placeholder="e.g. 1.1.1, 1.4.3"
                      value={item.wcagRefs}
                      onChange={(e) => {
                        const value = e.target.value;
                        update(
                          "nonConformances",
                          data.nonConformances.map((n) =>
                            n.id === item.id ? { ...n, wcagRefs: value } : n
                          )
                        );
                      }}
                    />
                  </div>
                  {data.nonConformances.length > 1 ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        update(
                          "nonConformances",
                          data.nonConformances.filter((n) => n.id !== item.id)
                        )
                      }
                    >
                      Remove item
                    </Button>
                  ) : null}
                </fieldset>
              ))}
              <Button
                variant="secondary"
                onClick={() =>
                  update("nonConformances", [
                    ...data.nonConformances,
                    createNonConformance(),
                  ])
                }
              >
                Add another item
              </Button>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor={`${formId}-datePrepared`} required>
                  Date prepared
                </Label>
                <Input
                  id={`${formId}-datePrepared`}
                  type="date"
                  value={data.datePrepared}
                  onChange={(e) => update("datePrepared", e.target.value)}
                  error={!!errors.datePrepared}
                  aria-describedby={
                    errors.datePrepared ? `${formId}-datePrepared-error` : undefined
                  }
                />
                <FieldError
                  id={`${formId}-datePrepared-error`}
                  message={errors.datePrepared}
                />
              </div>
              <div>
                <Label htmlFor={`${formId}-dateLastReviewed`} required>
                  Date last reviewed
                </Label>
                <Input
                  id={`${formId}-dateLastReviewed`}
                  type="date"
                  value={data.dateLastReviewed}
                  onChange={(e) => update("dateLastReviewed", e.target.value)}
                  error={!!errors.dateLastReviewed}
                  aria-describedby={
                    errors.dateLastReviewed
                      ? `${formId}-dateLastReviewed-error`
                      : undefined
                  }
                />
                <FieldError
                  id={`${formId}-dateLastReviewed-error`}
                  message={errors.dateLastReviewed}
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor={`${formId}-method`} required>
                  Evaluation method
                </Label>
                <Select
                  id={`${formId}-method`}
                  value={data.evaluationMethod}
                  onChange={(e) =>
                    update(
                      "evaluationMethod",
                      e.target.value as StatementData["evaluationMethod"]
                    )
                  }
                  error={!!errors.evaluationMethod}
                  aria-describedby={
                    errors.evaluationMethod ? `${formId}-method-error` : undefined
                  }
                >
                  <option value="">Select method</option>
                  <option value="self_assessment">Self-assessment</option>
                  <option value="third_party">Third-party evaluation</option>
                </Select>
                <FieldError
                  id={`${formId}-method-error`}
                  message={errors.evaluationMethod}
                />
              </div>
            </div>
          ) : null}

          {step === 4 ? (
            <div className="space-y-5">
              <div>
                <Label htmlFor={`${formId}-feedback`} required>
                  Feedback contact
                </Label>
                <Input
                  id={`${formId}-feedback`}
                  value={data.feedbackContact}
                  onChange={(e) => update("feedbackContact", e.target.value)}
                  placeholder={data.contactEmail || "accessibility@example.com"}
                  error={!!errors.feedbackContact}
                  aria-describedby={
                    errors.feedbackContact ? `${formId}-feedback-error` : undefined
                  }
                />
                <FieldError
                  id={`${formId}-feedback-error`}
                  message={errors.feedbackContact}
                />
              </div>
              <div>
                <Label htmlFor={`${formId}-response`} required>
                  Stated response time
                </Label>
                <Input
                  id={`${formId}-response`}
                  value={data.responseTime}
                  onChange={(e) => update("responseTime", e.target.value)}
                  error={!!errors.responseTime}
                  aria-describedby={
                    errors.responseTime ? `${formId}-response-error` : undefined
                  }
                />
                <FieldError
                  id={`${formId}-response-error`}
                  message={errors.responseTime}
                />
              </div>

              <Alert variant="info" title="National enforcement body">
                {enforcement ? (
                  <>
                    <p>
                      Based on <strong>{enforcement.countryName}</strong>, we
                      suggest:
                    </p>
                    <p className="mt-2">
                      <strong>{enforcement.authorityName}</strong>
                    </p>
                    <p className="mt-1">
                      <a
                        href={enforcement.url}
                        className="underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {enforcement.url}
                      </a>
                    </p>
                    <p className="mt-3">
                      Confirm this is the correct competent authority for your
                      jurisdiction before publishing. These details need periodic
                      verification.
                    </p>
                    {enforcement.notes ? (
                      <p className="mt-2 text-muted-foreground">{enforcement.notes}</p>
                    ) : null}
                  </>
                ) : (
                  <p>Select a country in step 1 to auto-fill the enforcement body.</p>
                )}
              </Alert>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <Button variant="secondary" onClick={goBack} disabled={step === 0}>
              Back
            </Button>
            <Button type="submit">
              {step === 4 ? "Generate statement" : "Continue"}
            </Button>
          </div>
        </form>
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">Your Accessibility Statement</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Copy the HTML or Markdown below into your website. Publishing to
                  a hosted, versioned URL is available on paid plans.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" onClick={() => setStep(0)}>
                  Edit answers
                </Button>
                <Button variant="ghost" onClick={resetWizard}>
                  Start over
                </Button>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-border bg-slate-50 p-5">
              <article
                className="prose-guide max-w-none"
                dangerouslySetInnerHTML={{
                  __html: html
                    .replace(/^<!--[\s\S]*?-->\n?/, "")
                    .replace(
                      'class="accessibility-statement"',
                      'class="accessibility-statement space-y-2"'
                    ),
                }}
              />
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="font-semibold">Semantic HTML</h3>
                  <Button size="sm" variant="secondary" onClick={() => copyText("html")}>
                    {copied === "html" ? "Copied" : "Copy HTML"}
                  </Button>
                </div>
                <Textarea
                  readOnly
                  rows={14}
                  value={html}
                  aria-label="Generated HTML statement"
                  className="font-mono text-sm"
                />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="font-semibold">Markdown</h3>
                  <Button size="sm" variant="secondary" onClick={() => copyText("md")}>
                    {copied === "md" ? "Copied" : "Copy Markdown"}
                  </Button>
                </div>
                <Textarea
                  readOnly
                  rows={14}
                  value={markdown}
                  aria-label="Generated Markdown statement"
                  className="font-mono text-sm"
                />
              </div>
            </div>
          </div>

          <Alert variant="success" title="Want a hosted, dated statement URL?">
            Paid plans publish your statement to a stable public page with version
            history — the format regulators expect. The free generator always
            remains ungated.{" "}
            <a href="/pricing" className="font-semibold underline">
              See pricing
            </a>
            .
          </Alert>
        </div>
      )}
    </div>
  );
}
