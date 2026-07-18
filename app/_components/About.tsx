"use client";

import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section id="sobre" className="px-[clamp(18px,4vw,44px)] py-20">
      <div className="max-w-[980px]">
        <SectionTitle kicker="Sobre" title="Visão artística + atmosfera." />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-[62ch] font-[var(--font-inter)] text-white/80 leading-relaxed transform-gpu"
        >
          Beats que transitam entre soul contemporâneo, future beats e R&B alternativo. Texturas orgânicas, grooves sofisticados e uma estética sonora sem fronteiras.
          espaço para a voz — e uma sensação que fica depois do último kick.
        </motion.p>
      </div>
    </section>
  );
}


