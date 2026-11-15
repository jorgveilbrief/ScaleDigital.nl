import { motion } from "framer-motion";
import { Check, ArrowRight, KeyRound, Server, Sparkles } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const PACKAGES = [
  {
    id: "zelf",
    icon: KeyRound,
    name: "Zelf in Beheer",
    highlight: false,
    price: "€499",
    unit: "eenmalig · excl. btw",
    priceSecondary: null,
    lead: "Jouw professionele website, volledig in eigen beheer.",
    desc: "Een moderne website op maat, zonder verplichte abonnementen. Wij regelen de volledige technische installatie en hosting voor je. Na oplevering krijg jij alle inloggegevens en heb je zelf de volledige controle.",
    features: [
      "Professioneel maatwerk ontwerp dat past bij jouw bedrijf",
      "Moderne, snelle website met premium uitstraling",
      "Volledig geschikt voor mobiel, tablet en desktop",
      "SEO-vriendelijke opbouw voor betere vindbaarheid",
      "Volledige installatie en inrichting van jouw hosting bij TransIP",
      "Koppeling van jouw domeinnaam",
      "Eén revisieronde om alles naar wens af te ronden",
      "Website volledig gebruiksklaar opgeleverd",
      "Alle inloggegevens van jouw website, domein en hosting",
      "Zelf je website offline halen, hosting wijzigen of opzeggen",
      "Persoonlijk contact via WhatsApp tijdens de ontwikkeling",
      "100% jouw eigendom",
    ],
    note: "Hosting bij TransIP: circa €10–€15 per maand, rechtstreeks aan TransIP.",
    cta: "Plan een vrijblijvend telefonisch gesprek",
    term: "Wij regelen alles voor je. Na oplevering heb jij de volledige controle, zonder verplichte maandelijkse kosten bij Scale Digital.",
    foot: "Ideaal als je volledige vrijheid en controle wilt.",
  },
  {
    id: "hosting",
    icon: Server,
    name: "Website + Hosting",
    highlight: true,
    badge: "Meest gekozen",
    price: "€499",
    unit: "eenmalig · excl. btw",
    priceSecondary: "+ €20 per maand · excl. btw",
    lead: "Jouw eigen website, wij regelen de techniek.",
    desc: "Je koopt jouw professionele website eenmalig. Wij verzorgen de hosting, het technische onderhoud en de beveiliging. Jij hoeft je nergens druk om te maken, terwijl jouw website volledig van jou blijft.",
    features: [
      "Professioneel maatwerk ontwerp dat past bij jouw bedrijf",
      "Moderne, snelle website met premium uitstraling",
      "Volledig geschikt voor mobiel, tablet en desktop",
      "SEO-vriendelijke opbouw voor betere vindbaarheid",
      "Eén revisieronde om alles naar wens af te ronden",
      "Hosting en domeinnaam inbegrepen",
      "Volledige technische installatie en inrichting",
      "Technisch onderhoud en beveiligingsupdates",
      "Persoonlijke ondersteuning via WhatsApp",
      "Website volledig gebruiksklaar opgeleverd",
    ],
    note: "Kleine tekstwijzigingen, extra pagina's en nieuwe functionaliteiten zijn mogelijk tegen meerprijs.",
    cta: "Plan een vrijblijvend telefonisch gesprek",
    term: "€499 eenmalig voor jouw website, daarna €20 per maand voor hosting en technisch onderhoud.",
    foot: "Ideaal als je eigenaar wilt blijven, maar de techniek liever uit handen geeft.",
  },
  {
    id: "uithanden",
    icon: Sparkles,
    name: "Volledig Uit Handen",
    highlight: false,
    price: "€100",
    unit: "/ maand · excl. btw",
    priceSecondary: "Of €1.000 per jaar — 2 maanden cadeau",
    lead: "Jouw complete website, zonder grote eenmalige investering.",
    desc: "Wij regelen jouw website van A tot Z. Van professioneel ontwerp tot hosting, onderhoud en kleine aanpassingen. Jij focust op ondernemen, wij zorgen dat jouw website professioneel en up-to-date blijft.",
    features: [
      "Professionele website op maat (tot 5 pagina's, extra mogelijk tegen meerprijs)",
      "Geen opstartkosten",
      "Moderne, snelle website met premium uitstraling",
      "Volledig geschikt voor mobiel, tablet en desktop",
      "SEO-vriendelijke opbouw voor betere vindbaarheid",
      "Hosting en domeinnaam inbegrepen",
      "Onderhoud, updates en beveiliging",
      "Maandelijks kleine aanpassingen aan teksten en afbeeldingen",
      "Persoonlijke WhatsApp-ondersteuning — direct contact met je vaste aanspreekpunt",
      "Minimale looptijd: 12 maanden",
    ],
    note: "Grote wijzigingen, extra pagina's en nieuwe functionaliteiten zijn mogelijk tegen meerprijs.",
    cta: "Plan een vrijblijvend telefonisch gesprek",
    term: "Geen opstartkosten. Eén vast bedrag voor jouw website, hosting en onderhoud.",
    foot: "Ideaal als je volledig ontzorgd wilt worden.",
  },
];

const Card = ({ p, delay }) => {
  const Icon = p.icon;
  return (
    <Reveal delay={delay} className="h-full">
      <div
        data-testid={`package-${p.id}`}
        className={`relative flex h-full flex-col rounded-3xl p-8 sm:p-9 ${
          p.highlight
            ? "border-2 border-[#3B82F6] bg-gradient-to-b from-white to-[#EFF6FF] glow-primary"
            : "card-surface"
        }`}
      >
        {p.badge && (
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-blue-500/30">
            {p.badge}
          </span>
        )}

        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#3B82F6]/15 to-[#2563EB]/5 text-[#2563EB] ring-1 ring-[#3B82F6]/20">
            <Icon size={22} strokeWidth={1.8} />
          </span>
          <h3 className="text-xl font-semibold text-[#0F172A]">{p.name}</h3>
        </div>

        <div className="mt-6 flex items-end gap-2">
          <span className="text-4xl font-bold text-[#0F172A] sm:text-5xl">{p.price}</span>
          <span className="pb-1.5 text-sm text-[#64748B]">{p.unit}</span>
        </div>
        {p.priceSecondary && (
          <p className="mt-2 inline-flex w-fit items-center rounded-full bg-[#DBEAFE] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
            {p.priceSecondary}
          </p>
        )}

        <p className="mt-4 font-semibold text-[#0F172A] leading-snug">{p.lead}</p>
        <p className="mt-2 text-sm text-[#475569] leading-relaxed">{p.desc}</p>

        <p className="mt-6 text-sm font-semibold text-[#0F172A]">Wat is inbegrepen?</p>
        <ul className="mt-4 space-y-3">
          {p.features.map((f, i) => (
            <motion.li
              key={f}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
              className="flex items-start gap-3 text-sm text-[#475569]"
            >
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#3B82F6]/15 text-[#2563EB]">
                <Check size={13} strokeWidth={3} />
              </span>
              <span className="leading-snug">{f}</span>
            </motion.li>
          ))}
        </ul>

        {p.note && (
          <p className="mt-5 rounded-lg bg-[#F1F5F9] px-4 py-3 text-xs italic text-[#64748B] leading-relaxed">
            {p.note}
          </p>
        )}

        <div className="mt-auto pt-7">
          <a
            href="#contact"
            data-testid={`package-cta-${p.id}`}
            className={`group inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 ${
              p.highlight ? "btn-primary text-white" : "btn-ghost"
            }`}
          >
            {p.cta}
            <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1" />
          </a>
          <p className="mt-4 text-center text-xs text-[#64748B] leading-relaxed">{p.term}</p>
          <p className="mt-2 text-center text-xs font-semibold text-[#2563EB]">{p.foot}</p>
        </div>
      </div>
    </Reveal>
  );
};

export const Package = () => {
  return (
    <section id="pakket" className="relative py-24 sm:py-32 bg-[#F8FAFC] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[700px] rounded-full bg-[#3B82F6]/8 blur-[130px]" />
      <div className="mx-auto max-w-6xl px-5 relative z-10">
        <SectionHeading
          eyebrow="Websitepakketten"
          title="Kies het pakket dat bij je past."
          subtitle="Van volledige vrijheid tot volledig ontzorgd — altijd transparant, zonder verborgen kosten."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {PACKAGES.map((p, i) => (
            <Card key={p.id} p={p} delay={i * 0.1} />
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-[#475569]">
            Twijfel je welk pakket het beste bij jouw bedrijf past? Plan een vrijblijvend gesprek —
            ik denk graag met je mee.
          </p>
        </Reveal>
      </div>
    </section>
  );
};
