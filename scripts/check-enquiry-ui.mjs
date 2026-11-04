import { createServer } from "node:http";
import { acceptEnquiryRequest } from "../src/enquiries/submission.ts";
import { EnquiryConflict } from "../src/enquiries/journal.ts";
import { resolvePublishedVenueContext } from "../src/enquiries/venue-context.ts";
import { isProductionSalesforceTask } from "../src/enquiries/production-salesforce.ts";
import { isProductionStaffMail } from "../src/enquiries/production-mail.ts";

// Browser-only rehearsal against a compiled loopback app. Never forwards a POST,
// dispatches a plan, reads provider credentials, or contacts production providers.
const upstream = new URL(process.argv[2] ?? "http://localhost:3100");
const port = Number(process.argv[3] ?? 3101);
if (upstream.protocol !== "http:" || upstream.username || upstream.password || !["localhost", "127.0.0.1"].includes(upstream.hostname) ||
  !Number.isInteger(port) || port < 1024 || port > 65535 || Number(upstream.port) === port) throw new Error("Distinct loopback app and fixture ports required");
const records = new Map();
let failNext = false;
let attempts = 0;
const server = createServer(async (req, res) => {
  const origin = `http://${req.headers.host}`;
  const url = new URL(req.url, origin);
  const json = (body, status = 200) => { res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" }); res.end(JSON.stringify(body)); };
  try {
    if (url.pathname === "/__fixture" && req.method === "GET") return json({ attempts, saved: records.size,
      records: [...records.values()].map(r => ({ reference: r.reference, kind: r.plan[0].payload.kind, tasks: r.plan.length,
        crmValid: r.plan.some(t => isProductionSalesforceTask(t, r.reference, r.plan)),
        mailValid: r.plan.some(t => isProductionStaffMail(t, r.reference, r.plan)) })) });
    if (url.pathname === "/__fixture/fail-next" && req.method === "POST") { failNext = true; return json({ ready: true }); }
    if (url.pathname === "/api/enquiries/") {
      if (req.method === "GET") return json({ enabled: true, syntheticOnly: false, noticeVersion: "sheets-enquiry-v1", recoveryReady: true });
      if (req.method !== "POST") return json({}, 405);
      const chunks = []; let size = 0;
      for await (const chunk of req) { size += chunk.length; if (size > 16384) return json({}, 413); chunks.push(chunk); }
      const raw = Buffer.concat(chunks).toString();
      const body = JSON.parse(raw);
      if (!body.enquiry?.fullName?.startsWith("TEST ") || !body.enquiry?.email?.endsWith("@example.invalid")) return json({ error: "synthetic-only" }, 422);
      attempts++;
      if (failNext) { failNext = false; return json({ error: "unavailable" }, 503); }
      const result = await acceptEnquiryRequest(new Request(url, { method: "POST", headers: req.headers, body: raw }), {
        syntheticOnly: false, retentionDays: 1, noticeVersion: "sheets-enquiry-v1",
        routing: { sheets: { environment: "production" }, salesforce: { environment: "production" }, staffMail: { transport: "microsoft-production" }, guestMail: null },
        async resolveContext(enquiry, path, locale, key) {
          const normalized = path.replace(/^\/ja(?=\/)/, "").replace(/\/$/, "");
          if (path.startsWith("/ja/") !== (locale === "ja")) return undefined;
          const pageUrl = `https://example.invalid${path}`;
          if (["/managed-housing", "/partner-with-us"].includes(normalized)) return enquiry.kind === (normalized === "/managed-housing" ? "managed-housing" : "partner") ? { pageUrl } : undefined;
          if (/^\/(hotels|service-apartments)\/[a-z0-9-]+$/.test(normalized)) return enquiry.kind === (normalized.startsWith("/hotels/") ? "hotel" : "apartment") ? { pageUrl, propertyId: "fixture", propertyName: "TEST Property" } : undefined;
          if (!["/asagao", "/cafe-breeze", "/banquets"].includes(normalized)) return undefined;
          const response = await fetch(new URL(`/api/venues/?limit=100&depth=1&locale=en`, upstream));
          const venues = (await response.json()).docs;
          const venue = venues.find(v => v.key === key);
          const page = { _status: "published", hero: { venueKey: "klj-asagao" },
            locationPanel: { locations: venues.filter(v => v.venueType === "restaurant" && v.key !== "klj-asagao").map(v => ({ venueKey: v.key })) },
            venues: venues.filter(v => v.venueType === "banquet").map(v => ({ venueKey: v.key })) };
          const context = resolvePublishedVenueContext(normalized, enquiry, key, page, venue);
          return context ? { pageUrl, ...context } : undefined;
        },
        journal: { async accept(value) {
          const old = records.get(value.key);
          if (old && old.payloadHash !== value.payloadHash) throw new EnquiryConflict();
          if (!old) records.set(value.key, value);
          return { reference: (old ?? value).reference, plan: (old ?? value).plan };
        } }, scheduleDelivery() {},
      });
      res.writeHead(result.status, Object.fromEntries(result.headers)); return res.end(await result.text());
    }
    if (req.method !== "GET" && req.method !== "HEAD" || url.pathname.startsWith("/admin")) return json({}, 405);
    const headers = Object.fromEntries(Object.entries(req.headers).filter(([k]) => !["host", "cookie", "authorization", "connection"].includes(k)));
    const response = await fetch(new URL(url.pathname + url.search, upstream), { headers });
    const bytes = Buffer.from(await response.arrayBuffer());
    const outputHeaders = Object.fromEntries([...response.headers].filter(([k]) => !["content-encoding", "content-length", "transfer-encoding", "set-cookie"].includes(k)));
    res.writeHead(response.status, { ...outputHeaders, "Content-Length": bytes.length }); res.end(bytes);
  } catch { json({ error: "fixture-failed" }, 500); }
});
server.listen(port, "127.0.0.1", () => console.log(`Isolated enquiry UI fixture: http://localhost:${port} (synthetic requests; no delivery)`));
process.on("SIGTERM", () => server.close());
