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
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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

  if (!mounted || !visible) return null;

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex origin-right scale-75 items-center">
        {/* @ts-expect-error Custom web component defined by /fruit-studio-ui/toggle.js */}
        <fruit-toggle ref={ref} label="Launch Terminal" />
      </div>
      <a
        href={TERMINAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="pr-1 font-mono text-[10px] tracking-widest text-secondary uppercase underline-offset-4 transition-colors hover:text-foreground hover:underline"
      >
        LIVE TERMINAL ↗
      </a>
    </div>
  );
}
