import { Monitor, Search, CreditCard, MapPin, Sparkles } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const SERVICES = [
  {
    icon: Monitor,
    title: "Professionele bedrijfswebsites",
    desc: "Krachtige websites op maat die jouw bedrijf professioneel presenteren en vertrouwen uitstralen.",
  },
  {
    icon: Search,
    title: "SEO-geoptimaliseerde websites",
    desc: "Slim opgebouwde websites die beter vindbaar zijn in Google en meer bezoekers aantrekken.",
  },
  {
    icon: CreditCard,
    title: "Visitekaartje-websites",
    desc: "Een compacte, stijlvolle website die jouw onderneming direct online zet met een premium uitstraling.",
  },
  {
    icon: MapPin,
    title: "Websites voor lokale ondernemers",
    desc: "Gericht op kappers, salons, horeca en lokale bedrijven die meer klanten uit de buurt willen bereiken.",
  },
  {
    icon: Sparkles,
    title: "Moderne websites met premium uitstraling",
    desc: "Verfijnd design met subtiele animaties en micro-interacties die kwaliteit en betrouwbaarheid uitstralen.",
  },
];

export const Services = () => {
  return (
    <section id="diensten" className="relative py-24 sm:py-32 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          eyebrow="Diensten"
          title="Waar Scale Digital in gespecialiseerd is"
          subtitle="Van visitekaartje-websites tot volledige bedrijfswebsites — altijd modern, snel en op maat."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07}>
              <div
                data-testid={`service-card-${i}`}
                className="card-surface group h-full rounded-2xl p-8"
              >
                <div className="mb-6 grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-[#3B82F6]/15 to-[#2563EB]/5 text-[#2563EB] ring-1 ring-[#3B82F6]/20 transition-transform group-hover:scale-110">
                  <s.icon size={26} strokeWidth={1.8} />
                </div>
                <h3 className="text-xl font-semibold text-[#0F172A]">{s.title}</h3>
                <p className="mt-3 text-[#475569] leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
