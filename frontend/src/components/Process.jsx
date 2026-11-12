import { MessagesSquare, PenTool, Code2, Rocket } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const STEPS = [
  { icon: MessagesSquare, num: "01", title: "Kennismaking", desc: "We bespreken jouw bedrijf en wensen." },
  { icon: PenTool, num: "02", title: "Ontwerp", desc: "Ik ontwerp een moderne website die perfect past bij jouw onderneming." },
  { icon: Code2, num: "03", title: "Ontwikkeling", desc: "De website wordt professioneel ontwikkeld, geoptimaliseerd en getest." },
  { icon: Rocket, num: "04", title: "Livegang", desc: "Na jouw akkoord wordt de website volledig opgeleverd op jouw eigen hostingaccount." },
];

export const Process = () => {
  return (
    <section className="relative py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          eyebrow="Werkwijze"
          title="Van idee naar livegang in 4 stappen"
          subtitle="Een helder en persoonlijk proces, zonder verrassingen."
        />

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-[#E2E8F0] to-transparent lg:block" />
          <div className="grid gap-8 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.num} delay={i * 0.1}>
                <div data-testid={`process-step-${i}`} className="relative text-center lg:text-left">
                  <div className="mx-auto lg:mx-0 relative grid h-16 w-16 place-items-center rounded-2xl bg-white border border-[#E2E8F0] text-[#2563EB] shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                    <s.icon size={26} strokeWidth={1.8} />
                    <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-[#3B82F6] text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <span className="mt-5 block text-sm font-bold tracking-widest text-[#2563EB]">
                    {s.num}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-[#0F172A]">{s.title}</h3>
                  <p className="mt-2 text-[#475569] leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
