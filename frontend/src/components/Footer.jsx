import { Linkedin, Instagram, Facebook, Mail } from "lucide-react";
import { NAV_LINKS, CONTACT } from "../data/content";

const SOCIALS = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
];

export const Footer = () => {
  return (
    <footer className="border-t border-[#334155] bg-[#020817] pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2.5 w-fit">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#2563EB] text-white font-bold text-lg">
                S
              </span>
              <span className="text-lg font-bold text-white">
                Scale <span className="text-[#60A5FA]">Digital</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-[#CBD5E1] leading-relaxed">
              Wij bouwen websites die jouw bedrijf laten groeien. Moderne, snelle en
              professionele websites voor ondernemers in Nederland en België.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  data-testid={`social-${s.label.toLowerCase()}`}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-[#334155] text-[#CBD5E1] transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA]"
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Navigatie</h4>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[#CBD5E1] transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h4>
            <ul className="mt-5 space-y-3 text-[#CBD5E1]">
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 transition-colors hover:text-white">
                  <Mail size={16} /> {CONTACT.email}
                </a>
              </li>
              <li>{CONTACT.location}</li>
              <li className="pt-2">{CONTACT.kvk}</li>
              <li>{CONTACT.btw}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#334155] pt-8 text-sm text-[#CBD5E1]/70 sm:flex-row">
          <p>© {new Date().getFullYear()} Scale Digital. Alle rechten voorbehouden.</p>
          <p>Wij bouwen websites die jouw bedrijf laten groeien.</p>
        </div>
      </div>
    </footer>
  );
};
