import Link from "next/link";
import PageHeader from "../components/page-header";
import NewsSection from "../components/news-section";
import { CONTACTS, PRESS_RELEASE_PATH, PRESS_RELEASE_URL, OG_IMAGES } from "../lib/site";

export const metadata = {
  title: "News & Updates",
  description:
    "News, press releases and media contacts for the 2030 UCI Mountain Bike World Championships in Durango, Colorado.",
  alternates: { canonical: "/updates" },
  openGraph: {
    title: "News & Updates | Durango 2030",
    description:
      "Press releases, coverage and media contacts for the Durango 2030 UCI MTB World Championships.",
    url: "/updates",
    images: OG_IMAGES,
  },
};

export default function Updates() {
  return (
    <>
      <PageHeader
        title="News and updates"
        intro="Announcements, press releases and coverage of the road to Durango 2030."
        image="/images/team-usa-relay-finish.jpg"
        imageAlt="Team USA riders celebrate at the finish line of the 2025 World Championships"
        imagePosition="50% 25%"
      />

      <section aria-labelledby="press-heading" className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 id="press-heading" className="display-sub text-3xl sm:text-4xl">
              Press releases
            </h2>
            <article className="mt-8 rounded-xl border border-ink/10 bg-white p-8">
              <p className="text-sm text-granite">
                <time dateTime="2025-09-25">September 25, 2025</time>
              </p>
              <h3 className="mt-1 text-2xl font-bold">Durango to host 2030 UCI Mountain Bike World Championships</h3>
              <p className="mt-3 max-w-prose leading-relaxed text-granite">
                The UCI has named Durango, Colorado host of the 2030 Mountain
                Bike World Championships, 40 years after the first Worlds at
                Purgatory Resort.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href={PRESS_RELEASE_PATH}
                  className="inline-block rounded-full bg-ink px-6 py-3 font-bold text-white transition-colors hover:bg-ink-soft"
                >
                  Read the press release
                </Link>
                <a
                  href={PRESS_RELEASE_URL}
                  className="py-2 font-semibold text-ink underline underline-offset-4 hover:text-race"
                >
                  Download PDF (400 KB)
                </a>
              </div>
            </article>
          </div>

          <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-28 rounded-xl bg-mist p-8">
            <h2 id="contact-heading" className="text-2xl font-bold">
              Media and sponsorship
            </h2>
            <p className="mt-3 leading-relaxed text-granite">
              For interviews, photos or sponsorship, email the team directly.
            </p>
            <ul className="mt-6 space-y-4">
              {CONTACTS.map(({ label, email }) => (
                <li key={email}>
                  <span className="block text-sm text-granite">{label}</span>
                  <a href={`mailto:${email}`} className="break-all font-semibold text-ink underline underline-offset-4 hover:text-race">
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>

      <div className="bg-mist">
        <NewsSection heading="Coverage" />
      </div>

      <section className="py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-lg text-granite">
            Want news straight to your inbox? We send course news, volunteer
            calls and race dates a few times a year.
          </p>
          <Link
            href="/subscribe"
            className="shrink-0 rounded-full bg-race px-7 py-3.5 text-center font-bold text-white transition-colors hover:bg-race-dark"
          >
            Get event updates
          </Link>
        </div>
      </section>
    </>
  );
}
