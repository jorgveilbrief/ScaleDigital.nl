import { MapPin, Cake, BadgeCheck } from "lucide-react";
import { Reveal } from "./shared";
import { IMAGES } from "../data/content";

const PARAS = [
  "Mijn naam is Jorg Veilbrief, ik ben 25 jaar en woon in Leiderdorp. Vanuit mijn passie voor technologie en design ben ik Scale Digital gestart. Ik geloof dat iedere ondernemer een professionele website verdient die vertrouwen uitstraalt en helpt om online te groeien.",
  "Ik ben gediplomeerd Software Developer en werk daarnaast als ICT-medewerker. Door deze combinatie van technische kennis en praktijkervaring bouw ik websites die niet alleen modern en professioneel ogen, maar ook snel, veilig en gebruiksvriendelijk zijn.",
  "Persoonlijk contact staat bij mij centraal. Ik neem de tijd om jouw onderneming en wensen te leren kennen, zodat we samen een website ontwikkelen die perfect aansluit bij jouw bedrijf en doelgroep.",
  "Mijn doel is niet alleen om een mooie website op te leveren, maar om ondernemers te helpen groeien met een sterke online uitstraling. Daarom lever ik iedere website volledig op naam van de klant op, zodat jij altijd 100% eigenaar bent van jouw website, domeinnaam en hosting.",
];

export const About = () => {
  return (
    <section id="over-mij" className="relative py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16 lg:items-center">
          <Reveal className="lg:col-span-2">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#3B82F6]/15 to-transparent blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-[#E2E8F0] bg-gradient-to-b from-[#EFF6FF] to-[#DBEAFE] aspect-[4/5] shadow-[0_30px_70px_-35px_rgba(15,23,42,0.35)]">
                <img
                  src={IMAGES.about}
                  alt="Jorg Veilbrief — oprichter Scale Digital"
                  loading="lazy"
                  width="820"
                  height="1227"
                  className="absolute inset-0 h-full w-full object-contain object-bottom"
                />
                <div className="absolute inset-x-4 bottom-4 glass rounded-2xl px-5 py-4">
                  <p className="text-lg font-semibold text-[#0F172A]">Jorg Veilbrief</p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#475569]">
                    <span className="flex items-center gap-1.5"><Cake size={14} /> 25 jaar</span>
                    <span className="flex items-center gap-1.5"><MapPin size={14} /> Leiderdorp</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-3">
            <Reveal>
              <span className="inline-block text-sm font-semibold uppercase tracking-widest text-[#2563EB]">
                Over mij
              </span>
              <h2 className="mt-4 text-3xl font-bold text-[#0F172A] sm:text-4xl leading-tight">
                Persoonlijk, betrokken en gedreven.
              </h2>
            </Reveal>

            <div className="mt-6 space-y-4">
              {PARAS.map((p, i) => (
                <Reveal key={i} delay={0.05 + i * 0.05}>
                  <p className="text-[#475569] leading-relaxed">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-3">
                {["Gediplomeerd Software Developer", "ICT-medewerker", "Persoonlijk contact"].map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-sm text-[#475569]"
                  >
                    <BadgeCheck size={16} className="text-[#2563EB]" />
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
