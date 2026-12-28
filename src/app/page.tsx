import Image from "next/image";
import Link from "next/link";
import TimelineBar from "./components/timeline";
import NewsSection from "./components/news-section";
import Rainbow from "./components/rainbow";
import { SITE_URL } from "./lib/site";

export const metadata = {
  alternates: { canonical: "/" },
};

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsEvent",
  name: "2030 UCI Mountain Bike World Championships",
  sport: "Mountain biking",
  startDate: "2030-09-01",
  endDate: "2030-09-07",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: [`${SITE_URL}/images/purgatory-bike-park.jpg`],
  location: {
    "@type": "Place",
    name: "Purgatory Resort",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Durango",
      addressRegion: "CO",
      addressCountry: "US",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "Durango Cycling Championships",
    url: SITE_URL,
  },
  url: SITE_URL,
  description:
    "The 2030 UCI Mountain Bike World Championships return to Durango, Colorado, 40 years after the first ever MTB Worlds were held at Purgatory Resort in 1990.",
};

const REASONS = [
  {
    title: "A championship venue",
    body: "Purgatory Bike Park's race courses are built to UCI standards, with lift access and amenities for riders and spectators.",
  },
  {
    title: "Proven hosts",
    body: "Durango and Purgatory have hosted tens of thousands of athletes and fans at international events, from BMX and ski racing to soccer and running.",
  },
  {
    title: "Easy to reach",
    body: "Durango-La Plata County Airport is close by, with Montrose and Telluride regional airports as alternatives and plenty of hotel rooms in town.",
  },
  {
    title: "A town of champions",
    body: "Seven current or former mountain bike World Champions call Durango home, and a local rider has made every US Olympic MTB team since 1996.",
  },
];

const PARTNERS = [
  { src: "/assets/UCI_Logo_2015.svg", alt: "UCI", w: 160, h: 60 },
  { src: "/assets/USA Cycling_Color_USE THIS.png", alt: "USA Cycling", w: 60, h: 80 },
  { src: "/assets/Purgatory_ Primary_Logo.png", alt: "Purgatory Resort", w: 140, h: 82 },
  { src: "/assets/dgologo.png", alt: "City of Durango", w: 140, h: 73 },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />

      {/* HERO */}
      <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-ink text-white">
        <Image
          src="/images/purgatory-bike-park.jpg"
          alt="A rider on the Purgatory bike park downhill course below the San Juan Mountains"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[50%_60%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/45 to-transparent"
        />
        {/* Second shade behind the text column keeps white type above 4.5:1 even over bright sky. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/75 via-ink/40 to-transparent"
        />
        <div className="mx-auto w-full max-w-7xl px-5 pb-14 pt-40 sm:px-8 sm:pb-20">
          <p className="text-lg font-semibold text-white/90 sm:text-xl">
            UCI Mountain Bike World Championships
          </p>
          <h1 className="display mt-3 text-[clamp(2.5rem,12.5vw,10.5rem)]">
            Durango
            <br />
            2030
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
            The world&apos;s best mountain bikers return to Purgatory Resort,
            Colorado, where the very first Worlds were raced in 1990.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/subscribe"
              className="rounded-full bg-race px-7 py-3.5 font-bold text-white transition-colors hover:bg-race-dark"
            >
              Get event updates
            </Link>
            <Link
              href="/about"
              className="rounded-full border-2 border-white/70 px-7 py-3 font-bold text-white transition-colors hover:bg-white hover:text-ink"
            >
              Why Durango
            </Link>
          </div>
        </div>
      </section>
      <Rainbow />

      {/* LEGACY */}
      <section aria-labelledby="legacy-heading" className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
          <dl className="space-y-8">
            <div>
              <dt className="display text-7xl text-ink/55 sm:text-8xl">1990</dt>
              <dd className="mt-2 text-granite">
                Purgatory hosts the first UCI Mountain Bike World Championships.
              </dd>
            </div>
            <div>
              <dt className="display text-7xl sm:text-8xl">2030</dt>
              <dd className="mt-2 text-granite">
                The 40th anniversary, on the same mountain.
              </dd>
            </div>
          </dl>
          <div>
            <h2 id="legacy-heading" className="display-sub text-3xl sm:text-5xl">
              Back where it all began
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-granite">
              Mountain biking&apos;s world championships started in Durango.
              Forty years later the UCI is bringing them home, to a town that
              has produced Olympians, World Champions and one of the
              deepest trail networks in North America.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-block font-bold text-race underline decoration-2 underline-offset-4 hover:text-race-dark"
            >
              Read about the event
            </Link>
          </div>
        </div>
      </section>

      {/* ROAD TO 2030 */}
      <section aria-labelledby="road-heading" className="bg-mist py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 id="road-heading" className="display-sub text-3xl sm:text-5xl">
            The road to 2030
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-granite">
            Two international races in 2028 and 2029 test the courses and the
            town before the world arrives.
          </p>
          <div className="mt-12">
            <TimelineBar />
          </div>
        </div>
      </section>

      {/* WHY DURANGO */}
      <section aria-labelledby="why-heading" className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.15fr]">
          <div className="relative min-h-80 overflow-hidden rounded-xl lg:min-h-full">
            <Image
              src="/images/team-usa-relay-finish.jpg"
              alt="Team USA riders celebrate crossing the finish line at the 2025 World Championships"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 id="why-heading" className="display-sub text-3xl sm:text-5xl">
              Why Durango
            </h2>
            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {REASONS.map(({ title, body }) => (
                <div key={title} className="border-t-2 border-ink pt-4">
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-granite">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section aria-labelledby="partners-heading" className="border-y border-ink/10 bg-white py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <h2 id="partners-heading" className="text-lg font-bold">
              With our partners
            </h2>
            <ul className="flex flex-wrap items-center gap-x-12 gap-y-8">
              {PARTNERS.map(({ src, alt, w, h }) => (
                <li key={alt}>
                  <Image src={src} alt={alt} width={w} height={h} className="h-14 w-auto object-contain sm:h-16" />
                </li>
              ))}
            </ul>
            <Link
              href="/partners"
              className="font-bold text-race underline decoration-2 underline-offset-4 hover:text-race-dark"
            >
              Meet the partners
            </Link>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <NewsSection />

      {/* SUPPORT */}
      <section aria-labelledby="support-heading" className="relative isolate overflow-hidden bg-ink text-white">
        <Image
          src="/images/team-usa-worlds-2025.jpg"
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-30"
        />
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <h2 id="support-heading" className="display max-w-3xl text-4xl sm:text-6xl">
            Help bring the Worlds home
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            Durango 2030 is funded by donations, grants and sponsorship. As a
            Southwest Enterprise Zone project, Colorado taxpayers can earn a
            25% state tax credit on cash gifts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/donate"
              className="rounded-full bg-race px-7 py-3.5 font-bold text-white transition-colors hover:bg-race-dark"
            >
              Ways to give
            </Link>
            <Link
              href="/updates#contact"
              className="rounded-full border-2 border-white/70 px-7 py-3 font-bold text-white transition-colors hover:bg-white hover:text-ink"
            >
              Sponsorship inquiries
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
