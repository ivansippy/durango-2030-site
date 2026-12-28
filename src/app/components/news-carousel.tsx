"use client";

import { useRef } from "react";
import type { NewsArticle } from "../lib/news";

type Article = NewsArticle & { displayDate: string };

export default function NewsCarousel({ articles }: { articles: Article[] }) {
  const scrollRef = useRef<HTMLUListElement>(null);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction === "left" ? -amount : amount, behavior: reduce ? "auto" : "smooth" });
  };

  if (articles.length === 0) return null;

  return (
    <div className="mt-8">
      <ul
        ref={scrollRef}
        className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {articles.map((article) => (
          <li key={article.link} className="relative w-72 shrink-0 snap-start sm:w-80">
            <a
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full flex-col rounded-xl border border-ink/10 bg-white p-6 transition-colors hover:border-ink/30"
            >
              {article.source && (
                <span className="text-sm font-semibold text-ink">{article.source}</span>
              )}
              <time dateTime={article.pubDate} className="text-sm text-granite">
                {article.displayDate}
              </time>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-ink group-hover:underline">
                {article.title}
              </h3>
              <span className="mt-auto pt-5 text-sm font-semibold text-race">
                Read on {article.source || "source site"}
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={() => scroll("left")}
          aria-label="Previous articles"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-granite text-xl text-ink transition-colors hover:bg-ink hover:text-white"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => scroll("right")}
          aria-label="Next articles"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-granite text-xl text-ink transition-colors hover:bg-ink hover:text-white"
        >
          ›
        </button>
      </div>
    </div>
  );
}
