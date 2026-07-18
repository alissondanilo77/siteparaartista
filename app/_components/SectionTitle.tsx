import { motion } from "framer-motion";

export default function SectionTitle({
  kicker,
  title,
}: {
  kicker: string;
  title?: string;
}) {
  return (
    <div className="mb-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-[11px] tracking-[0.28em] uppercase text-[rgba(255,255,255,0.55)]"
      >
        {kicker}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mt-3 font-[var(--font-space-grotesk)] text-[clamp(28px,4.5vw,54px)] leading-[0.95] tracking-tight"
      >
        {title}
      </motion.h2>
    </div>
  );
}

