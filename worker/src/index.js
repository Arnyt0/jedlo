import "dotenv/config";
import http from "node:http";
import { nanoid } from "nanoid";
import postgres from "postgres";
import { scanUrl } from "./scan.js";
import { processQueuedScans } from "./crawl.js";

const PORT = Number(process.env.PORT || 8787);
const DATABASE_URL = process.env.DATABASE_URL;
const WORKER_SECRET = process.env.WORKER_SECRET || "dev-worker-secret";
const POLL_MS = Number(process.env.WORKER_POLL_MS || 5000);

if (!DATABASE_URL) {
  console.error("DATABASE_URL is required");
  process.exit(1);
}

const sql = postgres(DATABASE_URL, { max: 5 });

function authorize(req) {
  const header = req.headers["authorization"] || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  return token === WORKER_SECRET;
}

async function readJson(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function send(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(payload),
  });
  res.end(payload);
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/health") {
      return send(res, 200, { ok: true, service: "accessdossier-worker" });
    }

    if (!authorize(req)) {
      return send(res, 401, { error: "Unauthorized" });
    }

    if (req.method === "POST" && req.url === "/v1/scan") {
      const body = await readJson(req);
      const url = String(body.url || "").trim();
      if (!/^https?:\/\//i.test(url)) {
        return send(res, 400, { error: "Provide a valid http(s) URL." });
      }

      const result = await scanUrl(url, {
        timeoutMs: Number(body.timeoutMs || 30_000),
      });

      return send(res, 200, {
        id: nanoid(),
        url,
        scannedAt: new Date().toISOString(),
        findings: result.findings,
        note: "Automated testing detects roughly 25–33% of WCAG issues. Manual testing is required for a complete assessment.",
        axeVersion: result.axeVersion,
        error: result.error || null,
      });
    }

    return send(res, 404, { error: "Not found" });
  } catch (error) {
    console.error(error);
    return send(res, 500, {
      error: error instanceof Error ? error.message : "Worker error",
    });
  }
});

server.listen(PORT, () => {
  console.info(`[worker] listening on :${PORT}`);
});

async function pollLoop() {
  try {
    await processQueuedScans(sql);
  } catch (error) {
    console.error("[worker] poll error", error);
  } finally {
    setTimeout(pollLoop, POLL_MS);
  }
}

pollLoop();
