import Image from "next/image";
import Link from "next/link";
import PageHeader from "../components/page-header";
import { OG_IMAGES } from "../lib/site";

export const metadata = {
  title: "About the Event",
  description:
    "Why Durango, Colorado is ready to host the 2030 UCI Mountain Bike World Championships: a UCI-standard venue at Purgatory Resort, decades of hosting experience and a deep pipeline of elite riders.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About the Event | Durango 2030",
    description:
      "Why Durango is ready to host the 2030 UCI MTB World Championships at Purgatory Resort.",
    url: "/about",
    images: OG_IMAGES,
  },
};

const SECTIONS = [
  {
    title: "We are ready",
    body: "The team is ready to deliver an event at the highest level. With an airport close by, plenty of hotel rooms and a welcoming town, Durango is an ideal destination for the 2030 UCI MTB World Championships.",
  },
  {
    title: "A world-class venue",
    body: "The Purgatory Bike Park's race courses are built to UCI standards, with state-of-the-art amenities for both riders and spectators.",
  },
  {
    title: "Experience hosting the world",
    body: "Durango and Purgatory Resort have successfully hosted tens of thousands of athletes, coaches, support teams and spectators at international competitions, including BMX, cycling, soccer, tennis, lacrosse, softball, baseball, ski racing and running.",
  },
  {
    title: "A premier destination",
    body: "Southwest Colorado mixes high desert and alpine scenery. Historic Durango sits 25 miles (40 km) south of Purgatory Resort, whose lift-served bike park and singletrack make it a mountain biking destination in its own right. Visitors fly into Durango-La Plata County Airport, with Montrose Regional and Telluride Regional airports as alternatives.",
  },
];

export default function About() {
  return (
    <>
      <PageHeader
        title="Durango is ready for the world"
        intro="In 1990 Purgatory Resort hosted the first UCI Mountain Bike World Championships. In 2030 the Worlds come back for the 40th anniversary."
        image="/images/xco-finish-worlds-2025.jpg"
        imageAlt="Team USA riders at the finish of the cross-country race at the 2025 World Championships"
        imagePosition="50% 30%"
      />

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-5 sm:px-8 md:grid-cols-2">
          {SECTIONS.map(({ title, body }) => (
            <article key={title} className="border-t-2 border-ink pt-5">
              <h2 className="display-sub text-2xl sm:text-3xl">{title}</h2>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-granite">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="legacy-heading" className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="px-5 py-20 sm:px-8 sm:py-24">
            <h2 id="legacy-heading" className="display text-[clamp(1.75rem,9.5vw,3.75rem)]">
              A town of champions
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Durango is home to seven current or former mountain bike World
              Champions, and at least one rider from town has represented Team
              USA at every Olympic Games since mountain biking&apos;s debut in
              1996.
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">
              Programs like Fort Lewis College Cycling and Durango Devo develop
              riders who go on to the world stage, including Sepp Kuss, Quinn
              Simmons, Riley Amos and Christopher Blevins.
            </p>
            <Link
              href="/partners"
              className="mt-8 inline-block font-bold text-white underline decoration-2 underline-offset-4 hover:text-white/80"
            >
              See who&apos;s behind the event
            </Link>
          </div>
          <div className="relative min-h-96">
            <Image
              src="/images/team-usa-worlds-2025.jpg"
              alt="The USA Cycling mountain bike team at the 2025 World Championships in Crans-Montana"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
