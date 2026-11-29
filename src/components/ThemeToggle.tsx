"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

const subscribe = () => () => {};

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const isDark = !mounted || resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="rounded-md p-2 transition hover:scale-110 hover:text-accent-500 active:scale-90"
    >
      {isDark ? <FaMoon /> : <FaSun />}
    </button>
  );
}
