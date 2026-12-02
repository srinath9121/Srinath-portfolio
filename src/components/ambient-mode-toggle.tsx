"use client";

import { useEffect, useRef, useState } from "react";

type FruitToggleElement = HTMLElement & {
  checked: boolean;
};

const TERMINAL_URL = "https://india-macro-terminal.onrender.com/";

export function AmbientModeToggle() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<FruitToggleElement | null>(null);

  useEffect(() => {
    setMounted(true);
    const target = document.querySelector('[aria-labelledby="currently-building-heading"]');
    if (!target) {
      setVisible(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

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
    <div
      className={`flex flex-col items-end gap-1 transition-[opacity,transform,visibility] duration-[1500ms] ease-in-out motion-reduce:transition-none motion-reduce:transform-none ${
        visible
          ? "visible translate-y-0 opacity-100"
          : "invisible pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div className="flex origin-right scale-75 items-center">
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
