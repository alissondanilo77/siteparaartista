"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef } from "react";

type HeroProps = {
  scrollTo: (id: string) => void;
};

type Genre = string;

type UseSmoothScrollTo = () => (id: string) => void;

function useSmoothScrollTo(): (id: string) => void {
  return (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
}

export default function Hero({ scrollTo }: HeroProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    // Note: this relies on the ref wrapper being present in the page.
    // We keep it consistent with the original page.tsx structure.
    target: scrollRef,
    offset: ["start start", "end start"],
  });

  const bgShift = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const bgFade = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 0.25, 0]);

  const genres = useMemo<Genre[]>(() => ["Rap", "Trapsoul", "Phonk", "Deep House", "Soul"], []);

  return (
    <div ref={scrollRef} className="relative min-h-screen bg-black">
      <div className="noise" aria-hidden="true" />

      {/* Ambient background */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ opacity: bgFade }}
      >
        <motion.div
          className="absolute left-1/2 top-[-10%] h-[72vh] w-[72vh] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,255,203,0.18),transparent_60%)] blur-2xl"
          style={{ x: "-50%", y: bgShift }}
        />
        <motion.div
          className="absolute left-[10%] top-[20%] h-[48vh] w-[48vh] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,184,107,0.14),transparent_62%)] blur-2xl"
          style={{ x: "0px", y: bgShift }}
        />
      </motion.div>

      <section className="relative flex min-h-screen flex-col px-[clamp(18px,4vw,44px)] pb-16 pt-[clamp(22px,4vw,56px)]">
        <div className="flex items-start justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-xs tracking-[0.28em] uppercase text-[rgba(255,255,255,0.55)]"
          >
            International Beatmaker
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.08 }}
            className="hidden items-center gap-2 text-xs text-[rgba(255,255,255,0.6)] md:flex"
          >
            {genres.map((g, i) => (
              <span key={g} className="inline-flex items-center">
                <span className="mr-2 h-1.5 w-1.5 rounded-full bg-[rgba(255,255,255,0.22)]" />
                {g}
                {i < genres.length - 1 ? <span className="mx-2">/</span> : null}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="mt-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <h1 className="font-[var(--font-space-grotesk)] text-[clamp(56px,9vw,112px)] leading-[0.9] tracking-tight">
              LEX
              <span className="block text-[rgba(255,255,255,0.86)]">DOMINI</span>
            </h1>
            <p className="mt-6 max-w-[48ch] font-[var(--font-inter)] text-[clamp(14px,2vw,18px)] leading-relaxed text-[rgba(255,255,255,0.78)]">
              Crafting atmosphere through rhythm.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.12 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo("beats")}
              className="group inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold tracking-tight text-black transition hover:bg-[rgba(255,255,255,0.9)]"
            >
              Ouvir Beats
              <span className="ml-2 h-2 w-2 rounded-full bg-[rgba(124,255,203,0.9)] opacity-0 transition group-hover:opacity-100" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("contato")}
              className="inline-flex h-12 items-center justify-center rounded-full border border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.04)] px-6 text-sm font-semibold tracking-tight text-[rgba(255,255,255,0.92)] transition hover:border-[rgba(255,255,255,0.28)] hover:bg-[rgba(255,255,255,0.07)]"
            >
              Trabalhar Juntos
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.18 }}
            className="mt-12 border-t border-[rgba(255,255,255,0.10)] pt-6"
          >
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div className="text-xs uppercase tracking-[0.28em] text-[rgba(255,255,255,0.55)]">
                Atelier / Afterhours
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

