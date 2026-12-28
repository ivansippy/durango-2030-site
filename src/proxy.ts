import { NextResponse, type NextRequest } from "next/server";

// Per-request nonce Content-Security-Policy. Next.js reads the nonce from the
// request's CSP header and stamps it on its own inline and bootstrap scripts.
// 'strict-dynamic' lets those trusted scripts load the rest (route chunks,
// Turnstile, Vercel Analytics). Host entries are a fallback for old browsers.

const TURNSTILE = "https://challenges.cloudflare.com";
const VERCEL_ANALYTICS = "https://va.vercel-scripts.com";

export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const isDev = process.env.NODE_ENV === "development";

  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' ${TURNSTILE} ${VERCEL_ANALYTICS}${isDev ? " 'unsafe-eval'" : ""}`,
    // Styles: next/image and React set inline style attributes. A nonce here
    // would disable 'unsafe-inline', so styles stay on 'unsafe-inline'.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    `connect-src 'self' ${TURNSTILE} ${VERCEL_ANALYTICS}`,
    `frame-src ${TURNSTILE}`,
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(isDev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    {
      // Pages only: skip API routes, build assets, optimized images, public
      // files (anything with an extension) and link prefetches.
      source: "/((?!api|_next/static|_next/image|.*\\.[a-zA-Z0-9]+$).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
