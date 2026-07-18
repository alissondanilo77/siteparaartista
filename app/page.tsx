"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useMemo, useRef } from "react";

import { useSmoothScrollTo } from "./_components/hooks/useSmoothScrollTo";

import SectionTitle from "./_components/SectionTitle";
import About from "./_components/About";
import Works from "./_components/Works";
import Process from "./_components/Process";
import Contact from "./_components/Contact";
import Beats from "./_components/Beats";



type Work = {
  id: string;
  artist: string;
  project: string;
  year: string;
  role: string;
};

const works: Work[] = [
  { id: "w1", artist: "Arkan X", project: "NEON NOIR EP", year: "2026", role: "Beat Production" },
  { id: "w2", artist: "Mara Vibe", project: "VINYL GHOST", year: "2025", role: "Co-Write + Mix" },
  { id: "w3", artist: "Kairo 9th", project: "PHONK HEAT", year: "2025", role: "Beat Production" },
  { id: "w4", artist: "SoraLounge", project: "DEEP HOUSE MIRROR", year: "2024", role: "Beat + Sound Design" },
  { id: "w5", artist: "Rima Urbana", project: "STREET CHORDS", year: "2024", role: "Beat Production" },
];



export default function Home() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: scrollRef, offset: ["start start", "end start"] });
  const bgShift = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const bgFade = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 0.25, 0]);

  const scrollTo = useSmoothScrollTo();

  const genres = useMemo(() => ["Rap", "Trapsoul", "Phonk", "Deep House", "Soul"], []);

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

      {/* HERO */}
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

      {/* ABOUT */}
      <section id="sobre" className="px-[clamp(18px,4vw,44px)] py-20">
        <div className="max-w-[980px]">
          <SectionTitle kicker="Sobre" title="Visão artística + atmosfera." />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-[62ch] font-[var(--font-inter)] text-[rgba(255,255,255,0.78)] leading-relaxed"
          >
            Beats que transitam entre soul contemporâneo, future beats e R&B alternativo. Texturas orgânicas, grooves sofisticados e uma estética sonora sem fronteiras.
            espaço para a voz — e uma sensação que fica depois do último kick.
          </motion.p>
        </div>
      </section>

      {/* BEATS */}
      <Beats />





      {/* WORKS */}
      <section id="works" className="px-[clamp(10px,4vw,20px)] py-20">
        <div className="max-w-[500px]">
          <SectionTitle kicker="Works" title="Projetos e colaborações." />

          <div className="overflow-hidden rounded-[18px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)]">
            <div className="grid grid-cols-1 gap-0 md:grid-cols-12">
              <div className="hidden md:block md:col-span-12">
                <div className="px-6 py-4 text-xs tracking-[0.28em] uppercase text-[rgba(255,255,255,0.55)]">
                  Resultado / Crédito
                </div>
              </div>
              {works.map((w, i) => (
                <motion.div
                  key={w.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.55, ease: "easeOut", delay: i * 0.03 }}
                  className="group md:col-span-12"
                >
                  <div className="flex flex-col gap-2 px-6 py-5 md:flex-row md:items-center md:justify-between">
                    <div className="min-w-0">
                      <div className="text-xs tracking-[0.22em] uppercase text-[rgba(255,255,255,0.55)]">{w.year}</div>
                      <div className="mt-1 font-[var(--font-space-grotesk)] text-2xl leading-none tracking-tight">
                        {w.project}
                      </div>
                      <div className="mt-2 text-sm text-[rgba(255,255,255,0.76)]">{w.artist}</div>
                    </div>
                    <div className="mt-1 text-sm text-[rgba(255,255,255,0.7)] md:mt-0">
                      <span className="mr-3 text-[rgba(255,255,255,0.55)]">Role</span>
                      {w.role}
                    </div>
                  </div>
                  {i < works.length - 1 ? (
                    <div className="h-px w-full bg-[rgba(255,255,255,0.10)]" />
                  ) : null}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="processo" className="px-[clamp(18px,4vw,44px)] py-20">
        <div className="max-w-[980px]">
          <SectionTitle kicker="Processo" title="Como os beats nascem." />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                n: "01",
                t: "Amostra + intenção",
                d: "Eu começo pela textura: vinil, ruído e espaço. A ideia já vem antes do padrão.",
              },
              {
                n: "02",
                t: "Groove que respira",
                d: "O swing vem do corpo: bateria e graves trabalhando juntos, sem pressa.",
              },
              {
                n: "03",
                t: "Atmosfera no mix",
                d: "Reverb, corte e presença. O beat vira cena — e a voz entra como protagonista.",
              },
            ].map((step) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                whileHover={{ y: -4 }}
                className="relative overflow-hidden rounded-[18px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] p-6"
              >
                <div className="text-[11px] tracking-[0.28em] uppercase text-[rgba(255,255,255,0.55)]">Step</div>
                <div className="mt-3 inline-flex items-center gap-3">
                  <div className="text-4xl font-[var(--font-space-grotesk)] tracking-tight text-[rgba(255,255,255,0.9)]">
                    {step.n}
                  </div>
                  <div className="h-px flex-1 bg-[rgba(255,255,255,0.14)]" />
                </div>
                <div className="mt-4 font-[var(--font-space-grotesk)] text-2xl tracking-tight">
                  {step.t}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[rgba(255,255,255,0.74)]">
                  {step.d}
                </p>
                <motion.div
                  aria-hidden
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(124,255,203,0.18),transparent_55%)] opacity-0"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contato" className="px-[clamp(18px,4vw,44px)] py-20">
        <div className="max-w-[980px]">
          <SectionTitle kicker="Contato" title="Vamos transformar ideia em atmosfera." />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            <div className="rounded-[18px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] p-6">
              <div className="text-xs tracking-[0.28em] uppercase text-[rgba(255,255,255,0.55)]">Redes</div>
              <div className="mt-4 flex flex-col gap-3">
                <a className="group flex items-center justify-between rounded-xl border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] px-4 py-3 transition hover:border-[rgba(255,255,255,0.28)]" href="#">
                  <span className="text-sm text-[rgba(255,255,255,0.86)]">Instagram</span>
                  <span className="text-xs text-[rgba(255,255,255,0.55)] group-hover:text-[rgba(124,255,203,0.9)]">@lexdomini</span>
                </a>
                <a className="group flex items-center justify-between rounded-xl border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] px-4 py-3 transition hover:border-[rgba(255,255,255,0.28)]" href="#">
                  <span className="text-sm text-[rgba(255,255,255,0.86)]">YouTube</span>
                  <span className="text-xs text-[rgba(255,255,255,0.55)] group-hover:text-[rgba(124,255,203,0.9)]">/lexdomini</span>
                </a>
                <a className="group flex items-center justify-between rounded-xl border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] px-4 py-3 transition hover:border-[rgba(255,255,255,0.28)]" href="#">
                  <span className="text-sm text-[rgba(255,255,255,0.86)]">SoundCloud</span>
                  <span className="text-xs text-[rgba(255,255,255,0.55)] group-hover:text-[rgba(124,255,203,0.9)]">/lexdomini</span>
                </a>
              </div>
            </div>

            <div className="rounded-[18px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] p-6">
              <div className="text-xs tracking-[0.28em] uppercase text-[rgba(255,255,255,0.55)]">Email</div>
              <div className="mt-4 font-[var(--font-space-grotesk)] text-[clamp(20px,2.5vw,30px)] tracking-tight text-[rgba(255,255,255,0.92)]">
                alissonfluente@gmail.com
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[rgba(255,255,255,0.72)]">
                Para colaborações, licenças e sessões: mande referência do gênero + vibe que você quer.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="mailto:hello@lexdomini.com"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold tracking-tight text-black transition hover:bg-[rgba(255,255,255,0.9)]"
                >
                  Enviar Email
                </a>
                <Link
                  href="#beats"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.04)] px-6 text-sm font-semibold tracking-tight text-[rgba(255,255,255,0.92)] transition hover:border-[rgba(255,255,255,0.28)] hover:bg-[rgba(255,255,255,0.07)]"
                >
                  Voltar aos Beats
                </Link>
              </div>
            </div>
          </motion.div>

          <div className="mt-10 border-t border-[rgba(255,255,255,0.10)] pt-6 text-xs text-[rgba(255,255,255,0.55)]">
            © {new Date().getFullYear()} LEX DOMINI. Built for night energy.
          </div>
        </div>
      </section>
    </div>
  );
}

