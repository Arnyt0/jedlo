import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const IMPACTS = new Set(["critical", "serious", "moderate", "minor"]);

/**
 * Run axe-core against a single URL.
 * Concurrency / timeouts are enforced by the caller for crawls.
 */
export async function scanUrl(url, { timeoutMs = 30_000 } = {}) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent:
      "AccessDossierBot/0.1 (+https://accessdossier.eu; accessibility documentation scanner)",
  });
  const page = await context.newPage();

  try {
    const response = await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: timeoutMs,
    });

    const contentType = response?.headers()["content-type"] || "";
    if (contentType && !contentType.includes("text/html")) {
      return {
        findings: [],
        axeVersion: null,
        error: `Skipped non-HTML content-type: ${contentType}`,
        skipped: true,
        finalUrl: page.url(),
        links: [],
      };
    }

    const axe = new AxeBuilder({ page }).withTags([
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
    ]);
    const results = await axe.analyze();

    const findings = results.violations.map((v) => ({
      ruleId: v.id,
      impact: IMPACTS.has(v.impact) ? v.impact : "moderate",
      help: v.help,
      helpUrl: v.helpUrl,
      wcag: (v.tags || [])
        .filter((t) => /^wcag\d/i.test(t))
        .map((t) => t.replace(/^wcag/i, "").replace(/([a-z])/gi, ".$1").replace(/^\./, "") || t),
      wcagCriteria: (v.tags || []).filter((t) => /wcag\d{1,3}[a-z]{1,2}/i.test(t)),
      nodes: v.nodes.length,
      samples: v.nodes.slice(0, 5).map((n) => ({
        selector: Array.isArray(n.target) ? n.target.join(" ") : String(n.target || ""),
        htmlSnippet: (n.html || "").slice(0, 500),
      })),
    }));

    const origin = new URL(page.url()).origin;
    const hrefs = await page.$$eval("a[href]", (anchors) =>
      anchors.map((a) => a.href).filter(Boolean)
    );
    const links = [
      ...new Set(
        hrefs
          .map((href) => {
            try {
              const u = new URL(href);
              u.hash = "";
              return u.toString();
            } catch {
              return null;
            }
          })
          .filter((href) => href && href.startsWith(origin))
      ),
    ];

    return {
      findings,
      axeVersion: results.testEngine?.version || null,
      error: null,
      skipped: false,
      finalUrl: page.url(),
      links,
    };
  } catch (error) {
    return {
      findings: [],
      axeVersion: null,
      error: error instanceof Error ? error.message : "Scan failed",
      skipped: false,
      finalUrl: url,
      links: [],
    };
  } finally {
    await context.close();
    await browser.close();
  }
}
