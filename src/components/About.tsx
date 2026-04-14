"use client";

import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

const stats = [
  { value: "30+", label: "Années d'expérience" },
  { value: "500+", label: "Projets réalisés" },
  { value: "100%", label: "Clients satisfaits" },
];

const values = [
  {
    title: "Savoir-faire",
    description:
      "Un savoir-faire artisanal transmis et perfectionné depuis plus de 30 ans pour des résultats d'exception.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z" />
      </svg>
    ),
  },
  {
    title: "Qualité",
    description:
      "Des matériaux éprouvés et des techniques de qualité pour des rénovations durables et esthétiques.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
      </svg>
    ),
  },
  {
    title: "Accompagnement",
    description:
      "Un suivi personnalisé de A à Z, de la conception à la réalisation, pour concrétiser votre vision.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
      </svg>
    ),
  },
];

export default function About() {
  return (
    <section id="a-propos">
      {/* Stats */}
      <div className="py-20 bg-primary">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection className="text-center mb-14">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
              À propos
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Une expertise de 30 ans
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-accent">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-white/60 font-medium">
                    {stat.label}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <div className="relative">
                <div className="relative aspect-4/5 rounded-2xl overflow-hidden">
                  <Image
                    src="/images/projects/project-5.jpg"
                    alt="Notre savoir-faire"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-2xl overflow-hidden border-4 border-white shadow-xl hidden md:block">
                  <Image
                    src="/images/projects/project-7.jpg"
                    alt="Détail de rénovation"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-4">
                Notre histoire
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                L&apos;excellence au service de la rénovation
              </h2>
              <div className="space-y-4 text-gray-light leading-relaxed">
                <p>
                  Depuis 30 ans, District Renovation accompagne particuliers et
                  professionnels dans leurs projets de rénovation et de
                  réhabilitation d&apos;espaces intérieurs et extérieurs.
                </p>
                <p>
                  Notre équipe met en oeuvre des techniques et matériaux éprouvés
                  pour garantir des résultats à la hauteur de vos attentes.
                  Second-oeuvre, maçonnerie et ravalement sont nos domaines
                  d&apos;expertise.
                </p>
                <p>
                  Chaque projet est unique et mérite une attention particulière.
                  C&apos;est pourquoi nous prenons le temps d&apos;écouter vos besoins
                  et de vous proposer des solutions adaptées, dans le respect de
                  votre budget et de vos délais.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="py-24 md:py-32 bg-muted">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
              Nos engagements
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Nos valeurs
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.15}>
                <div className="bg-white rounded-2xl p-8 h-full shadow-sm hover:shadow-xl transition-all duration-500">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-light leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
