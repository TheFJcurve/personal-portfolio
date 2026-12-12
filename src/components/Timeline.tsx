"use client";

import { Fragment, useState } from "react";
import type { TimelineTerm } from "@/content/build";

const cellBase =
  "flex min-h-11 w-full items-center justify-between rounded-md px-3.5 text-left md:h-24 md:min-h-0 md:flex-col md:items-start md:p-2.5";

export default function Timeline({ terms }: { terms: TimelineTerm[] }) {
  const hasCourses = (t: TimelineTerm) => t.courses.length > 0;
  const [open, setOpen] = useState(() => terms.findLast((t) => !t.employer && hasCourses(t))?.id ?? null);
  const n = terms.length;

  return (
    <ol
      aria-label="Terms at Waterloo"
      className="flex flex-col gap-1.5 md:grid md:grid-cols-[repeat(var(--n),minmax(0,1fr))]"
      style={{ "--n": n } as React.CSSProperties}
    >
      {terms.map((t, i) => {
        const isOpen = t.id === open;
        const clickable = hasCourses(t);
        const tone = isOpen
          ? "border-[1.5px] border-ink bg-ink text-on-ink"
          : t.employer
            ? "bg-red text-white"
            : t.future
              ? "border-[1.5px] border-dashed border-study text-muted"
              : "border-[1.5px] border-study";
        const body = t.employer ? (
          <>
            <b className="text-[15px] md:order-2 md:text-sm md:leading-tight">{t.employer}</b>
            <span className="text-[13px] font-medium md:order-1 md:text-xs">{t.label}</span>
          </>
        ) : (
          <>
            <span className="font-semibold md:order-2">{t.label}</span>
            {clickable && <span className="text-[13px] font-medium opacity-75 md:hidden">Courses</span>}
          </>
        );
        return (
          <Fragment key={t.id}>
          <li
            className="term-fill order-(--o) grid grid-cols-[2.75rem_1fr] items-start gap-x-3 md:order-none md:flex md:flex-col md:gap-2"
            style={{ "--o": (n - 1 - i) * 2, animationDelay: `${i * 45}ms` } as React.CSSProperties}
          >
            <span className="text-[13px] leading-11 text-muted md:leading-normal">{t.short}</span>
            {clickable ? (
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`courses-${t.id}`}
                onClick={() => setOpen(isOpen ? null : t.id)}
                className={`${cellBase} ${tone} cursor-pointer ${t.employer ? "md:justify-between" : "md:justify-end"}`}
              >
                {body}
              </button>
            ) : (
              <span className={`${cellBase} ${tone} md:justify-end`}>{body}</span>
            )}
            {t.now && (
              <span className="col-start-2 mt-1 flex items-center gap-1.5 text-[13px] font-semibold md:mt-0">
                <span aria-hidden className="size-2 rounded-full bg-red" />
                Now
              </span>
            )}
          </li>
          {clickable && (
            <li
              hidden={t.id !== open}
              className="order-(--o) md:order-last md:col-span-full md:mt-2.5"
              style={{ "--o": (n - 1 - i) * 2 + 1 } as React.CSSProperties}
            >
              <div id={`courses-${t.id}`} role="region" aria-label={t.title} className="rounded-lg border border-t-[3px] border-rule border-t-ink bg-surface px-5 pb-6 pt-4 md:px-7">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-bold">{t.title}</h3>
                  <button type="button" aria-label="Close the course list" onClick={() => setOpen(null)} className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full">
                    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <ul className="mt-3 grid gap-x-10 gap-y-2.5 md:grid-cols-[repeat(auto-fill,minmax(20rem,1fr))]">
                  {t.courses.map((c) => (
                    <li key={c.code} className="flex gap-3.5 text-base">
                      <span className="w-21 shrink-0 font-bold">{c.code}</span>
                      <span className="text-muted">{c.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          )}
          </Fragment>
        );
      })}
    </ol>
  );
}
