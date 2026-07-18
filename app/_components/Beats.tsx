"use client";

import { motion } from "framer-motion";
import AudioPreview from "./AudioPreview";
import SectionTitle from "./SectionTitle";

type Beat = {
  id: string;
  title: string;
  vibe: string;
  tags: string[];
  audioSrc?: string; // Receberá o link do SoundCloud (ex: https://soundcloud.com/...)
};

const beats: Beat[] = [
  {
    id: "lex-noir-01",
    title: "LEX DOMINI drum kit",
    vibe: "Trap noturno / atmosfera densa",
    tags: ["Trapsoul"],
    audioSrc: "https://soundcloud.com/lexdomini/crazylove",
  },

  {
    id: "lex-soul-02",
    title: "LEX DOMINI samples",
    vibe: "Soul sample / RnB vibes",
    tags: ["Soul"],
  },
  
  {
    id: "lex-soul-03",
    title: "LEX DOMINI collabs",
    vibe: "Feautures",
    tags: ["Remix"],
  },

  {
    id: "lex-noir-04",
    title: "DRUM KIT LEX DOMINI vol.1",
    vibe: "Soundcloud vibes",
    tags: ["Trapsoul"],
  },
  {
    id: "lex-soul-05",
    title: "LEX DOMINI Racks para Ableton",
    vibe: "Racks de efeitos / Ableton",
    tags: ["Soul"], 
  },
];


export default function Beats() {
  return (
    <section id="beats" className="px-[clamp(18px,4vw,44px)] py-20">
      <div className="max-w-[1180px]">
        <SectionTitle kicker="Material" title=""/>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* CARD 2 - Download DRUMKITSITE.rar */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-[18px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)]"
          >
            <div className="relative overflow-hidden">
              <div className="aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/imagem1.png"
                  alt="DRUMKITSITE"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(124,255,203,0.18),transparent_55%)] opacity-70 transition duration-300 group-hover:opacity-100" />
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="mt-2 truncate font-[var(--font-space-grotesk)] text-2xl leading-none tracking-tight">
                    LEX DOMINI sample pack
                  </h3>
                </div>
              </div>

              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[rgba(255,255,255,0.72)]">
                Click em download para ter acesso aos Samples!

              </p>

              <div className="mt-5">
                <a
                  href="/DRUMKITSITE.rar"
                  download="DRUMKITSITE.rar"
                  className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-2 text-sm font-semibold tracking-tight text-black transition hover:bg-[rgba(255,255,255,0.9)]"
                >
                  Download
                </a>
              </div>
            </div>

            <motion.div
              aria-hidden
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,255,203,0.16),transparent_55%)] opacity-0"
            />
          </motion.article>

          {beats.map((beat, index) => (
            <motion.article
              key={beat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.04 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-[18px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)]"
            >

              <div className="relative overflow-hidden">
                <div className="aspect-[4/3]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      [
                        "/afrofuturismo-janelle.webp",
                        "/Get.jpg",
                        "/afrofuturism.webp",
                        "/imagem2.webp",
                        "/rack.webp",
                        "/imagem4.webp",
                      ][index % 6]
                    }
                    alt="Album cover"
                    className={
                      index % 6 === 4
                        ? "h-full w-full object-cover object-[50%_20%]"
                        : "h-full w-full object-cover"
                    }
                    loading="lazy"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(124,255,203,0.18),transparent_55%)] opacity-70 transition duration-300 group-hover:opacity-100" />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="mt-2 truncate font-[var(--font-space-grotesk)] text-2xl leading-none tracking-tight">
                      {beat.title}
                    </h3>
                  </div>
                  <div className="hidden flex-col items-end md:flex">
                    <div className="text-[11px] tracking-[0.28em] uppercase text-white/55">
                      Mood
                    </div>
                    <div className="text-sm text-white/78">{beat.tags[0]}</div>
                  </div>
                </div>

                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/72">
                  {beat.vibe}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {beat.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/12 bg-white/3 px-3 py-1 text-xs text-white/72"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5">
                  {/* cards sem preview/player: 3º, 4º, 5º, 6º */}
                  {/* Player somente quando houver link SoundCloud (audioSrc) */}
                  {beat.audioSrc ? (
                    <AudioPreview key={beat.id} src={beat.audioSrc} title={beat.title} />
                  ) : null}
                </div>

                <motion.div
                  aria-hidden
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,255,203,0.16),transparent_55%)] opacity-0"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}