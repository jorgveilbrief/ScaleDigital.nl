import { Star, Quote } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const REVIEWS = [
  {
    name: "Lisa Bakker",
    role: "Eigenaar, Beautysalon",
    text: "Ik ben ontzettend blij met mijn nieuwe website. Het ziet er professioneel uit en ik krijg regelmatig complimenten van klanten. Alles verliep persoonlijk en snel.",
    initials: "LB",
  },
  {
    name: "Mark de Vries",
    role: "Eigenaar, Kapsalon",
    text: "Precies wat ik zocht: een moderne, snelle website waar ik trots op ben. De samenwerking was fijn en ik ben nu volledig eigenaar van alles.",
    initials: "MV",
  },
  {
    name: "Sophie Janssen",
    role: "Ondernemer, Horeca",
    text: "Van het eerste gesprek tot de oplevering top geregeld. De website straalt precies de kwaliteit uit die bij mijn zaak past. Absolute aanrader.",
    initials: "SJ",
  },
];

export const Reviews = () => {
  return (
    <section className="relative section-glow py-24 sm:py-32 bg-[#0F172A]">
      <div className="mx-auto max-w-7xl px-5 relative z-10">
        <SectionHeading
          eyebrow="Reviews"
          title="Wat ondernemers zeggen"
          subtitle="Vertrouwen opgebouwd door persoonlijke aandacht en premium resultaten."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <div
                data-testid={`review-card-${i}`}
                className="card-surface flex h-full flex-col rounded-2xl p-8"
              >
                <Quote size={32} className="text-[#3B82F6]/40" />
                <div className="mt-4 flex gap-1">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={16} className="fill-[#60A5FA] text-[#60A5FA]" />
                  ))}
                </div>
                <p className="mt-5 flex-1 text-[#CBD5E1] leading-relaxed">"{r.text}"</p>
                <div className="mt-6 flex items-center gap-3 border-t border-[#334155] pt-5">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#3B82F6] to-[#2563EB] text-sm font-bold text-white">
                    {r.initials}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{r.name}</p>
                    <p className="text-sm text-[#CBD5E1]">{r.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
