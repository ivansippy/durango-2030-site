import Image from "next/image";
import PageHeader from "../components/page-header";
import { OG_IMAGES } from "../lib/site";

export const metadata = {
  title: "Partners",
  description:
    "The partners making Durango 2030 possible: the UCI, USA Cycling, Purgatory Resort and the City of Durango.",
  alternates: { canonical: "/partners" },
  openGraph: {
    title: "Partners | Durango 2030",
    description:
      "The organizations behind the 2030 UCI Mountain Bike World Championships in Durango.",
    url: "/partners",
    images: OG_IMAGES,
  },
};

const PARTNERS = [
  {
    name: "Union Cycliste Internationale (UCI)",
    href: "https://www.uci.org/",
    logo: "/assets/UCI_Logo_2015.svg",
    w: 200,
    h: 75,
    body: "By choosing Durango for the 40th anniversary of the first sanctioned mountain bike world championships, the UCI recognizes the technical quality of our trails and brings a global audience to Colorado's cycling heartland.",
  },
  {
    name: "USA Cycling",
    href: "https://www.usacycling.org/",
    logo: "/assets/USA Cycling_Color_USE THIS.png",
    w: 75,
    h: 100,
    body: "USA Cycling guides the multi-year athlete development pipeline and supports Durango as host, so the 2030 World Championships showcase America's best riders in the town that has produced so many of them.",
  },
  {
    name: "Purgatory Resort",
    href: "https://www.purgatoryresort.com/",
    logo: "/assets/Purgatory_ Primary_Logo.png",
    w: 170,
    h: 100,
    body: "Site of the first-ever World Championships in 1990, Purgatory is building new championship-caliber infrastructure for Durango's upcoming international events.",
  },
  {
    name: "City of Durango",
    href: "https://www.durangogov.org/",
    logo: "/assets/dgologo.png",
    w: 190,
    h: 100,
    body: "The City provides essential public services and a 300-plus-mile trail network, leaving a lasting legacy for residents and strengthening Durango's place as North America's mountain biking capital.",
  },
];

export default function Partners() {
  return (
    <>
      <PageHeader
        title="Our partners"
        intro="The organizations bringing the World Championships back to Durango."
        image="/images/durango-bike-parade.jpg"
        imageAlt="Riders of all ages fill Main Avenue during the Durango bike parade"
        imagePosition="50% 55%"
      />

      <section className="py-20 sm:py-24">
        <ul className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-2">
          {PARTNERS.map(({ name, href, logo, w, h, body }) => (
            <li key={name} className="flex flex-col rounded-xl border border-ink/10 bg-white p-8">
              <div className="flex h-24 items-center">
                <Image src={logo} alt="" width={w} height={h} className="max-h-24 w-auto object-contain" />
              </div>
              <h2 className="mt-6 text-2xl font-bold">{name}</h2>
              <p className="mt-3 leading-relaxed text-granite">{body}</p>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-6 font-bold text-race underline decoration-2 underline-offset-4 hover:text-race-dark"
              >
                Visit {name.replace(/ \(UCI\)$/, "")}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-mist py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="display-sub text-2xl sm:text-3xl">Become a partner</h2>
            <p className="mt-2 max-w-xl text-granite">
              Corporate sponsorship helps fund the 2028 and 2029 international
              races and the 2030 World Championships.
            </p>
          </div>
          <a
            href="mailto:manager@durangocyclingchampionship.com?subject=Durango%202030%20sponsorship"
            className="shrink-0 rounded-full bg-race px-7 py-3.5 text-center font-bold text-white transition-colors hover:bg-race-dark"
          >
            Email about sponsorship
          </a>
        </div>
      </section>
    </>
  );
}
