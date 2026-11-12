import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, y = 28, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const SectionHeading = ({ eyebrow, title, subtitle, center = true }) => (
  <div className={center ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
    {eyebrow && (
      <Reveal>
        <span className="inline-block text-sm font-semibold tracking-widest uppercase text-[#2563EB] mb-4">
          {eyebrow}
        </span>
      </Reveal>
    )}
    <Reveal delay={0.05}>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] leading-tight">
        {title}
      </h2>
    </Reveal>
    {subtitle && (
      <Reveal delay={0.1}>
        <p className="mt-5 text-base sm:text-lg text-[#475569] leading-relaxed">
          {subtitle}
        </p>
      </Reveal>
    )}
  </div>
);
