import { motion } from "framer-motion";
import { Check, ArrowRight, LifeBuoy } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const FEATURES = [
  "Professioneel maatwerk ontwerp dat past bij jouw bedrijf",
  "Moderne, snelle website met premium uitstraling",
  "Volledig geschikt voor mobiel, tablet en desktop",
  "SEO-vriendelijke opbouw voor betere vindbaarheid",
  "Volledige installatie en inrichting van jouw hosting bij TransIP",
  "Koppeling van jouw domeinnaam",
  "Eén revisieronde om alles naar wens af te ronden",
  "Website volledig gebruiksklaar opgeleverd",
  "Alle inloggegevens van jouw website, domein en hosting",
  "Persoonlijke begeleiding door Jorg, van eerste gesprek tot oplevering",
  "Direct en persoonlijk contact via WhatsApp, zonder gedoe met e-mails",
  "100% jouw eigendom",
];

export const Package = () => {
  return (
    <section id="pakket" className="relative py-24 sm:py-32 bg-[#F8FAFC] overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[420px] w-[700px] rounded-full bg-[#3B82F6]/8 blur-[130px]" />
      <div className="mx-auto max-w-5xl px-5 relative z-10">
        <SectionHeading
          eyebrow="Websitepakket"
          title="Eén helder pakket. Geen verrassingen."
          subtitle="Jouw professionele website, volledig in eigen beheer — transparant en zonder verplichte abonnementen."
        />

        <Reveal delay={0.1}>
          <div className="mt-14 grid overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_40px_90px_-50px_rgba(37,99,235,0.45)] lg:grid-cols-5">
            {/* Accent panel */}
            <div className="relative flex flex-col justify-between bg-gradient-to-br from-[#3B82F6] to-[#2563EB] p-9 lg:col-span-2 lg:p-10">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-[80px]" />
              <div className="relative z-10">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                  Websitepakket
                </span>
                <h3 className="mt-6 text-2xl font-bold text-white">Zelf in Beheer</h3>
                <div className="mt-4 flex items-end gap-2">
                  <span className="text-5xl font-bold text-white sm:text-6xl">€499</span>
                </div>
                <p className="mt-2 text-sm text-blue-100">Eenmalig · excl. btw</p>

                <p className="mt-6 font-semibold text-white leading-snug">
                  Jouw professionele website, zonder verplichte abonnementen.
                </p>
                <div className="mt-4 space-y-3 text-sm text-blue-50/90 leading-relaxed">
                  <p>
                    Een moderne website op maat, zonder verborgen kosten. Wij regelen de volledige
                    installatie en richten jouw hosting bij TransIP van A tot Z voor je in. De
                    hosting staat op jouw naam en je betaalt rechtstreeks aan TransIP.
                  </p>
                  <p>
                    Na oplevering ontvang je alle inloggegevens en ben je volledig eigenaar van
                    jouw website. Je zit nergens aan vast bij Scale Digital.
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-9">
                <a
                  href="#contact"
                  data-testid="package-cta"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#2563EB] shadow-lg shadow-blue-900/20 transition-transform hover:-translate-y-0.5"
                >
                  Plan een vrijblijvend telefonisch gesprek
                  <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1" />
                </a>
                <p className="mt-4 text-xs text-blue-100 leading-relaxed">
                  Eenmalig €499 voor jouw website. Geen verplichte abonnementen of maandelijkse
                  kosten bij Scale Digital.
                </p>
                <p className="mt-4 text-sm font-semibold text-white">
                  Jouw website. Jouw eigendom. Jouw vrijheid.
                </p>
              </div>
            </div>

            {/* Details panel */}
            <div data-testid="package-zelf" className="p-9 lg:col-span-3 lg:p-10">
              <h4 className="text-base font-semibold text-[#0F172A]">Wat is inbegrepen?</h4>
              <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                {FEATURES.map((f, i) => (
                  <motion.li
                    key={f}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.03 }}
                    className="flex items-start gap-3 text-sm text-[#475569]"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#3B82F6]/15 text-[#2563EB]">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span className="leading-snug">{f}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-7 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF] p-5">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#3B82F6]/15 text-[#2563EB]">
                    <LifeBuoy size={18} />
                  </span>
                  <h5 className="font-semibold text-[#0F172A]">Ook na oplevering kun je bij ons terecht</h5>
                </div>
                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  Wil je later teksten aanpassen, foto's vervangen of nieuwe pagina's toevoegen?
                  Geen probleem! Ook na oplevering staat Jorg voor je klaar. Aanpassingen zijn
                  mogelijk tegen een vooraf afgesproken meerprijs.
                </p>
              </div>

              <p className="mt-5 text-xs italic text-[#64748B] leading-relaxed">
                Hosting bij TransIP: circa €10–€15 per maand, rechtstreeks aan TransIP.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
