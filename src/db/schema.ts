/**
 * AccessDossier database schema.
 *
 * Auth tables follow Better Auth's expected Drizzle shape (`user`, `session`,
 * `account`, `verification`). App tables follow the product data model.
 */

import { relations } from "drizzle-orm";
import {
  boolean,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

// --- Better Auth tables ----------------------------------------------------

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at", {
    withTimezone: true,
  }),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at", {
    withTimezone: true,
  }),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// --- App enums -------------------------------------------------------------

export const planEnum = pgEnum("plan", ["free", "solo", "agency"]);
export const membershipRoleEnum = pgEnum("membership_role", [
  "owner",
  "admin",
  "member",
]);
export const statementStatusEnum = pgEnum("statement_status", [
  "draft",
  "published",
]);
export const complianceStatusEnum = pgEnum("compliance_status", [
  "full",
  "partial",
  "none",
]);
export const nonConformanceReasonEnum = pgEnum("non_conformance_reason", [
  "non_conformance",
  "disproportionate_burden",
  "out_of_scope",
]);
export const scanStatusEnum = pgEnum("scan_status", [
  "queued",
  "running",
  "completed",
  "failed",
]);
export const scanPageStatusEnum = pgEnum("scan_page_status", [
  "pending",
  "scanned",
  "skipped",
  "failed",
]);
export const impactEnum = pgEnum("impact", [
  "critical",
  "serious",
  "moderate",
  "minor",
]);
export const manualResultEnum = pgEnum("manual_result", [
  "supports",
  "partially_supports",
  "does_not_support",
  "not_applicable",
]);
export const subscriptionStatusEnum = pgEnum("subscription_status", [
  "trialing",
  "active",
  "past_due",
  "canceled",
  "incomplete",
]);

// --- App tables ------------------------------------------------------------

export const organisations = pgTable("organisations", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  legalName: text("legal_name").notNull(),
  country: text("country").notNull(),
  contactEmail: text("contact_email").notNull(),
  contactPhone: text("contact_phone"),
  enforcementBodyUrl: text("enforcement_body_url"),
  logoUrl: text("logo_url"),
  plan: planEnum("plan").notNull().default("free"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const memberships = pgTable(
  "memberships",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    orgId: text("org_id")
      .notNull()
      .references(() => organisations.id, { onDelete: "cascade" }),
    role: membershipRoleEnum("role").notNull().default("owner"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("memberships_user_org_idx").on(t.userId, t.orgId)]
);

export const sites = pgTable("sites", {
  id: text("id").primaryKey(),
  orgId: text("org_id")
    .notNull()
    .references(() => organisations.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  baseUrl: text("base_url").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const statements = pgTable(
  "statements",
  {
    id: text("id").primaryKey(),
    siteId: text("site_id")
      .notNull()
      .references(() => sites.id, { onDelete: "cascade" }),
    version: integer("version").notNull().default(1),
    status: statementStatusEnum("status").notNull().default("draft"),
    complianceStatus: complianceStatusEnum("compliance_status").notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    slug: text("slug"),
    contentJson: jsonb("content_json").notNull().$type<Record<string, unknown>>(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("statements_slug_idx").on(t.slug)]
);

export const nonConformances = pgTable("non_conformances", {
  id: text("id").primaryKey(),
  statementId: text("statement_id")
    .notNull()
    .references(() => statements.id, { onDelete: "cascade" }),
  description: text("description").notNull(),
  reason: nonConformanceReasonEnum("reason").notNull(),
  alternativeText: text("alternative_text"),
  wcagRefs: text("wcag_refs").array().notNull().default([]),
});

export const scans = pgTable("scans", {
  id: text("id").primaryKey(),
  siteId: text("site_id")
    .notNull()
    .references(() => sites.id, { onDelete: "cascade" }),
  startedAt: timestamp("started_at", { withTimezone: true }),
  finishedAt: timestamp("finished_at", { withTimezone: true }),
  status: scanStatusEnum("status").notNull().default("queued"),
  pagesScanned: integer("pages_scanned").notNull().default(0),
  maxPages: integer("max_pages").notNull().default(1),
  errorMessage: text("error_message"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const scanPages = pgTable("scan_pages", {
  id: text("id").primaryKey(),
  scanId: text("scan_id")
    .notNull()
    .references(() => scans.id, { onDelete: "cascade" }),
  url: text("url").notNull(),
  status: scanPageStatusEnum("status").notNull().default("pending"),
  errorMessage: text("error_message"),
});

export const findings = pgTable("findings", {
  id: text("id").primaryKey(),
  scanPageId: text("scan_page_id")
    .notNull()
    .references(() => scanPages.id, { onDelete: "cascade" }),
  ruleId: text("rule_id").notNull(),
  impact: impactEnum("impact").notNull(),
  wcagCriteria: text("wcag_criteria").array().notNull().default([]),
  selector: text("selector"),
  htmlSnippet: text("html_snippet"),
  helpUrl: text("help_url"),
  help: text("help"),
});

export const manualResults = pgTable("manual_results", {
  id: text("id").primaryKey(),
  siteId: text("site_id")
    .notNull()
    .references(() => sites.id, { onDelete: "cascade" }),
  en301549Clause: text("en301549_clause").notNull(),
  wcagSc: text("wcag_sc").notNull(),
  result: manualResultEnum("result").notNull(),
  notes: text("notes"),
  testedAt: timestamp("tested_at", { withTimezone: true }),
  testedBy: text("tested_by"),
  suggestedFromScan: boolean("suggested_from_scan").notNull().default(false),
  confirmed: boolean("confirmed").notNull().default(false),
});

export const reports = pgTable("reports", {
  id: text("id").primaryKey(),
  siteId: text("site_id")
    .notNull()
    .references(() => sites.id, { onDelete: "cascade" }),
  generatedAt: timestamp("generated_at", { withTimezone: true }).notNull().defaultNow(),
  pdfUrl: text("pdf_url"),
  // Immutable snapshot — never regenerate historical reports from live data.
  snapshotJson: jsonb("snapshot_json").notNull().$type<Record<string, unknown>>(),
});

export const subscriptions = pgTable("subscriptions", {
  id: text("id").primaryKey(),
  orgId: text("org_id")
    .notNull()
    .references(() => organisations.id, { onDelete: "cascade" }),
  provider: text("provider").notNull().default("polar"),
  providerId: text("provider_id").notNull(),
  status: subscriptionStatusEnum("status").notNull(),
  currentPeriodEnd: timestamp("current_period_end", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

// --- Relations (for typed queries) -----------------------------------------

export const userRelations = relations(user, ({ many }) => ({
  sessions: many(session),
  accounts: many(account),
  memberships: many(memberships),
}));

export const organisationsRelations = relations(organisations, ({ many }) => ({
  memberships: many(memberships),
  sites: many(sites),
  subscriptions: many(subscriptions),
}));

export const membershipsRelations = relations(memberships, ({ one }) => ({
  user: one(user, { fields: [memberships.userId], references: [user.id] }),
  organisation: one(organisations, {
    fields: [memberships.orgId],
    references: [organisations.id],
  }),
}));

export const sitesRelations = relations(sites, ({ one, many }) => ({
  organisation: one(organisations, {
    fields: [sites.orgId],
    references: [organisations.id],
  }),
  statements: many(statements),
  scans: many(scans),
  manualResults: many(manualResults),
  reports: many(reports),
}));
