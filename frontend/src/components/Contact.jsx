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
      <div className="mx-auto max-w-5xl px-5 relative z-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3B82F6] to-[#2563EB] p-9 sm:p-14 text-center shadow-[0_40px_90px_-40px_rgba(37,99,235,0.6)]">
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-[90px]" />
            <div className="absolute -left-24 -bottom-24 h-80 w-80 rounded-full bg-[#1D4ED8]/40 blur-[90px]" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-sm text-white">
                <Sparkles size={15} />
                Laat jouw bedrijf online groeien
              </span>

              <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl leading-tight">
                Klaar om te <span className="text-[#BFDBFE]">groeien?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-blue-50 leading-relaxed sm:text-lg">
                Vraag vrijblijvend informatie aan of plan een gesprek. Samen ontdekken we hoe een
                premium website jouw onderneming verder brengt. Ik reageer meestal binnen 24 uur.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href={MAILTO}
                  data-testid="contact-cta-email"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-[#2563EB] shadow-lg shadow-blue-900/20 transition-transform hover:-translate-y-0.5"
                >
                  Plan een vrijblijvend gesprek
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Vrijblijvend informatie aanvragen")}`}
                  data-testid="contact-cta-info"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Vraag vrijblijvend informatie aan
                </a>
              </div>

              <div className="mt-10 grid gap-4 border-t border-white/20 pt-8 sm:grid-cols-2">
                <div
                  data-testid="contact-email"
                  className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-5 py-4 text-left"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/15 text-white">
                    <Mail size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs uppercase tracking-wider text-blue-100">E-mail</span>
                    <a href={`mailto:${CONTACT.email}`} className="block truncate font-medium text-white hover:text-[#BFDBFE] transition-colors">
                      {CONTACT.email}
                    </a>
                  </span>
                  <button
                    onClick={copyEmail}
                    data-testid="contact-email-copy"
                    aria-label="Kopieer e-mailadres"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/30 text-white transition-colors hover:bg-white/15"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-5 py-4 text-left">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/15 text-white">
                    <MapPin size={20} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-blue-100">Locatie</span>
                    <span className="block font-medium text-white">{CONTACT.location}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
