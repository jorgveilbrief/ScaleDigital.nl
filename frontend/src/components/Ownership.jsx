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
          <div className="relative overflow-hidden rounded-3xl border border-[#DBEAFE] bg-gradient-to-br from-[#EFF6FF] to-white p-9 sm:p-14 shadow-[0_30px_70px_-40px_rgba(37,99,235,0.35)]">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#3B82F6]/15 blur-[110px]" />
            <div className="relative z-10 grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="inline-block text-sm font-semibold uppercase tracking-widest text-[#2563EB]">
                  Groot voordeel
                </span>
                <h2 className="mt-4 text-3xl font-bold text-[#0F172A] sm:text-4xl lg:text-5xl leading-tight">
                  100% jouw <span className="text-gradient">eigendom</span>
                </h2>
                <div className="mt-6 space-y-4 text-[#475569] leading-relaxed">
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
                  <p className="text-[#0F172A] font-semibold">
                    Een groot voordeel ten opzichte van veel andere webdesignbureaus.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {POINTS.map((p, i) => (
                  <Reveal key={p.label} delay={i * 0.08}>
                    <div
                      data-testid={`ownership-point-${i}`}
                      className="flex flex-col items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                    >
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#3B82F6]/10 text-[#2563EB] ring-1 ring-[#3B82F6]/20">
                        <p.icon size={24} strokeWidth={1.8} />
                      </div>
                      <span className="font-semibold text-[#0F172A]">{p.label}</span>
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
