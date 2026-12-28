"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "../lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);

  // Close the mobile menu whenever the route changes.
  if (open && openedAt !== pathname) {
    setOpen(false);
  }

  const buttonRef = useRef<HTMLButtonElement>(null);

  // Escape closes the mobile menu and returns focus to its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const toggle = () => {
    setOpenedAt(pathname);
    setOpen((v) => !v);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-white">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 sm:px-8"
      >
        <Link href="/" className="shrink-0" aria-label="Durango 2030 home">
          <Image
            src="/assets/LOGO - Recreation.png"
            alt="1990–2030 UCI World Mountain Bike Championships, Durango, Colorado"
            width={1114}
            height={511}
            priority
            className="h-11 w-auto lg:h-14"
          />
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map(({ href, label }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`py-3 text-[15px] font-semibold transition-colors hover:text-race ${
                  active ? "text-race" : "text-ink"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <Link
            href="/subscribe"
            className="py-3 text-[15px] font-semibold text-ink transition-colors hover:text-race"
          >
            Get updates
          </Link>
          <Link
            href="/donate"
            className="rounded-full bg-race px-5 py-3 text-[15px] font-bold text-white transition-colors hover:bg-race-dark"
          >
            Support the event
          </Link>
        </div>

        <button
          ref={buttonRef}
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={toggle}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            {open ? (
              <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="2.2" />
            ) : (
              <path d="M2 6h18M2 11h18M2 16h18" stroke="currentColor" strokeWidth="2.2" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-ink/10 bg-white md:hidden">
          <ul className="flex flex-col px-5 py-4">
            {[...NAV_LINKS, { href: "/subscribe", label: "Get updates" }].map(
              ({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={pathname.startsWith(href) ? "page" : undefined}
                    className="block py-3 text-lg font-semibold text-ink"
                  >
                    {label}
                  </Link>
                </li>
              ),
            )}
            <li className="pt-3">
              <Link
                href="/donate"
                className="block rounded-full bg-race px-5 py-3 text-center font-bold text-white"
              >
                Support the event
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
