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
    <section id="portfolio" className="relative py-24 sm:py-32 bg-[#F8FAFC]">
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
                className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-500 hover:border-[#BFDBFE] hover:shadow-[0_28px_60px_-28px_rgba(37,99,235,0.3)]"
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
                </div>
                <div className="flex items-end justify-between gap-4 p-6">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                      {p.tag}
                    </span>
                    <p className="mt-2 text-base text-[#475569]">{p.desc}</p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#E2E8F0] text-[#0F172A] transition-all duration-300 group-hover:bg-[#3B82F6] group-hover:border-[#3B82F6] group-hover:text-white">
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
