import { NextRequest, NextResponse } from "next/server";
import { isWorkerHealthy, runWorkerSingleScan } from "@/lib/worker-client";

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

  try {
    new URL(url);
  } catch {
    return NextResponse.json({ error: "Invalid URL." }, { status: 400 });
  }

  const healthy = await isWorkerHealthy();
  if (!healthy) {
    return NextResponse.json(
      {
        error:
          "Scan worker is offline. Start it with `npm run worker` (Playwright + axe-core).",
      },
      { status: 503 }
    );
  }

  try {
    const result = await runWorkerSingleScan(url, 30_000);
    return NextResponse.json({
      url: result.url,
      scannedAt: result.scannedAt,
      findings: result.findings.map((f) => ({
        ruleId: f.ruleId,
        impact: f.impact,
        help: f.help,
        helpUrl: f.helpUrl,
        wcag: f.wcagCriteria?.length ? f.wcagCriteria : f.wcag,
        nodes: f.nodes,
      })),
      note:
        result.note ||
        "Automated testing detects roughly 25–33% of WCAG issues. Manual testing is required for a complete assessment.",
      axeVersion: result.axeVersion,
      error: result.error,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Scan failed unexpectedly.",
      },
      { status: 502 }
    );
  }
}
