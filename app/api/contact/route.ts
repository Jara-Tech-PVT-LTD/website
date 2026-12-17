import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const recent = new Map<string, number>();
export async function POST(req: Request) {
  if (
    !req.headers.get("content-type")?.startsWith("application/json") ||
    req.headers.get("sec-fetch-site") === "cross-site"
  )
    return new Response(null, { status: 403 });
  if (Number(req.headers.get("content-length")) > 24000) return new Response(null, { status: 413 });
  const body = await req.json().catch(() => null);
  if (!body || body.honeypot || body.consent !== "on") return new Response(null, { status: 400 });
  const fields = ["name", "email", "company", "type", "message", "callTime"];
  const form = Object.fromEntries(
    fields.map((key) => [key, typeof body[key] === "string" ? body[key].trim() : ""]),
  );
  if (
    fields.some((k) => k !== "callTime" && !form[k]) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ||
    form.message.length < 30 ||
    fields.some((k) => form[k].length > (k === "message" ? 4000 : 200))
  )
    return new Response(null, { status: 400 });
  const now = Date.now();
  for (const [key, time] of recent) if (now - time > 30000) recent.delete(key);
  if (recent.has(form.email.toLowerCase()) || recent.size >= 100)
    return new Response(null, { status: 429 });
  recent.set(form.email.toLowerCase(), now);
  try {
    // Runtime inbox data must stay out of the deployment bundle.
    const dir = resolve(/* turbopackIgnore: true */ process.env.JARA_INBOX || ".jara-inbox");
    await mkdir(dir, { recursive: true, mode: 0o700 });
    await writeFile(
      resolve(dir, crypto.randomUUID() + ".json"),
      JSON.stringify({ ...form, consent: true, received: new Date(now) }, null, 2),
      { flag: "wx", mode: 0o600 },
    );
    return Response.json({ received: true });
  } catch {
    recent.delete(form.email.toLowerCase());
    return new Response(null, { status: 503 });
  }
}
