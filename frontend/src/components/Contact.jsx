import { useState } from "react";
import { Mail, MapPin, ArrowRight, Sparkles, Copy, Check } from "lucide-react";
import { Reveal } from "./shared";
import { CONTACT } from "../data/content";

const MAILTO = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
  "Vrijblijvend gesprek aanvragen — Scale Digital"
)}&body=${encodeURIComponent(
  "Hallo Jorg,\n\nIk ben geïnteresseerd in een nieuwe website. Mijn bedrijf:\nWat ik zoek:\n\nGroet,"
)}`;

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-[#F8FAFC] overflow-hidden">
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-[400px] w-[700px] rounded-full bg-[#3B82F6]/15 blur-[130px]" />
      <div className="mx-auto max-w-5xl px-5 relative z-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[#334155] bg-gradient-to-br from-[#1E293B]/80 to-[#020817] p-9 sm:p-14 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#334155] bg-[#0F172A]/60 px-4 py-1.5 text-sm text-[#CBD5E1]">
              <Sparkles size={15} className="text-[#60A5FA]" />
              Laat jouw bedrijf online groeien
            </span>

            <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl leading-tight">
              Klaar om te <span className="text-gradient">groeien?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[#CBD5E1] leading-relaxed sm:text-lg">
              Vraag vrijblijvend informatie aan of plan een gesprek. Samen ontdekken we hoe een
              premium website jouw onderneming verder brengt. Ik reageer meestal binnen 24 uur.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={MAILTO}
                data-testid="contact-cta-email"
                className="btn-primary group inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white"
              >
                Plan een vrijblijvend gesprek
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Vrijblijvend informatie aanvragen")}`}
                data-testid="contact-cta-info"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#60A5FA] hover:bg-white/10"
              >
                Vraag vrijblijvend informatie aan
              </a>
            </div>

            <div className="mt-10 grid gap-4 border-t border-[#334155] pt-8 sm:grid-cols-2">
              <div
                data-testid="contact-email"
                className="flex items-center gap-3 rounded-xl border border-[#334155] bg-[#1E293B]/40 px-5 py-4 text-left"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#3B82F6]/15 text-[#60A5FA]">
                  <Mail size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs uppercase tracking-wider text-[#CBD5E1]/70">E-mail</span>
                  <a href={`mailto:${CONTACT.email}`} className="block truncate font-medium text-white hover:text-[#60A5FA] transition-colors">
                    {CONTACT.email}
                  </a>
                </span>
                <button
                  onClick={copyEmail}
                  data-testid="contact-email-copy"
                  aria-label="Kopieer e-mailadres"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#334155] text-[#CBD5E1] transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA]"
                >
                  {copied ? <Check size={16} className="text-[#60A5FA]" /> : <Copy size={16} />}
                </button>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-[#334155] bg-[#1E293B]/40 px-5 py-4 text-left">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#3B82F6]/15 text-[#60A5FA]">
                  <MapPin size={20} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-[#CBD5E1]/70">Locatie</span>
                  <span className="block font-medium text-white">{CONTACT.location}</span>
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
