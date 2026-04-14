"use client";

import AnimatedSection from "./AnimatedSection";

export default function MentionsLegales() {
  return (
    <section id="mentions-legales" className="py-24 md:py-32 bg-muted">
      <div className="mx-auto max-w-4xl px-6">
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">
            Mentions légales
          </h2>

          <div className="space-y-8 text-gray-light text-sm leading-relaxed">
            <div>
              <h3 className="text-lg font-semibold text-primary mb-3">
                Éditeur du site
              </h3>
              <p>
                District Renovation<br />
                Téléphone : 06 89 65 51 13
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-primary mb-3">
                Conception et développement
              </h3>
              <p>
                Site développé par l&apos;
                <a
                  href="https://www.district-renovation.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent-light transition-colors underline underline-offset-2"
                >
                  Agence Web DALVA
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-primary mb-3">
                Propriété intellectuelle
              </h3>
              <p>
                L&apos;ensemble du contenu de ce site (textes, images,
                photographies, logos) est protégé par le droit d&apos;auteur.
                Toute reproduction, même partielle, est interdite sans
                autorisation préalable.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-primary mb-3">
                Données personnelles
              </h3>
              <p>
                Les informations recueillies via le formulaire de contact sont
                destinées exclusivement à District Renovation pour le traitement
                de votre demande. Conformément au RGPD, vous disposez d&apos;un
                droit d&apos;accès, de rectification et de suppression de vos
                données.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
