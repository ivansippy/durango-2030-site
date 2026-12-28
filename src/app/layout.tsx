import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import { archivo } from "./fonts";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL, INSTAGRAM_URL } from "./lib/site";
import { connection } from "next/server";

const DESCRIPTION =
  "The 2030 UCI Mountain Bike World Championships are coming to Durango, Colorado and Purgatory Resort, 40 years after the very first MTB Worlds were held there in 1990.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Durango 2030 | UCI Mountain Bike World Championships",
    template: "%s | Durango 2030",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Durango 2030",
    title: "Durango 2030 | UCI Mountain Bike World Championships",
    description: DESCRIPTION,
  },
  // Title/description fall back to og:*, so inner pages share correctly.
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0f1e2e",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Durango Cycling Championships",
  alternateName: "Durango 2030",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/LOGO%20-%20Recreation.png`,
  sameAs: [INSTAGRAM_URL],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Render per request so each page gets the CSP nonce from src/proxy.ts.
  await connection();

  return (
    <html lang="en" className={archivo.variable}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
