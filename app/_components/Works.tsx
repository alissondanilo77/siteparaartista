"use client";

import { motion } from "framer-motion";

import SectionTitle from "./SectionTitle";


type Work = {

  id: string;
  artist: string;
  project: string;
  year: string;
  role: string;
};



export default function Works({ works }: { works: Work[] }) {

  return (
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
                    <div className="text-xs tracking-[0.22em] uppercase text-[rgba(255,255,255,0.55)]">
                      {w.year}
                    </div>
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
  );
}

