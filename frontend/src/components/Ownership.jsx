import { KeyRound, Globe, Server, ShieldCheck } from "lucide-react";
import { Reveal } from "./shared";

const POINTS = [
  { icon: Globe, label: "Jouw domeinnaam" },
  { icon: Server, label: "Jouw hosting" },
  { icon: KeyRound, label: "Alle inloggegevens" },
  { icon: ShieldCheck, label: "Volledige controle" },
];

export const Ownership = () => {
  return (
    <section className="relative py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] to-[#020817] p-9 sm:p-14 shadow-[0_40px_90px_-40px_rgba(15,23,42,0.6)]">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#3B82F6]/25 blur-[110px]" />
            <div className="relative z-10 grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="inline-block text-sm font-semibold uppercase tracking-widest text-[#60A5FA]">
                  Groot voordeel
                </span>
                <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl leading-tight">
                  100% jouw <span className="text-gradient-light">eigendom</span>
                </h2>
                <div className="mt-6 space-y-4 text-[#CBD5E1] leading-relaxed">
                  <p>Na oplevering is de website volledig van jou.</p>
                  <p>
                    De website wordt geplaatst op een hostingaccount op jouw naam. Je ontvangt
                    alle benodigde inloggegevens en bent volledig eigenaar van de website, het
                    domein en de hosting.
                  </p>
                  <p>
                    Je zit niet vast aan Scale Digital en kunt op ieder moment zelf kiezen of je
                    de website door ons laat beheren of elders onderbrengt.
                  </p>
                  <p className="text-white font-medium">
                    Een groot voordeel ten opzichte van veel andere webdesignbureaus.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {POINTS.map((p, i) => (
                  <Reveal key={p.label} delay={i * 0.08}>
                    <div
                      data-testid={`ownership-point-${i}`}
                      className="flex flex-col items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                    >
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#3B82F6]/20 text-[#60A5FA] ring-1 ring-[#3B82F6]/30">
                        <p.icon size={24} strokeWidth={1.8} />
                      </div>
                      <span className="font-semibold text-white">{p.label}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
