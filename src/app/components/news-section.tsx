import { getNewsArticles } from "../lib/news";
import NewsCarousel from "./news-carousel";

export default async function NewsSection({ heading = "In the news" }: { heading?: string }) {
  const articles = await getNewsArticles(10);
  if (articles.length === 0) return null;

  const formatted = articles.map((a) => ({
    ...a,
    displayDate: new Date(a.pubDate).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }),
  }));

  return (
    <section aria-labelledby="news-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="news-heading" className="display-sub text-3xl sm:text-4xl">
          {heading}
        </h2>
        <NewsCarousel articles={formatted} />
      </div>
    </section>
  );
}
