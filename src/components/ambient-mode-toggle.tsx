"use client";

import { useEffect, useRef, useState } from "react";

type FruitToggleElement = HTMLElement & {
  checked: boolean;
};

const TERMINAL_URL = "https://india-macro-terminal.onrender.com/";

export function AmbientModeToggle() {
  const [mounted, setMounted] = useState(false);
  const ref = useRef<FruitToggleElement | null>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    const el = ref.current;
    if (!el) return;

    let resetTimer: ReturnType<typeof setTimeout> | undefined;

    const handleChange = () => {
      const isChecked = Boolean(el.checked);
      document.documentElement.dataset.ambient = String(isChecked);

      if (isChecked) {
        window.open(TERMINAL_URL, "_blank", "noopener,noreferrer");
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          el.checked = false;
          document.documentElement.dataset.ambient = "false";
        }, 1200);
      }
    };

    el.addEventListener("change", handleChange);
    return () => {
      clearTimeout(resetTimer);
      el.removeEventListener("change", handleChange);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div className="flex w-full max-w-72 flex-col items-end gap-2">
      <div className="w-full aspect-video">
        {/* @ts-expect-error Custom web component defined by /fruit-studio-ui/toggle.js */}
        <fruit-toggle ref={ref} label="Launch Terminal" />
      </div>
      <a
        href={TERMINAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="Open Indian Macro Terminal in a new tab"
        aria-label="Open Indian Macro Terminal in a new tab"
        className="rounded-sm pr-1 font-mono text-[10px] tracking-widest text-secondary uppercase underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        LIVE TERMINAL ↗
      </a>
    </div>
  );
}
