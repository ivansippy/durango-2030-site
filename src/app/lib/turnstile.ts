// Cloudflare Turnstile, server side (the widget lives in components/turnstile.tsx). Outside production, Cloudflare's documented
// always-pass test keys are used when real keys aren't configured, so local
// development works. In production a missing key fails closed.
// https://developers.cloudflare.com/turnstile/troubleshooting/testing/

const TEST_SECRET_KEY = "1x0000000000000000000000000000000AA";
const isProd = process.env.NODE_ENV === "production";

export async function verifyTurnstile(token: string, ip?: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY || (isProd ? "" : TEST_SECRET_KEY);
  if (!secret) {
    console.error("TURNSTILE_SECRET_KEY is not set; rejecting submission.");
    return false;
  }

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (err) {
    console.error("Turnstile verification failed", err);
    return false;
  }
}
