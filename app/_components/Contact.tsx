"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import SectionTitle from "./SectionTitle";

export default function Contact() {

  return (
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
              <a
                className="group flex items-center justify-between rounded-xl border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] px-4 py-3 transition hover:border-[rgba(255,255,255,0.28)]"
                href="#"
              >
                <span className="text-sm text-[rgba(255,255,255,0.86)]">Instagram</span>
                <span className="text-xs text-[rgba(255,255,255,0.55)] group-hover:text-[rgba(124,255,203,0.9)]">
                  @lexdomini
                </span>
              </a>
              <a
                className="group flex items-center justify-between rounded-xl border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] px-4 py-3 transition hover:border-[rgba(255,255,255,0.28)]"
                href="#"
              >
                <span className="text-sm text-[rgba(255,255,255,0.86)]">YouTube</span>
                <span className="text-xs text-[rgba(255,255,255,0.55)] group-hover:text-[rgba(124,255,203,0.9)]">
                  /lexdomini
                </span>
              </a>
              <a
                className="group flex items-center justify-between rounded-xl border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] px-4 py-3 transition hover:border-[rgba(255,255,255,0.28)]"
                href="#"
              >
                <span className="text-sm text-[rgba(255,255,255,0.86)]">SoundCloud</span>
                <span className="text-xs text-[rgba(255,255,255,0.55)] group-hover:text-[rgba(124,255,203,0.9)]">
                  /lexdomini
                </span>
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
  );
}

