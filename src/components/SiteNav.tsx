"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const links = [
  ["about", "About"],
  ["work", "Work"],
  ["education", "Education"],
  ["projects", "Projects"],
  ["contact", "Contact"],
] as const;

const iconButton = "inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-rule";

export default function SiteNav({ name }: { name: string }) {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    links.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-10 border-b border-rule bg-ground/90 backdrop-blur">
      <div className="mx-auto flex min-h-18 max-w-290 items-center justify-between gap-4 px-5 md:px-10">
        <a href="#about" className="font-bold no-underline">
          {name}
        </a>
        <nav aria-label="Sections" className="flex items-center gap-2 md:gap-7">
          <ul
            id="site-links"
            className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-rule bg-ground px-5 pb-3 md:static md:flex md:flex-row md:gap-7 md:border-0 md:bg-transparent md:p-0`}
          >
            {links.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? "location" : undefined}
                  className={`block py-2 text-[15px] no-underline md:py-1 ${active === id ? "font-semibold shadow-[inset_0_-2px_0_var(--red)]" : ""}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            aria-label="Toggle dark theme"
            className={iconButton}
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path className="dark:hidden" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              <g className="hidden dark:block">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </g>
            </svg>
          </button>
          <button
            type="button"
            aria-label={open ? "Close the section menu" : "Open the section menu"}
            aria-expanded={open}
            aria-controls="site-links"
            className={`${iconButton} md:hidden`}
            onClick={() => setOpen((o) => !o)}
          >
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
}
