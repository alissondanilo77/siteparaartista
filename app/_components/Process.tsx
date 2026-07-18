"use client";

import { motion } from "framer-motion";

import SectionTitle from "./SectionTitle";

export default function Process() {

  return (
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
              <div className="mt-4 font-[var(--font-space-grotesk)] text-2xl tracking-tight">{step.t}</div>
              <p className="mt-3 text-sm leading-relaxed text-[rgba(255,255,255,0.74)]">{step.d}</p>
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
  );
}

