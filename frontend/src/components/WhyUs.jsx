import { UserRound, Palette, Zap, Search, ShieldCheck, EyeOff } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const REASONS = [
  { icon: UserRound, title: "Persoonlijk contact", desc: "Directe, betrokken communicatie van begin tot oplevering." },
  { icon: Palette, title: "Modern design", desc: "Premium, verfijnd ontwerp dat jouw merk laat opvallen." },
  { icon: Zap, title: "Snelle oplevering", desc: "Efficiënt proces zonder in te leveren op kwaliteit." },
  { icon: Search, title: "SEO-geoptimaliseerd", desc: "Beter vindbaar in Google, meer bezoekers en klanten." },
  { icon: ShieldCheck, title: "100% eigendom", desc: "De website, het domein en de hosting zijn volledig van jou." },
  { icon: EyeOff, title: "Geen verborgen kosten", desc: "Volledig transparant, je weet vooraf precies waar je aan toe bent." },
];

export const WhyUs = () => {
  return (
    <section className="relative section-glow py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-5 relative z-10">
        <SectionHeading
          eyebrow="Waarom Scale Digital?"
          title="De voordelen van samenwerken"
          subtitle="Kwaliteit, transparantie en persoonlijke aandacht staan bij elk project centraal."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <div
                data-testid={`why-card-${i}`}
                className="flex h-full items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#BFDBFE]"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#3B82F6]/10 text-[#2563EB]">
                  <r.icon size={22} strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#0F172A]">{r.title}</h3>
                  <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">{r.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
