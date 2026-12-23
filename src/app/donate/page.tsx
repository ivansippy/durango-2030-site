import Image from "next/image";
import PageHeader from "../components/page-header";
import { DONATE_URL, OG_IMAGES } from "../lib/site";

export const metadata = {
  title: "Donate & Support",
  description:
    "Support the 2030 UCI Mountain Bike World Championships in Durango, Colorado. Donations are tax deductible, and Colorado taxpayers can earn a 25% Enterprise Zone tax credit.",
  alternates: { canonical: "/donate" },
  openGraph: {
    title: "Donate & Support | Durango 2030",
    description:
      "How Durango 2030 is funded, and how donors can earn a Colorado Enterprise Zone tax credit.",
    url: "/donate",
    images: OG_IMAGES,
  },
};

export default function Donate() {
  return (
    <>
      <PageHeader
        title="Help bring the Worlds home"
        intro="Durango 2030, including the international races in 2028 and 2029, is funded by private donations, grants, corporate sponsorship, and merchandise and ticket sales."
        image="/images/team-usa-worlds-2025.jpg"
        imageAlt="The USA Cycling mountain bike team at the 2025 World Championships"
        imagePosition="50% 40%"
      />

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-14">
            <article>
              <h2 className="display-sub text-3xl sm:text-4xl">Colorado tax credits</h2>
              <div className="mt-6 flex flex-col gap-8 sm:flex-row sm:items-start">
                <Image
                  src="/assets/enterprise-zone-logo.png"
                  alt="Southwest Enterprise Zone Contribution Project"
                  width={140}
                  height={140}
                  className="shrink-0"
                />
                <div>
                  <p className="max-w-prose text-lg leading-relaxed text-granite">
                    Durango Cycling Championships LLC and the Durango 2030
                    effort have been selected as a Southwest Enterprise Zone
                    project.
                  </p>
                  <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl bg-white p-5 ring-1 ring-ink/10">
                      <dt className="text-granite">Cash gifts</dt>
                      <dd className="display-sub mt-1 text-4xl">25%</dd>
                      <dd className="text-sm text-granite">Colorado tax credit</dd>
                    </div>
                    <div className="rounded-xl bg-white p-5 ring-1 ring-ink/10">
                      <dt className="text-granite">In-kind gifts</dt>
                      <dd className="display-sub mt-1 text-4xl">12.5%</dd>
                      <dd className="text-sm text-granite">Colorado tax credit</dd>
                    </div>
                  </dl>
                  <p className="mt-4 text-sm text-granite">
                    You need a Colorado tax liability to claim the credit.{" "}
                    <a
                      href="https://www.region9edd.org/enterprise-zone"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-race underline underline-offset-4"
                    >
                      How the Enterprise Zone credit works
                    </a>
                  </p>
                </div>
              </div>
            </article>

            <article>
              <h2 className="display-sub text-3xl sm:text-4xl">Our fiscal sponsor</h2>
              <p className="mt-6 max-w-prose text-lg leading-relaxed text-granite">
                The Community Foundation Serving Southwest Colorado (SWCF), a
                501(c)(3) nonprofit, is our fiscal sponsor. SWCF receives
                donations, grants and sponsorships, disburses funds, prepares
                tax forms, carries liability coverage and handles other
                administration for the Southwest Colorado Local Organizing
                Committee. It currently manages more than $10 million.
              </p>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-granite">
                Donations through SWCF are tax deductible to the extent allowed
                by IRS regulations. SWCF&apos;s federal tax ID (EIN) is
                84-1474900.
              </p>
              <a
                href="http://swcommunityfoundation.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-semibold text-race underline underline-offset-4"
              >
                About the Community Foundation
              </a>
            </article>
          </div>

          <aside className="h-fit rounded-xl bg-ink p-8 text-white lg:sticky lg:top-28">
            <h2 className="display text-3xl">Give now</h2>
            <p className="mt-4 leading-relaxed text-white/80">
              Every gift, cash or in-kind, helps bring the UCI Mountain Bike
              World Championships back to Durango. You&apos;ll complete your
              donation on the Community Foundation&apos;s secure site.
            </p>
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block rounded-full bg-race px-7 py-3.5 text-center font-bold text-white transition-colors hover:bg-race-dark"
            >
              Donate through SWCF
            </a>
            <p className="mt-6 text-sm text-white/60">
              Giving in-kind or as a business?{" "}
              <a
                href="mailto:manager@durangocyclingchampionship.com?subject=Supporting%20Durango%202030"
                className="underline hover:text-white"
              >
                Email the team
              </a>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
