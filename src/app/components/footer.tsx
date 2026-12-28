import Link from "next/link";
import NewsletterForm from "./newsletter_form";
import Rainbow from "./rainbow";
import { CONTACTS, DONATE_URL, INSTAGRAM_URL, NAV_LINKS } from "../lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <Rainbow />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_1fr_1fr]">
        <div>
          <p className="display text-3xl sm:text-4xl">Durango 2030</p>
          <p className="mt-4 max-w-sm leading-relaxed text-white/70">
            UCI Mountain Bike World Championships at Purgatory Resort, Durango,
            Colorado. The first Worlds were held here in 1990.
          </p>
          <ul className="mt-6 space-y-1 text-white/80 [&_a]:inline-block [&_a]:py-1.5">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="hover:text-white hover:underline">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/donate" className="hover:text-white hover:underline">
                Support the event
              </Link>
            </li>
            <li>
              <a href={INSTAGRAM_URL} className="hover:text-white hover:underline">
                Instagram
              </a>
            </li>
            <li>
              <Link href="/accessibility" className="hover:text-white hover:underline">
                Accessibility
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold">Contact</h2>
          <ul className="mt-4 space-y-3">
            {CONTACTS.map(({ label, email }) => (
              <li key={email}>
                <span className="block text-sm text-white/55">{label}</span>
                <a
                  href={`mailto:${email}`}
                  className="break-all text-white/85 hover:text-white hover:underline"
                >
                  {email}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/55">
            Donations are made through our fiscal sponsor, the Community
            Foundation Serving Southwest Colorado, a 501(c)(3).{" "}
            <a href={DONATE_URL} className="underline hover:text-white">
              Donate
            </a>
          </p>
        </div>

        <div>
          <NewsletterForm dark />
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-white/50 sm:px-8">
          © {new Date().getFullYear()} Durango Cycling Championships LLC
        </p>
      </div>
    </footer>
  );
}
