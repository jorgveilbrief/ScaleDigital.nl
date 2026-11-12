import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";
import { IMAGES } from "../data/content";

const PROJECTS = [
  { img: IMAGES.portfolio.salon, tag: "Beauty & Wellness", desc: "Elegante website met online sfeer en boekingsfocus." },
  { img: IMAGES.portfolio.kapper, tag: "Kapsalon", desc: "Stoere, moderne site die direct nieuwe klanten aantrekt." },
  { img: IMAGES.portfolio.horeca, tag: "Horeca", desc: "Sfeervolle website met menu en reserveringen." },
  { img: IMAGES.portfolio.corporate, tag: "Zakelijk", desc: "Professionele bedrijfswebsite die vertrouwen uitstraalt." },
];

export const Portfolio = () => {
  return (
    <section id="portfolio" className="relative py-24 sm:py-32 bg-[#0F172A]">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          eyebrow="Voorbeelddesigns"
          title="Een indruk van wat ik voor je maak"
          subtitle="Voorbeeldconcepten voor verschillende branches. Jouw website wordt volledig op maat ontworpen, afgestemd op jouw bedrijf en doelgroep."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.tag} delay={i * 0.08}>
              <div
                data-testid={`portfolio-card-${i}`}
                className="group relative overflow-hidden rounded-2xl border border-[#334155] bg-[#1E293B] transition-all duration-500 hover:border-[#60A5FA]/60 hover:shadow-2xl hover:shadow-blue-950/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.img}
                    alt={`Voorbeelddesign — ${p.tag}`}
                    loading="lazy"
                    width="900"
                    height="900"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-[#020817]/20 to-transparent opacity-80" />
                </div>
                <div className="flex items-end justify-between gap-4 p-6">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                      {p.tag}
                    </span>
                    <p className="mt-2 text-base text-[#CBD5E1]">{p.desc}</p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#334155] text-white transition-all duration-300 group-hover:bg-[#3B82F6] group-hover:border-[#3B82F6]">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
