import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { IMAGES } from "../data/content";

const USPS = ["100% eigendom", "Snelle oplevering", "SEO-vriendelijk", "Volledig responsive"];

export const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div className="absolute inset-0 grid-bg opacity-80" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-[#3B82F6]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-1.5 text-sm text-[#475569] shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#3B82F6] animate-pulse" />
              Complete website vanaf €499 — of volledig uit handen
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 text-4xl font-bold leading-[1.05] text-[#0F172A] sm:text-5xl lg:text-6xl"
            >
              Websites die jouw <span className="text-gradient">bedrijf laten groeien.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-xl text-base text-[#475569] sm:text-lg leading-relaxed"
            >
              Professionele websites voor kappers, salons, horeca en lokale ondernemers in
              Nederland en België. Vaste prijs vanaf €499 — en 100% jouw eigendom.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#contact"
                data-testid="hero-cta-primary"
                className="btn-primary group inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white"
              >
                Plan een vrijblijvend gesprek
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#pakket"
                data-testid="hero-cta-secondary"
                className="btn-ghost inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold"
              >
                Bekijk de pakketten
              </a>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-x-6 sm:gap-y-3"
            >
              {USPS.map((u) => (
                <li key={u} className="flex items-center gap-2 text-sm text-[#475569]">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[#3B82F6]/10 text-[#2563EB]">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {u}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-[#3B82F6]/15 to-transparent blur-2xl" />
            <div className="relative animate-float">
              <img
                src={IMAGES.hero}
                alt="Premium website mockup op laptop"
                loading="eager"
                width="1200"
                height="805"
                className="w-full rounded-2xl border border-[#E2E8F0] shadow-[0_40px_80px_-30px_rgba(15,23,42,0.35)]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
