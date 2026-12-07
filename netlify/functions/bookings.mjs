// Bookings server for Laya's website.
//
//   POST   /api/bookings          anyone (the booking page)  -> saves a booking
//   GET    /api/bookings          admins only                -> lists all bookings
//   PATCH  /api/bookings?id=...   admins only                -> updates status, notes, quote
//   DELETE /api/bookings?id=...   admins only                -> deletes a booking
//
// Bookings are stored in Netlify Blobs (free, built into Netlify).
// "Admins" are the people invited through Netlify Identity (invite-only).

import { getStore } from "@netlify/blobs";

export const config = { path: "/api/bookings" };

const STATUSES = ["New", "Contacted", "Confirmed", "Advance paid", "Done", "Not available", "Cancelled"];
const FIELDS = {
  ref: 40, name: 120, phone: 40, email: 160, service: 160, events: 300, date: 10, time: 40,
  venue: 300, people: 4, vibe: 60, trial: 40, notes: 2000, inspiration: 500, heard: 80,
};

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

const store = () => getStore({ name: "bookings", consistency: "strong" });

// Checks the Netlify Identity token by asking the site's own Identity service.
async function adminUser(req) {
  const auth = req.headers.get("authorization") || "";
  if (!/^Bearer\s+\S+/.test(auth)) return null;
  const origin = new URL(req.url).origin;
  try {
    const r = await fetch(`${origin}/.netlify/identity/user`, { headers: { authorization: auth } });
    if (!r.ok) return null;
    const u = await r.json();
    return u && u.email ? u : null;
  } catch {
    return null;
  }
}

async function readBody(req) {
  const text = await req.text();
  if (text.length > 20000) throw new Error("too_large");
  const type = req.headers.get("content-type") || "";
  if (type.includes("application/json")) return JSON.parse(text || "{}");
  return Object.fromEntries(new URLSearchParams(text));
}

function clean(input) {
  const out = {};
  for (const [k, max] of Object.entries(FIELDS)) {
    out[k] = String(input[k] ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
  }
  return out;
}

async function create(req) {
  let body;
  try { body = await readBody(req); } catch { return json(400, { error: "Invalid request" }); }
  if (body["bot-field"]) return json(200, { ok: true }); // spam trap: pretend success
  const b = clean(body);
  if (!b.name || b.phone.replace(/\D/g, "").length < 10) return json(400, { error: "Name and a valid phone number are required" });
  if (b.date && !/^\d{4}-\d{2}-\d{2}$/.test(b.date)) b.date = "";
  const now = new Date();
  const id = `${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`;
  const record = { id, ...b, status: "New", adminNotes: "", quote: "", createdAt: now.toISOString(), updatedAt: now.toISOString() };
  await store().setJSON(id, record);
  return json(201, { ok: true, id, ref: b.ref });
}

async function list() {
  const s = store();
  const { blobs } = await s.list();
  const items = (await Promise.all(blobs.map((b) => s.get(b.key, { type: "json" })))).filter(Boolean);
  items.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  return json(200, { bookings: items });
}

async function update(req, id) {
  const s = store();
  const current = await s.get(id, { type: "json" });
  if (!current) return json(404, { error: "Booking not found" });
  let body;
  try { body = await readBody(req); } catch { return json(400, { error: "Invalid request" }); }
  const next = { ...current };
  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) return json(400, { error: "Unknown status" });
    next.status = body.status;
  }
  if (body.adminNotes !== undefined) next.adminNotes = String(body.adminNotes).slice(0, 4000);
  if (body.quote !== undefined) next.quote = String(body.quote).slice(0, 60);
  next.updatedAt = new Date().toISOString();
  await s.setJSON(id, next);
  return json(200, { booking: next });
}

export default async (req) => {
  const url = new URL(req.url);
  const id = url.searchParams.get("id") || "";

  if (req.method === "POST") return create(req);

  const user = await adminUser(req);
  if (!user) return json(401, { error: "Please log in" });

  if (req.method === "GET") return list();
  if (!/^[\w-]{6,60}$/.test(id)) return json(400, { error: "Missing booking id" });
  if (req.method === "PATCH") return update(req, id);
  if (req.method === "DELETE") {
    await store().delete(id);
    return json(200, { ok: true });
  }
  return json(405, { error: "Method not allowed" });
};
