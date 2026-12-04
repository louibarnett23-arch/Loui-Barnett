import type { MouseEvent } from "react";

export function isPlainLeftClick(event: MouseEvent<HTMLElement>): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export const BUTTON_CLASSES = {
  gold: "inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 bg-gold text-navy-950 hover:bg-[#d8bb80] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20",
  outlineIvory:
    "inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 border border-ivory/40 text-ivory hover:border-gold hover:text-gold",
  navy: "inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 bg-navy-950 text-ivory hover:bg-navy-800 hover:-translate-y-0.5",
  navCta:
    "items-center justify-center gap-2 bg-gold px-5 py-2 text-sm font-semibold tracking-wide text-navy-950 transition-all duration-300 hover:bg-[#d8bb80] hover:-translate-y-0.5",
};
