import { Tag, UserRound, KeyRound, RefreshCw, ArrowRight } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const PROMISES = [
  {
    icon: Tag,
    title: "Vaste prijs, geen verrassingen",
    desc: "Je weet vooraf precies wat je betaalt: €499 excl. btw. Geen verborgen kosten of onverwachte facturen achteraf.",
  },
  {
    icon: UserRound,
    title: "Eén persoonlijk aanspreekpunt",
    desc: "Je hebt van begin tot eind direct contact met mij. Geen accountmanagers of tussenpersonen.",
  },
  {
    icon: KeyRound,
    title: "100% jouw eigendom",
    desc: "Website, domeinnaam en hosting staan op jouw naam. Je zit nergens aan vast en kunt altijd zelf kiezen.",
  },
  {
    icon: RefreshCw,
    title: "Eén revisieronde inbegrepen",
    desc: "We schaven de website samen bij tot alles naar wens is, voordat hij live gaat.",
  },
];

export const Reviews = () => {
  return (
    <section className="relative section-glow py-24 sm:py-32 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-5 relative z-10">
        <SectionHeading
          eyebrow="Mijn belofte"
          title="Wat je van mij mag verwachten"
          subtitle="Eerlijk, transparant en persoonlijk — van het eerste gesprek tot de oplevering."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div
                data-testid={`promise-card-${i}`}
                className="card-surface flex h-full flex-col rounded-2xl p-7"
              >
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#3B82F6]/15 to-[#2563EB]/5 text-[#2563EB] ring-1 ring-[#3B82F6]/20">
                  <p.icon size={22} strokeWidth={1.8} />
                </div>
                <h3 className="text-lg font-semibold text-[#0F172A]">{p.title}</h3>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-5 rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:flex-row sm:text-left">
            <p className="flex-1 text-[#475569] leading-relaxed">
              Bij Scale Digital werk je rechtstreeks met mij, Jorg — geen groot bureau, maar
              persoonlijke aandacht van begin tot eind. Word een van mijn eerste klanten en
              profiteer van extra betrokkenheid en een scherpe vaste prijs.
            </p>
            <a
              href="#contact"
              data-testid="promise-cta"
              className="btn-primary group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
            >
              Neem contact op
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
