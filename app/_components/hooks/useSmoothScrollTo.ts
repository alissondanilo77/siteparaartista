"use client";

export type SmoothScrollTo = (id: string) => void;

export function useSmoothScrollTo(): SmoothScrollTo {
  return (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
}

