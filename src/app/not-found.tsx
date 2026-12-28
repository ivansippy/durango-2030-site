import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-32 sm:px-8">
      <h1 className="display text-5xl sm:text-7xl">Off course</h1>
      <p className="mt-6 max-w-lg text-lg text-granite">
        That page doesn&apos;t exist. It may have moved when we updated the site.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-race px-7 py-3.5 font-bold text-white hover:bg-race-dark"
      >
        Go to the homepage
      </Link>
    </section>
  );
}
