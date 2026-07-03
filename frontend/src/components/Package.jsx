import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const INCLUDED = [
  "Professioneel maatwerk ontwerp dat past bij jouw bedrijf",
  "Moderne, snelle website met premium uitstraling",
  "Volledig geoptimaliseerd voor mobiel, tablet en desktop",
  "SEO-vriendelijke opbouw voor een betere online vindbaarheid",
  "Gebruiksvriendelijke website die vertrouwen uitstraalt",
  "Koppeling van jouw domeinnaam en hosting",
  "Veilig beveiligd met SSL-certificaat",
  "Eén revisieronde om alles naar wens af te ronden",
  "Volledig gebruiksklaar opgeleverd",
  "100% jouw eigendom",
];

export const Package = () => {
  return (
    <section id="pakket" className="relative py-24 sm:py-32 bg-[#0F172A] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[600px] rounded-full bg-[#3B82F6]/12 blur-[130px]" />
      <div className="mx-auto max-w-5xl px-5 relative z-10">
        <SectionHeading
          eyebrow="Websitepakket"
          title="Één compleet pakket. Alles inbegrepen."
          subtitle="Transparant, eerlijk en premium — geen verrassingen achteraf."
        />

        <Reveal delay={0.1}>
          <div className="mt-14 grid overflow-hidden rounded-3xl border border-[#334155] glow-primary lg:grid-cols-5">
            <div className="relative bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] p-9 lg:col-span-2 lg:p-10 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                  Websitepakket
                </span>
                <div className="mt-8">
                  <div className="flex items-end gap-2">
                    <span className="text-5xl font-bold text-white sm:text-6xl">€499</span>
                  </div>
                  <p className="mt-2 text-sm text-blue-100">exclusief btw · eenmalig</p>
                </div>
                <p className="mt-6 text-blue-50/90 leading-relaxed">
                  Een complete, professionele website op maat — volledig gebruiksklaar
                  opgeleverd en 100% jouw eigendom.
                </p>
              </div>
              <a
                href="#contact"
                data-testid="package-cta"
                className="group mt-9 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition-transform hover:-translate-y-0.5"
              >
                Plan een vrijblijvend gesprek
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <div className="bg-[#1E293B]/60 p-9 lg:col-span-3 lg:p-10">
              <h3 className="text-lg font-semibold text-white">Inbegrepen in het pakket</h3>
              <ul className="mt-6 space-y-4">
                {INCLUDED.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.04 }}
                    className="flex items-start gap-3 text-[#CBD5E1]"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#3B82F6]/20 text-[#60A5FA]">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
