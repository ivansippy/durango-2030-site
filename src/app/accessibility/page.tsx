import Link from "next/link";
import { ACCESSIBILITY_EMAIL, ACCESSIBILITY_PHONE, OG_IMAGES } from "../lib/site";

export const metadata = {
  title: "Accessibility",
  description:
    "Our commitment to an accessible Durango 2030 website, and how to get help if something doesn't work for you.",
  alternates: { canonical: "/accessibility" },
  openGraph: {
    title: "Accessibility | Durango 2030",
    description: "How we make durangoworlds.com accessible, and how to get help.",
    url: "/accessibility",
    images: OG_IMAGES,
  },
};

export default function Accessibility() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-24">
      <h1 className="display text-[clamp(1.4rem,7.2vw,3.75rem)]">Accessibility</h1>
      <p className="mt-6 text-lg leading-relaxed text-granite">
        We want everyone to be able to follow the road to the 2030 UCI Mountain
        Bike World Championships, including people who use screen readers,
        keyboards, magnification or other assistive technology.
      </p>

      <section aria-labelledby="help-heading" className="mt-12 rounded-xl bg-white p-8 ring-1 ring-ink/10">
        <h2 id="help-heading" className="text-2xl font-bold">
          Get help or report a problem
        </h2>
        <p className="mt-3 leading-relaxed text-granite">
          If any part of this site doesn&apos;t work for you, or you need
          information in another format, contact us either way:
        </p>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="font-semibold">Phone</dt>
            <dd className="mt-1">
              <a href={ACCESSIBILITY_PHONE.href} className="inline-block py-1 text-lg font-semibold text-race underline underline-offset-4 hover:text-race-dark">
                {ACCESSIBILITY_PHONE.display}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Email</dt>
            <dd className="mt-1">
              <a href={`mailto:${ACCESSIBILITY_EMAIL}?subject=Accessibility%20help`} className="inline-block break-all py-1 text-lg font-semibold text-race underline underline-offset-4 hover:text-race-dark">
                {ACCESSIBILITY_EMAIL}
              </a>
            </dd>
          </div>
        </dl>
        <p className="mt-6 text-sm leading-relaxed text-granite">
          Tell us the page you were on and what happened, and we&apos;ll work
          with you to get you the information or fix the problem.
        </p>
      </section>

      <section aria-labelledby="standard-heading" className="mt-12">
        <h2 id="standard-heading" className="display-sub text-2xl sm:text-3xl">
          Our standard
        </h2>
        <p className="mt-4 leading-relaxed text-granite">
          This site is built to meet the Web Content Accessibility Guidelines
          (WCAG) 2.2 at Level AA. That includes:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-granite">
          <li>Every page works with a keyboard alone, with a visible focus outline and a link to skip to the main content.</li>
          <li>Text meets WCAG color contrast requirements, and pages reflow on small screens and when text is enlarged.</li>
          <li>Images have text alternatives, and pages use real headings, lists and landmarks.</li>
          <li>Forms have visible labels and error messages that say how to fix the problem.</li>
          <li>Animation is reduced when your device asks for reduced motion.</li>
          <li>We don&apos;t use accessibility overlay widgets. We fix the site itself instead.</li>
        </ul>
      </section>

      <section aria-labelledby="limits-heading" className="mt-12">
        <h2 id="limits-heading" className="display-sub text-2xl sm:text-3xl">
          Content we don&apos;t control
        </h2>
        <p className="mt-4 leading-relaxed text-granite">
          Some pages link to other organizations&apos; sites, such as news
          coverage and the Community Foundation&apos;s donation form, and the
          newsletter form uses a Cloudflare security check. We can&apos;t fix
          those directly, but if one of them blocks you, contact us and
          we&apos;ll help another way.
        </p>
      </section>

      <p className="mt-12 text-sm text-granite">
        Last reviewed December 2026. See also our{" "}
        <Link href="/updates" className="font-semibold text-ink underline underline-offset-4">
          news and contact page
        </Link>
        .
      </p>
    </article>
  );
}
