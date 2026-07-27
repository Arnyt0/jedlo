import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { nonConformances, statements } from "@/db/schema";
import { Container } from "@/components/layout/Container";
import { getEnforcementBody } from "@/lib/enforcement-bodies";
import { COMPLIANCE_LABELS, REASON_LABELS } from "@/lib/statement";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const statement = await db.query.statements.findFirst({
    where: eq(statements.slug, slug),
  });
  if (!statement || statement.status !== "published") {
    return { title: "Statement not found" };
  }
  const content = statement.contentJson as Record<string, string>;
  return {
    title: `Accessibility Statement — ${content.legalName || "Published statement"}`,
    description: "Self-declared Accessibility Statement hosted by AccessDossier. Not a certification.",
  };
}

export default async function HostedStatementPage({ params }: Props) {
  const { slug } = await params;
  const statement = await db.query.statements.findFirst({
    where: eq(statements.slug, slug),
  });
  if (!statement || statement.status !== "published") notFound();

  const content = statement.contentJson as Record<string, string>;
  const issues = await db
    .select()
    .from(nonConformances)
    .where(eq(nonConformances.statementId, statement.id));
  const body = getEnforcementBody(content.country || "");

  const versions = await db.query.statements.findMany({
    where: eq(statements.siteId, statement.siteId),
  });
  const publishedVersions = versions
    .filter((v) => v.status === "published" && v.slug)
    .sort((a, b) => b.version - a.version);

  return (
    <main id="main-content" className="py-12">
      <Container>
        <article className="mx-auto max-w-3xl">
          <p className="text-sm text-muted-foreground">
            Hosted Accessibility Statement · version {statement.version}
            {statement.publishedAt
              ? ` · Last reviewed: ${formatDate(statement.publishedAt)}`
              : ""}
          </p>
          <h1 className="mt-2 text-3xl font-bold">Accessibility Statement</h1>
          <p className="mt-4">
            This accessibility statement applies to{" "}
            <a className="underline" href={content.websiteUrl}>
              {content.websiteUrl}
            </a>{" "}
            operated by {content.legalName}.
          </p>

          <h2 className="mt-8 text-2xl font-bold">1. Compliance status</h2>
          <p className="mt-2">
            {content.legalName} is{" "}
            {COMPLIANCE_LABELS[statement.complianceStatus]} with EN 301 549 /
            WCAG 2.2 Level AA.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            This is a self-declared statement based on the organisation&apos;s
            own assessment. It is not a certification and does not constitute
            legal advice.
          </p>

          <h2 className="mt-8 text-2xl font-bold">2. Non-accessible content</h2>
          {issues.length === 0 ? (
            <p className="mt-2">No non-accessible content was itemised for this version.</p>
          ) : (
            <ul className="mt-4 space-y-4">
              {issues.map((issue) => (
                <li key={issue.id} className="rounded-xl border border-border p-4">
                  <p>{issue.description}</p>
                  <p className="mt-2 text-sm">
                    <strong>Reason:</strong> {REASON_LABELS[issue.reason]}
                  </p>
                  {issue.alternativeText ? (
                    <p className="text-sm">
                      <strong>Alternative:</strong> {issue.alternativeText}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          )}

          <h2 className="mt-8 text-2xl font-bold">3. Preparation of this statement</h2>
          <ul className="mt-2 list-disc pl-5">
            <li>Date prepared: {content.datePrepared ? formatDate(content.datePrepared) : "—"}</li>
            <li>
              Date last reviewed:{" "}
              {content.dateLastReviewed
                ? formatDate(content.dateLastReviewed)
                : statement.publishedAt
                  ? formatDate(statement.publishedAt)
                  : "—"}
            </li>
            <li>
              Method:{" "}
              {content.evaluationMethod === "third_party"
                ? "Third-party evaluation"
                : "Self-assessment"}
            </li>
          </ul>

          <h2 className="mt-8 text-2xl font-bold">4. Feedback and contact information</h2>
          <ul className="mt-2 list-disc pl-5">
            <li>Contact: {content.feedbackContact || content.contactEmail}</li>
            <li>Response time: {content.responseTime || "—"}</li>
          </ul>

          <h2 className="mt-8 text-2xl font-bold">5. Enforcement procedure</h2>
          {body ? (
            <>
              <p className="mt-2">{body.authorityName}</p>
              <p>
                <a className="underline" href={body.url}>
                  {body.url}
                </a>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Confirm this is the correct competent authority for your
                jurisdiction.
              </p>
            </>
          ) : (
            <p className="mt-2">See your national enforcement body.</p>
          )}

          <section className="mt-10 border-t border-border pt-6">
            <h2 className="text-xl font-bold">Previous versions</h2>
            <ul className="mt-3 space-y-1 text-sm">
              {publishedVersions.map((v) => (
                <li key={v.id}>
                  <a className="underline" href={`/s/${v.slug}`}>
                    Version {v.version}
                  </a>
                  {v.publishedAt ? ` · ${formatDate(v.publishedAt)}` : ""}
                  {v.id === statement.id ? " (this page)" : ""}
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-10 text-sm text-muted-foreground">
            Hosted by AccessDossier as a documentation aid. Not a certificate of
            compliance.
          </p>
        </article>
      </Container>
    </main>
  );
}
