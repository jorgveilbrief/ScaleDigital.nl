import { motion } from "framer-motion";
import { Check, ArrowRight, KeyRound, Sparkles, ShoppingBag } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const PACKAGES = [
  {
    id: "zelf",
    icon: KeyRound,
    name: "Zelf in beheer",
    highlight: false,
    price: "€499",
    unit: "eenmalig · excl. btw",
    priceSecondary: null,
    tagline: "De complete website — in één keer afgerekend en voor altijd 100% van jou.",
    features: [
      "Professioneel maatwerk ontwerp dat past bij jouw bedrijf",
      "Moderne, snelle website met premium uitstraling",
      "Volledig responsive voor mobiel, tablet en desktop",
      "SEO-vriendelijke opbouw voor betere vindbaarheid",
      "Koppeling van jouw domeinnaam + SSL-certificaat",
      "Eén revisieronde om alles naar wens af te ronden",
      "100% jouw eigendom: website, domein én hosting op jouw naam",
      "Je host zelf bij TransIP: ± €10–€15 p/m, rechtstreeks aan TransIP",
    ],
    cta: "Plan een vrijblijvend gesprek",
    term: "Eenmalig bedrag. Hosting betaal je rechtstreeks aan TransIP.",
    foot: "Ideaal als je volledige vrijheid en eigendom wilt.",
  },
  {
    id: "beheer",
    icon: Sparkles,
    name: "Volledig uit handen",
    highlight: true,
    badge: "Meest zorgeloos",
    price: "€100",
    unit: "per maand · excl. btw",
    priceSecondary: "of €1.000 per jaar — je krijgt 2 maanden cadeau",
    tagline: "Wij regelen alles van A tot Z. Jij focust op ondernemen, wij op je website.",
    features: [
      "Jouw website volledig op maat — géén opstartkosten",
      "Hosting, domein en SSL volledig geregeld",
      "Onbeperkt aanpassingen en nieuwe content wanneer je wilt",
      "Volledig onderhoud, updates en beveiliging",
      "Dagelijkse back-ups — je raakt nooit iets kwijt",
      "24/7 bereikbaar met een vast persoonlijk aanspreekpunt",
      "Altijd een snelle, veilige en actuele website",
      "Wij lossen problemen op vóór jij er last van hebt",
    ],
    cta: "Plan een vrijblijvend gesprek",
    term: "Minimale looptijd 12 maanden, daarna maandelijks opzegbaar.",
    foot: "Ideaal als je nergens naar om wilt kijken.",
  },
  {
    id: "webshop",
    icon: ShoppingBag,
    name: "Complete webshop",
    highlight: false,
    price: "€1.500",
    unit: "eenmalig · excl. btw",
    priceSecondary: "+ €99 per maand voor hosting, onderhoud & SEO",
    tagline: "Een professionele webshop waarmee je direct online verkoopt — en zelf eenvoudig je producten beheert.",
    features: [
      "Volledige webshop op maat met premium uitstraling",
      "Gebruiksvriendelijk beheerpaneel: zelf producten, prijzen en foto's toevoegen",
      "Voorraad, categorieën en bestellingen overzichtelijk beheren",
      "Veilige online betalingen via een betrouwbare koppeling",
      "Volledig responsive — verkoopt op mobiel, tablet en desktop",
      "Doorlopende SEO-optimalisatie zodat klanten jouw producten blijven vinden",
      "Hosting, domein, SSL en dagelijkse back-ups volledig geregeld",
      "Onderhoud, updates en beveiliging volledig door ons verzorgd",
    ],
    cta: "Plan een vrijblijvend gesprek",
    term: "€1.500 eenmalig voor de bouw, daarna €99 p/m. Hosting uitsluitend bij ons.",
    foot: "Ideaal als je producten online wilt verkopen.",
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
            ? "border-2 border-[#3B82F6] bg-gradient-to-b from-[#1E293B] to-[#0F172A] glow-primary"
            : "card-surface"
        }`}
      >
        {p.badge && (
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-blue-500/30">
            {p.badge}
          </span>
        )}

        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#3B82F6]/25 to-[#2563EB]/10 text-[#60A5FA] ring-1 ring-[#3B82F6]/30">
            <Icon size={22} strokeWidth={1.8} />
          </span>
          <h3 className="text-xl font-semibold text-white">{p.name}</h3>
        </div>

        <div className="mt-6 flex items-end gap-2">
          <span className="text-4xl font-bold text-white sm:text-5xl">{p.price}</span>
          <span className="pb-1.5 text-sm text-[#CBD5E1]">{p.unit}</span>
        </div>
        {p.priceSecondary && (
          <p className="mt-2 inline-flex w-fit items-center rounded-full bg-[#3B82F6]/15 px-3 py-1 text-xs font-medium text-[#60A5FA]">
            {p.priceSecondary}
          </p>
        )}
        <p className="mt-4 text-[#CBD5E1] leading-relaxed">{p.tagline}</p>

        <ul className="mt-7 space-y-3.5">
          {p.features.map((f, i) => (
            <motion.li
              key={f}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
              className="flex items-start gap-3 text-sm text-[#CBD5E1]"
            >
              <span
                className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                  p.highlight ? "bg-[#3B82F6] text-white" : "bg-[#3B82F6]/20 text-[#60A5FA]"
                }`}
              >
                <Check size={13} strokeWidth={3} />
              </span>
              <span className="leading-snug">{f}</span>
            </motion.li>
          ))}
        </ul>

        <div className="mt-8 pt-2">
          <a
            href="#contact"
            data-testid={`package-cta-${p.id}`}
            className={`group inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 ${
              p.highlight ? "btn-primary text-white" : "btn-ghost text-white"
            }`}
          >
            {p.cta}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          <p className="mt-4 text-center text-xs text-[#CBD5E1]/60">{p.term}</p>
          <p className="mt-1 text-center text-xs font-medium text-[#CBD5E1]/80">{p.foot}</p>
        </div>
      </div>
    </Reveal>
  );
};

export const Package = () => {
  return (
    <section id="pakket" className="relative py-24 sm:py-32 bg-[#0F172A] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[700px] rounded-full bg-[#3B82F6]/12 blur-[130px]" />
      <div className="mx-auto max-w-6xl px-5 relative z-10">
        <SectionHeading
          eyebrow="Websitepakketten"
          title="Kies het pakket dat bij je past."
          subtitle="Van een eenvoudige website tot een complete webshop — altijd volledig transparant, zonder verborgen kosten."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {PACKAGES.map((p, i) => (
            <Card key={p.id} p={p} delay={i * 0.1} />
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-[#CBD5E1]">
            Twijfel je welk pakket het beste bij jouw bedrijf past? Plan een vrijblijvend gesprek —
            ik denk graag met je mee.
          </p>
        </Reveal>
      </div>
    </section>
  );
};
