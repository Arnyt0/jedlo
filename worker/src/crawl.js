import { nanoid } from "nanoid";
import { scanUrl } from "./scan.js";

const CONCURRENCY = 3;
const PAGE_TIMEOUT_MS = 30_000;
const POLITE_DELAY_MS = 400;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function mapPool(items, limit, worker) {
  const results = new Array(items.length);
  let index = 0;
  async function run() {
    while (index < items.length) {
      const current = index++;
      results[current] = await worker(items[current], current);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
  return results;
}

/**
 * Poll queued scans, crawl same-origin links breadth-first up to max_pages,
 * respect a polite delay, write scan_pages + findings.
 */
export async function processQueuedScans(sql) {
  const queued = await sql`
    SELECT id, site_id, max_pages
    FROM scans
    WHERE status = 'queued'
    ORDER BY created_at ASC
    LIMIT 1
  `;

  if (!queued.length) return;

  const job = queued[0];
  const sites = await sql`SELECT base_url FROM sites WHERE id = ${job.site_id}`;
  if (!sites.length) {
    await sql`
      UPDATE scans
      SET status = 'failed', error_message = 'Site not found', finished_at = now()
      WHERE id = ${job.id}
    `;
    return;
  }

  const startUrl = sites[0].base_url;
  const maxPages = Math.max(1, Math.min(Number(job.max_pages || 1), 100));

  await sql`
    UPDATE scans
    SET status = 'running', started_at = now(), error_message = null
    WHERE id = ${job.id}
  `;

  console.info(`[worker] scan ${job.id} starting ${startUrl} (max ${maxPages})`);

  const queue = [startUrl];
  const seen = new Set();
  const pageJobs = [];

  while (queue.length && pageJobs.length < maxPages) {
    const next = queue.shift();
    if (!next || seen.has(next)) continue;
    seen.add(next);
    pageJobs.push(next);
  }

  // First page always; discover more links while scanning in waves.
  const pagesToScan = [];
  const discovered = new Set([startUrl]);
  const frontier = [startUrl];

  while (frontier.length && pagesToScan.length < maxPages) {
    const batch = [];
    while (frontier.length && batch.length < CONCURRENCY && pagesToScan.length + batch.length < maxPages) {
      const url = frontier.shift();
      if (!url || pagesToScan.includes(url) || batch.includes(url)) continue;
      batch.push(url);
    }
    if (!batch.length) break;

    const batchResults = await mapPool(batch, CONCURRENCY, async (url) => {
      await sleep(POLITE_DELAY_MS);
      const result = await scanUrl(url, { timeoutMs: PAGE_TIMEOUT_MS });
      return { url, result };
    });

    for (const item of batchResults) {
      pagesToScan.push(item);
      for (const link of item.result.links || []) {
        if (!discovered.has(link) && discovered.size < maxPages * 3) {
          discovered.add(link);
          frontier.push(link);
        }
      }
    }
  }

  let scanned = 0;
  for (const { url, result } of pagesToScan) {
    const pageId = nanoid();
    const status = result.skipped ? "skipped" : result.error && !result.findings.length ? "failed" : "scanned";

    await sql`
      INSERT INTO scan_pages (id, scan_id, url, status, error_message)
      VALUES (
        ${pageId},
        ${job.id},
        ${url},
        ${status},
        ${result.error || null}
      )
    `;

    if (status === "scanned") scanned += 1;

    for (const finding of result.findings) {
      const sample = finding.samples?.[0];
      await sql`
        INSERT INTO findings (
          id, scan_page_id, rule_id, impact, wcag_criteria,
          selector, html_snippet, help_url, help
        ) VALUES (
          ${nanoid()},
          ${pageId},
          ${finding.ruleId},
          ${finding.impact},
          ${finding.wcagCriteria?.length ? finding.wcagCriteria : finding.wcag || []},
          ${sample?.selector || null},
          ${sample?.htmlSnippet || null},
          ${finding.helpUrl || null},
          ${finding.help || null}
        )
      `;
    }
  }

  await sql`
    UPDATE scans
    SET status = 'completed',
        finished_at = now(),
        pages_scanned = ${scanned}
    WHERE id = ${job.id}
  `;

  console.info(`[worker] scan ${job.id} completed (${scanned} pages)`);
}
