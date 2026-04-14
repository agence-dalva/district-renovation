"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const categories = [
  "Tous",
  "Second-oeuvre",
  "Maçonnerie",
  "Ravalement",
  "Aménagement",
];

const projects = [
  { src: "/images/projects/project-1.jpg", category: "Second-oeuvre", title: "Grattage et enduit à la chaux" },
  { src: "/images/projects/project-2.jpg", category: "Second-oeuvre", title: "Finition murale intérieure" },
  { src: "/images/projects/project-3.jpg", category: "Maçonnerie", title: "Jointoiement de pierres" },
  { src: "/images/projects/project-4.jpg", category: "Maçonnerie", title: "Création d'ouverture" },
  { src: "/images/projects/project-5.jpg", category: "Ravalement", title: "Ravalement de façade" },
  { src: "/images/projects/project-6.jpg", category: "Aménagement", title: "Isolation de combles" },
  { src: "/images/projects/project-7.jpg", category: "Aménagement", title: "Réhabilitation commerce" },
  { src: "/images/projects/project-8.jpg", category: "Second-oeuvre", title: "Décoration intérieure" },
  { src: "/images/projects/project-9.jpg", category: "Maçonnerie", title: "Maçonnerie extérieure" },
  { src: "/images/projects/project-10.jpg", category: "Aménagement", title: "Pose de parquet" },
  { src: "/images/projects/project-11.jpg", category: "Ravalement", title: "Enduit extérieur" },
  { src: "/images/projects/project-12.jpg", category: "Second-oeuvre", title: "Plafonds et finitions" },
];

export default function Projects() {
  const [active, setActive] = useState("Tous");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [lightboxDir, setLightboxDir] = useState(0);

  const filtered =
    active === "Tous"
      ? projects
      : projects.filter((p) => p.category === active);

  const goPrev = useCallback(() => {
    if (lightbox === null) return;
    setLightboxDir(-1);
    setLightbox(lightbox <= 0 ? filtered.length - 1 : lightbox - 1);
  }, [lightbox, filtered.length]);

  const goNext = useCallback(() => {
    if (lightbox === null) return;
    setLightboxDir(1);
    setLightbox(lightbox >= filtered.length - 1 ? 0 : lightbox + 1);
  }, [lightbox, filtered.length]);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    if (lightbox === null) return;

    function handleKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "Escape") closeLightbox();
    }
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, goPrev, goNext, closeLightbox]);

  function openLightbox(index: number) {
    setLightboxDir(0);
    setLightbox(index);
  }

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir >= 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) => ({
      x: dir >= 0 ? -300 : 300,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section id="projets" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
            Portfolio
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Nos projets
          </h2>
          <p className="mt-4 text-gray-light max-w-2xl mx-auto text-lg">
            Découvrez en photos nos différents projets réalisés au cours des
            dernières années.
          </p>
        </AnimatedSection>

        {/* Filters */}
        <AnimatedSection delay={0.2} className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActive(cat); setLightbox(null); }}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? "bg-accent text-white shadow-lg shadow-accent/25"
                  : "bg-muted text-gray-light hover:bg-muted-dark"
              }`}
            >
              {cat}
            </button>
          ))}
        </AnimatedSection>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer"
                onClick={() => openLightbox(i)}
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
                  <Image
                    src={project.src}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-accent text-xs font-semibold uppercase tracking-wider">
                      {project.category}
                    </span>
                    <h3 className="text-white font-semibold mt-1">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox with navigation */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Previous button */}
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 md:left-8 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>

            {/* Next button */}
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 md:right-8 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </button>

            {/* Image container */}
            <div
              className="relative w-full max-w-6xl mx-16 md:mx-24 aspect-[4/3]"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence initial={false} custom={lightboxDir} mode="popLayout">
                <motion.div
                  key={lightbox}
                  custom={lightboxDir}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={filtered[lightbox].src}
                    alt={filtered[lightbox].title}
                    fill
                    className="object-contain rounded-lg"
                    sizes="90vw"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom info bar */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-black/60 to-transparent">
              <div className="max-w-6xl mx-auto flex items-end justify-between">
                <div>
                  <span className="text-accent text-xs font-semibold uppercase tracking-wider">
                    {filtered[lightbox].category}
                  </span>
                  <h3 className="text-white font-semibold text-lg mt-1">
                    {filtered[lightbox].title}
                  </h3>
                </div>
                <span className="text-white/50 text-sm font-mono">
                  {String(lightbox + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
