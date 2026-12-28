import { z } from "zod";
import { rateLimit } from "../../lib/rate-limit";
import { verifyTurnstile } from "../../lib/turnstile";

// Only what the newsletter needs: a first name (optional) and an email.
const Subscribe = z.object({
  first_name: z.string().trim().max(60).optional().default(""),
  email: z.email().trim().toLowerCase().max(254),
  token: z.string().min(1).max(2048),
});

const MAX_BODY_BYTES = 4096;

function clientIp(req: Request): string {
  return (
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

function error(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function POST(req: Request) {
  // Same-origin only: browsers always send Origin on cross-site POSTs.
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) {
    return error("Cross-site requests aren't allowed.", 403);
  }

  const ip = clientIp(req);
  if (!rateLimit(`subscribe:${ip}`, 5, 10 * 60_000)) {
    return error("Too many attempts. Wait a few minutes and try again.", 429);
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return error("Request too large.", 413);

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return error("Send the form as JSON.", 400);
  }

  const parsed = Subscribe.safeParse(json);
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.path[0];
    return error(
      field === "email"
        ? "Enter a valid email address, like name@example.com."
        : field === "token"
          ? "Complete the security check, then subscribe again."
          : "Check the form and try again.",
      400,
    );
  }

  const { first_name, email, token } = parsed.data;

  if (!(await verifyTurnstile(token, ip))) {
    return error("The security check didn't pass. Reload the page and try again.", 400);
  }

  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not configured.");
    return error("Signups are temporarily unavailable. Try again later.", 503);
  }

  const res = await fetch(`${url}/rest/v1/subscribers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ first_name, email }),
    signal: AbortSignal.timeout(8000),
  });

  // 409 = already subscribed. Answer the same as a new signup so the form
  // can't be used to check whether someone is on the list.
  if (res.ok || res.status === 409) {
    return Response.json({ ok: true });
  }

  console.error("Supabase insert failed", res.status);
  return error("We couldn't add you just now. Try again in a minute.", 502);
}
