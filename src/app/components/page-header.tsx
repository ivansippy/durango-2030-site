import Image from "next/image";
import Rainbow from "./rainbow";

/** Photo header used by every inner page: one H1, a short intro, the rainbow band. */
export default function PageHeader({
  title,
  intro,
  image,
  imageAlt,
  imagePosition = "center",
}: {
  title: string;
  intro?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}) {
  return (
    <>
      <header className="relative isolate flex min-h-[48vh] items-end overflow-hidden bg-ink text-white">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
          style={{ objectPosition: imagePosition }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/10"
        />
        <div className="mx-auto w-full max-w-7xl px-5 pb-12 pt-32 sm:px-8 sm:pb-16">
          <h1 className="display max-w-4xl text-4xl sm:text-6xl lg:text-7xl">{title}</h1>
          {intro && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
              {intro}
            </p>
          )}
        </div>
      </header>
      <Rainbow />
    </>
  );
}
