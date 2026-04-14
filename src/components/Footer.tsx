"use client";

import Image from "next/image";

const navLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#services", label: "Services" },
  { href: "#projets", label: "Projets" },
  { href: "#a-propos", label: "À propos" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  function scrollTo(href: string) {
    const el = document.getElementById(href.slice(1));
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }

  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Image
              src="/images/logo.png"
              alt="District Renovation"
              width={160}
              height={55}
              className="h-10 w-auto brightness-0 invert mb-4"
            />
            <p className="text-white/60 text-sm leading-relaxed">
              Depuis 30 ans à l&apos;écoute et à la réalisation de vos projets
              de rénovation intérieure et extérieure.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-white/70 hover:text-white transition-colors text-sm text-left"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h3>
            <div className="flex flex-col gap-3 text-sm text-white/70">
              <a
                href="tel:0689655113"
                className="hover:text-white transition-colors"
              >
                06 89 65 51 13
              </a>
              <a
                href="mailto:contact@district-renovation.fr"
                className="hover:text-white transition-colors"
              >
                contact@district-renovation.fr
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} District Renovation. Tous droits
            réservés.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/40">
            <a
              href="/mentions-legales"
              className="hover:text-white/70 transition-colors"
            >
              Mentions légales
            </a>
            <span className="text-white/20">|</span>
            <a
              href="https://www.district-renovation.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-colors"
            >
              Site développé par l&apos;Agence Web DALVA
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
