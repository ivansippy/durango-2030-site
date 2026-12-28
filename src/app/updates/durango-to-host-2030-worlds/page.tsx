import Link from "next/link";
import { OG_IMAGES, PRESS_RELEASE_URL, SITE_URL } from "../../lib/site";

const TITLE = "Durango to Host 2030 UCI Mountain Bike World Championships";
const PATH = "/updates/durango-to-host-2030-worlds";

export const metadata = {
  title: "Durango to Host 2030 UCI MTB World Championships",
  description:
    "Press release, September 25, 2025: the UCI names Durango, Colorado host of the 2030 Mountain Bike World Championships, 40 years after the first Worlds at Purgatory Resort.",
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    title: TITLE,
    description:
      "The Worlds return to Durango 40 years after the city hosted the inaugural event in 1990.",
    url: PATH,
    images: OG_IMAGES,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: TITLE,
  datePublished: "2025-09-25",
  url: `${SITE_URL}${PATH}`,
  image: [`${SITE_URL}/images/purgatory-bike-park.jpg`],
  publisher: { "@type": "Organization", name: "Durango Cycling Championships", url: SITE_URL },
};

const MEDIA_CONTACTS = [
  { name: "Kristin Carpenter", org: "Durango Cycling Championships", email: "kristin@verdepr.com" },
  { name: "Tom Sluis", org: "City of Durango", email: "tom.sluis@durangogov.org" },
  { name: "Theresa Graven", org: "Purgatory Resort", email: "theresa@treehousepr.com" },
];

const linkClass = "font-semibold text-race underline underline-offset-4 hover:text-race-dark";

export default function PressRelease() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <p className="text-granite">
        <Link href="/updates" className="font-semibold text-ink underline underline-offset-4">
          News and updates
        </Link>
        <span aria-hidden="true"> / </span>
        Press release
      </p>
      <h1 className="display-sub mt-6 text-3xl sm:text-5xl">{TITLE}</h1>
      <p className="mt-4 text-xl italic leading-snug text-granite">
        &lsquo;Worlds&rsquo; return to Durango 40 years after the city hosted the inaugural event in 1990
      </p>
      <p className="mt-6 text-sm text-granite">
        <time dateTime="2025-09-25">September 25, 2025</time>
      </p>

      <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink/85">
        <p>
          <strong>Durango, Colo.</strong> — The Union Cycliste Internationale
          (UCI) announced today that Durango, Colorado, will be the host city
          of the 2030 UCI Mountain Bike World Championships. The event marks
          the 40-year anniversary from when the town of Durango and Purgatory
          Resort hosted the very first UCI mountain bike world championships
          races in 1990.
        </p>
        <p>
          Leading into the World Championships in 2030, the &ldquo;Worlds,&rdquo;
          Durango will also host a major international mountain bike race in
          2028 and a UCI World Cup race in 2029. All events will be held at{" "}
          <a href="https://www.purgatoryresort.com/" className={linkClass}>Purgatory Resort</a>{" "}
          and will include Downhill, Cross Country Olympic, Short Track and Ebike.
        </p>
        <blockquote className="border-l-4 border-race pl-5">
          <p>
            &ldquo;We&rsquo;re thrilled to once again host the World
            Championships at Purgatory Resort,&rdquo; said Dave Rathbun,
            Purgatory&rsquo;s general manager. &ldquo;Biking and Durango are
            synonymous with each other. This is a great opportunity to showcase
            our community&rsquo;s commitment to the sport with the entire
            world.&rdquo;
          </p>
        </blockquote>
        <p>
          The series of global events elevates Durango, Colorado as a global
          cycling homeland and solidifies the City as North America&rsquo;s
          mountain biking capital. The area features over 300 miles of
          world-class singletrack traversing environments from high-desert to
          high-alpine. The elevation training advantage of 6,500 feet fuels the
          success of numerous on- and off-road Olympic and professional cyclists
          who call Durango home, and powers Fort Lewis College&rsquo;s
          collegiate cycling team to multiple national titles. Most importantly,
          mountain biking continues to shape the very fabric of the
          mountain-town community.
        </p>
        <blockquote className="border-l-4 border-race pl-5">
          <p>
            &ldquo;We are beyond proud to announce the Worlds&rsquo; return to
            Durango 40 years after we pioneered the event in 1990,&rdquo; said
            Durango native Todd Wells, co-leader of the events and three-time
            Olympian mountain biker. &ldquo;Mountain biking and cycling are woven
            into Durango&rsquo;s DNA; from our pioneering spirit to the
            incredible trail infrastructure and our renowned junior-development
            programming, Durango is a true heartland of cycling. The 2030 World
            Championships will enable us to showcase our community on a global
            stage once again.&rdquo;
          </p>
        </blockquote>
        <blockquote className="border-l-4 border-race pl-5">
          <p>
            Gaige Sippy, long-time Iron Horse Bicycle Classic director and
            co-leader behind Durango&rsquo;s World Championship bid, added:
            &ldquo;Hosting the 2030 UCI Mountain Bike World Championships is
            both a tribute to our past and an investment in our future. The
            world&rsquo;s best will once again race on trails that continue to
            build legends right here in our backyard. We can&rsquo;t wait to
            welcome riders and fans from around the world back to Durango.&rdquo;
          </p>
        </blockquote>
        <p>
          The City of Durango rose to international off-road cycling prominence
          when it hosted the inaugural UCI Mountain Bike World Championships in
          1990. The first-ever men&rsquo;s mountain biking world championships
          was won by Ned Overend, who still calls Durango, Colorado home. Julie
          Furtado, a long-time Durango resident and the visionary behind
          Juliana bikes, won the women&rsquo;s event. Greg Herbold, also a
          Durango resident, won the men&rsquo;s downhill race event. The 1990
          Worlds attracted the world&rsquo;s best mountain bikers of the time
          and generated global interest in the sport among fans and media.
        </p>
        <blockquote className="border-l-4 border-race pl-5">
          <p>
            &ldquo;This is a momentous occasion for our community,&rdquo; said
            Mayor Gilda Yazzie. &ldquo;The city is honored to be chosen by the
            UCI to host this historic anniversary year, and we are thrilled to
            partner with Durango Cycling Championships and Purgatory
            Resort.&rdquo;
          </p>
        </blockquote>
        <p>
          Durango is host to the renowned Iron Horse Bicycle Classic for close
          to 55 years, established one of the country&rsquo;s first junior
          development cycling organizations, Durango Devo, and is the
          birthplace of world-class trail advocacy (with more than 300 miles of
          maintained trails) in non-profit Durango Trails. Durango has a
          remarkable record of producing top athletes in the sport, including
          numerous Olympians, professional cyclists, multiple world champions,
          and the most recent American Grand Tour winner in Sepp Kuss, who came
          up through the ranks in Durango&rsquo;s cycling infrastructure,
          including formative years racing with Durango Devo&rsquo;s Sweet
          Elite.
        </p>
        <p>
          Additional details on event routes, community programs, and ticketing
          will be announced in the coming months. Follow @Durangoworlds2030 on
          Instagram, and{" "}
          <Link href="/subscribe" className={linkClass}>join the newsletter</Link>{" "}
          to be part of Durango&rsquo;s journey to host the mountain bike world
          championships in 2030.
        </p>
      </div>

      <section aria-labelledby="about-durango" className="mt-12">
        <h2 id="about-durango" className="text-xl font-bold">About Durango, Colorado</h2>
        <p className="mt-3 leading-relaxed text-granite">
          Durango, Colorado has a vibrant community spirit shaped by its
          numerous, year-round outdoor adventure opportunities and is a
          veritable global hub for cycling. The Iron Horse Bicycle Classic, the
          City of Durango and Purgatory Resort produced and hosted the very
          first UCI Mountain Bike World Championships in 1990 and countless
          major cycling events since. Durango is celebrated for its trails,
          racing heritage, and enduring contributions to cycling. The
          City&rsquo;s selection as host city for the 2030 World Mountain Bike
          Championships acknowledges its over-50-year legacy as North
          America&rsquo;s mountain biking capital. Durango features over 300
          miles of world-class singletrack traversing high desert to alpine
          environments and an elevation training advantage of 6,500 feet. The
          2030 &ldquo;Worlds&rdquo; represents a full-circle moment for the
          pinnacle of competitive mountain biking and celebrates the
          sport&rsquo;s grassroots heritage in the American West.
        </p>
      </section>

      <section aria-labelledby="media-contacts" className="mt-12 rounded-xl bg-mist p-8">
        <h2 id="media-contacts" className="text-xl font-bold">Media contacts</h2>
        <ul className="mt-4 space-y-3">
          {MEDIA_CONTACTS.map(({ name, org, email }) => (
            <li key={email}>
              <span className="font-semibold">{name}</span>
              <span className="text-granite">, for {org}: </span>
              <a href={`mailto:${email}`} className="inline-block break-all py-1 text-ink underline underline-offset-4 hover:text-race">
                {email}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-granite">
          Original document:{" "}
          <a href={PRESS_RELEASE_URL} className="font-semibold text-ink underline underline-offset-4">
            press release PDF (400 KB)
          </a>
        </p>
      </section>
    </article>
  );
}
