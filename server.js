import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function loadEnvFile() {
  try {
    const raw = await readFile(path.join(__dirname, ".env"), "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const index = trimmed.indexOf("=");
      if (index < 1) continue;
      const key = trimmed.slice(0, index).trim();
      const value = trimmed.slice(index + 1).trim().replace(/^["']|["']$/g, "");
      if (!process.env[key]) process.env[key] = value;
    }
  } catch {
    // .env is optional when environment variables are configured elsewhere.
  }
}

const RESOURCE_ID = "4dbe5667-7b6b-41d7-82af-211562424d9a";
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".ico": "image/x-icon"
};

const rateBuckets = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const bucket = rateBuckets.get(ip) || { start: now, count: 0 };
  if (now - bucket.start > 60_000) {
    bucket.start = now;
    bucket.count = 0;
  }
  bucket.count += 1;
  rateBuckets.set(ip, bucket);
  return bucket.count > 30;
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(JSON.stringify(payload));
}

async function searchMca(query, type) {
  const apiKey = process.env.DATA_GOV_IN_API_KEY;
  if (!apiKey || apiKey === "PASTE_YOUR_API_KEY_HERE") {
    const error = new Error("Missing data.gov.in API key. Add it to your .env file.");
    error.statusCode = 503;
    throw error;
  }

  const base = (process.env.DATA_GOV_IN_BASE_URL || "https://api.data.gov.in/resource")
    .replace(/\/+$/, "");
  const url = new URL(`${base}/${RESOURCE_ID}`);

  url.searchParams.set("api-key", apiKey);
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", "25");
  url.searchParams.set("offset", "0");

  if (type === "identifier") {
    // The MCA open dataset stores CIN and LLPIN values in the CIN field.
    url.searchParams.set("filters[CIN]", query.toUpperCase());
  } else {
    // Important: this resource supports exact field filters, not partial/fuzzy name search.
    url.searchParams.set("filters[CompanyName]", query.toUpperCase());
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);

  let response;
  try {
    response = await fetch(url, {
      method: "GET",
      headers: { "Accept": "application/json" },
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeout);
  }

  const text = await response.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    const error = new Error("The data provider returned an unreadable response.");
    error.statusCode = 502;
    throw error;
  }

  if (!response.ok || body?.status === "error") {
    const error = new Error(
      body?.error ||
      (body?.status === "error" ? body?.message : null) ||
      'Data provider returned HTTP ${response.status}.'
    );

    error.statusCode = response.status === 429 ? 429 : 502;
    throw error;
  }

  if (!Array.isArray(body?.records)) {
    const error = new Error(
      "The API responded, but the response did not contain a valid records array."
    );
    error.statusCode = 502;
    throw error;
  }
  return {
    records: Array.isArray(body.records) ? body.records : [],
    total: Number(body.total ?? body.count ?? 0),
    count: Number(body.count ?? (body.records || []).length),
    updatedDate: body.updated_date || body.updatedDate || null,
    source: "Ministry of Corporate Affairs Company Master Data via data.gov.in"
  };
}

const server = http.createServer(async (req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (requestUrl.pathname === "/api/health") {
    return sendJson(res, 200, {
      ok: true,
      apiKeyConfigured: Boolean(
        process.env.DATA_GOV_IN_API_KEY &&
        process.env.DATA_GOV_IN_API_KEY !== "PASTE_YOUR_API_KEY_HERE"
      )
    });
  }

  if (requestUrl.pathname === "/api/search" && req.method === "GET") {
    const ip = req.socket.remoteAddress || "unknown";
    if (isRateLimited(ip)) {
      return sendJson(res, 429, { error: "Too many searches. Please wait a minute and try again." });
    }

    const query = (requestUrl.searchParams.get("query") || "").trim();
    const type = requestUrl.searchParams.get("type") || "name";

    if (query.length < 3) {
      return sendJson(res, 400, { error: "Enter at least 3 characters." });
    }
    if (query.length > 120) {
      return sendJson(res, 400, { error: "Search query is too long." });
    }
    if (!["name", "identifier"].includes(type)) {
      return sendJson(res, 400, { error: "Unsupported search type." });
    }
    if (/[<>]/.test(query)) {
      return sendJson(res, 400, { error: "Please remove unsupported characters." });
    }

    try {
      const data = await searchMca(query, type);
      return sendJson(res, 200, data);
    } catch (error) {
      const status = error.statusCode || 502;
      const message = error.name === "AbortError"
        ? "The data provider took too long to respond. Please try again."
        : error.message || "Company search failed.";
      return sendJson(res, status, { error: message });
    }
  }

  // Static files: only serve files from this project directory.
  const requested = requestUrl.pathname === "/" ? "/index.html" : requestUrl.pathname;
  const safePath = path.normalize(path.join(__dirname, requested));
  if (!safePath.startsWith(__dirname + path.sep) && safePath !== path.join(__dirname, "index.html")) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  try {
    const content = await readFile(safePath);
    const ext = path.extname(safePath);
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff"
    });
    res.end(content);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
});

await loadEnvFile();
const PORT = Number(process.env.PORT || 3000);
server.listen(PORT, () => {
  console.log(`CIN Scope is running at http://localhost:${PORT}`);
  if (!process.env.DATA_GOV_IN_API_KEY ||
      process.env.DATA_GOV_IN_API_KEY === "PASTE_YOUR_API_KEY_HERE") {
    console.log("Add DATA_GOV_IN_API_KEY to .env before searching.");
  }
});
