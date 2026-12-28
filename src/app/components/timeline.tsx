"use client";

import { useSyncExternalStore } from "react";

const TARGET_DATE = new Date("2030-09-01T00:00:00Z").getTime();

interface YearMilestone {
  year: number;
  bullets: string[];
}

const MILESTONES: YearMilestone[] = [
  {
    year: 2026,
    bullets: [
      "UCI site visit",
      "Downhill, XCO and XCC course review with Durango World Cup racers",
      "“Riding into our Future” community workshop",
      "Nonprofit and Enterprise Zone designation",
      "Airport wall display",
    ],
  },
  {
    year: 2027,
    bullets: [
      "2028/2029 international event announcement",
      "Course build round one (XCO/XCC) and downhill course updates",
      "Branding and merchandise development",
      "Test races on all courses",
      "Local Organizing Committee buildout",
    ],
  },
  {
    year: 2028,
    bullets: [
      "Final trail and venue infrastructure construction",
      "Final site visits from international event partners",
      "Community services in place for spectators, teams and riders",
      "September: the green flag drops on the 2028 event",
    ],
  },
  {
    year: 2029,
    bullets: [
      "Course and venue refinements from the 2028 event",
      "Planning for ancillary events: dual slalom, adaptive MTB, 40th anniversary",
      "UCI site visit for the 2030 World Championships",
      "September: international race #2",
    ],
  },
  {
    year: 2030,
    bullets: [
      "Final course and venue refinements",
      "Community planning in final stages",
      "Full event schedule, including ancillary events",
      "The world comes to Durango for the 40th anniversary",
    ],
  },
];

const subscribe = () => () => {};
const getClientSnapshot = () => Date.now();
const getServerSnapshot = () => null;

export default function TimelineBar() {
  const now = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  const startOfRange = new Date(MILESTONES[0].year, 0, 1).getTime();
  const progress =
    now === null
      ? 0
      : Math.min(100, Math.max(0, ((now - startOfRange) / (TARGET_DATE - startOfRange)) * 100));
  const currentYear = now === null ? null : new Date(now).getFullYear();

  return (
    <div>
      {/* Progress track — desktop only; on mobile the list reads top to bottom */}
      <div
        className="relative mb-10 hidden h-1.5 rounded-full bg-ink/10 lg:block"
        role="progressbar"
        aria-label="Progress toward September 2030"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-race transition-[width] duration-1000"
          style={{ width: `${progress}%` }}
        />
      </div>

      <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        {MILESTONES.map(({ year, bullets }) => {
          const current = year === currentYear;
          return (
            <li
              key={year}
              className={`border-l-4 pl-5 lg:border-l-0 lg:border-t-4 lg:pl-0 lg:pt-5 ${
                current ? "border-race" : "border-ink/15"
              }`}
              aria-current={current ? "step" : undefined}
            >
              <h3 className="display-sub text-3xl">
                {year}
                {current && (
                  <span className="ml-3 align-middle text-xs font-bold normal-case tracking-normal text-race [font-variation-settings:'wdth'_100]">
                    We&apos;re here
                  </span>
                )}
              </h3>
              <ul className="mt-4 space-y-2.5 text-[15px] leading-snug text-granite">
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
