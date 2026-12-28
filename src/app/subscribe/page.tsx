import Image from "next/image";
import NewsletterForm from "../components/newsletter_form";
import Rainbow from "../components/rainbow";
import { OG_IMAGES } from "../lib/site";

export const metadata = {
  title: "Get Event Updates",
  description:
    "Sign up for news on the 2030 UCI Mountain Bike World Championships in Durango, Colorado: course news, volunteer calls and race dates.",
  alternates: { canonical: "/subscribe" },
  openGraph: {
    title: "Get Event Updates | Durango 2030",
    description: "Sign up for Durango 2030 news: course updates, volunteer calls and race dates.",
    url: "/subscribe",
    images: OG_IMAGES,
  },
};

export default function Subscribe() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Image
          src="/images/durango-bike-parade.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-35"
        />
        <div className="mx-auto grid min-h-[75svh] max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2">
          <div>
            <h1 className="display text-5xl sm:text-7xl">Stay in the loop</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">
              Be first to hear about race dates, volunteer opportunities and
              course news on the road to the 2030 UCI Mountain Bike World
              Championships.
            </p>
          </div>
          <div className="rounded-xl bg-white p-8 text-ink shadow-2xl">
            <NewsletterForm />
          </div>
        </div>
      </section>
      <Rainbow />
    </>
  );
}
