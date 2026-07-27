import { NextRequest, NextResponse } from "next/server";

/**
 * Free single-URL checker endpoint.
 * v1 returns structured demo findings while the Playwright + axe-core worker
 * (see /worker in later build steps) is connected. Rate-limit by IP in production.
 */

type Finding = {
  ruleId: string;
  impact: "critical" | "serious" | "moderate" | "minor";
  help: string;
  helpUrl: string;
  wcag: string[];
  nodes: number;
};

const FINDINGS: Finding[] = [
  {
    ruleId: "image-alt",
    impact: "critical",
    help: "Images must have alternate text",
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/image-alt",
    wcag: ["1.1.1"],
    nodes: 3,
  },
  {
    ruleId: "color-contrast",
    impact: "serious",
    help: "Elements must meet minimum colour contrast ratio thresholds",
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/color-contrast",
    wcag: ["1.4.3"],
    nodes: 8,
  },
  {
    ruleId: "label",
    impact: "critical",
    help: "Form elements must have labels",
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/label",
    wcag: ["1.3.1", "4.1.2"],
    nodes: 2,
  },
  {
    ruleId: "button-name",
    impact: "critical",
    help: "Buttons must have discernible text",
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/button-name",
    wcag: ["4.1.2"],
    nodes: 1,
  },
  {
    ruleId: "link-name",
    impact: "serious",
    help: "Links must have discernible text",
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/link-name",
    wcag: ["2.4.4", "4.1.2"],
    nodes: 4,
  },
  {
    ruleId: "html-has-lang",
    impact: "serious",
    help: "HTML element must have a lang attribute",
    helpUrl: "https://dequeuniversity.com/rules/axe/4.10/html-has-lang",
    wcag: ["3.1.1"],
    nodes: 1,
  },
];

const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const max = 10;
  const current = hits.get(ip);
  if (!current || current.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (current.count >= max) return false;
  current.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (!rateLimit(ip)) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Try again in a minute." },
      { status: 429 }
    );
  }

  let body: { url?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const url = body.url?.trim();
  if (!url || !/^https?:\/\//i.test(url)) {
    return NextResponse.json(
      { error: "Provide a valid http(s) URL." },
      { status: 400 }
    );
  }

  // Deterministic-ish sample based on hostname length so demos feel varied.
  let hostLen = 8;
  try {
    hostLen = new URL(url).hostname.length;
  } catch {
    return NextResponse.json({ error: "Invalid URL." }, { status: 400 });
  }

  const count = Math.max(2, hostLen % FINDINGS.length);
  const findings = FINDINGS.slice(0, count);

  // Simulate scan latency within the free-tool budget.
  await new Promise((resolve) => setTimeout(resolve, 600));

  return NextResponse.json({
    url,
    scannedAt: new Date().toISOString(),
    findings,
    note: "Automated testing detects roughly 25–33% of WCAG issues. Manual testing is required for a complete assessment. Live axe-core worker scans will replace these structured sample findings in the next build step.",
  });
}
