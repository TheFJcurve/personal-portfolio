"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";
import { sections, TOP_ANCHOR } from "@/content/sections";
import ThemeToggle from "./ThemeToggle";
import Icon from "./ui/Icon";

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = sections
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const linkClass = (id: string) =>
    `rounded-md px-3 py-2 text-sm font-medium transition hover:text-accent-500 ${
      active === id ? "text-accent-500" : ""
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-ink-200 bg-white/80 backdrop-blur dark:border-ink-700 dark:bg-ink-800/80">
      <nav aria-label="Main" className="mx-auto flex h-(--nav-height) max-w-6xl items-center justify-between px-4 sm:px-8">
        <a href={`#${TOP_ANCHOR}`} className="font-bold hover:text-accent-500">
          {profile.name}
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={linkClass(id)} aria-current={active === id ? "true" : undefined}>
              {label}
            </a>
          ))}
          <ThemeToggle />
        </div>

        <div className="flex items-center md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="rounded-md p-2"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-nav" className="flex flex-col border-t border-ink-200 px-4 pb-3 md:hidden dark:border-ink-700">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={linkClass(id)} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
