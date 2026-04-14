"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

const slides = [
  {
    src: "/images/projects/project-2.jpg",
    title: "Rénovation intérieure",
    subtitle: "Grattage, enduit à la chaux et finitions haut de gamme",
  },
  {
    src: "/images/projects/project-5.jpg",
    title: "Ravalement de façade",
    subtitle: "Embellissement et protection durable de vos extérieurs",
  },
  {
    src: "/images/projects/project-3.jpg",
    title: "Maçonnerie traditionnelle",
    subtitle: "Jointoiement de pierres et création d'ouvertures",
  },
  {
    src: "/images/projects/project-10.jpg",
    title: "Aménagement sur mesure",
    subtitle: "Pose de parquet, isolation et finitions soignées",
  },
  {
    src: "/images/projects/project-6.jpg",
    title: "Réhabilitation d'espaces",
    subtitle: "Transformation complète de locaux commerciaux et résidentiels",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev <= 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  function scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }

  const imageVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 1.05,
    }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section id="accueil" className="relative min-h-screen bg-primary overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full py-32 md:py-40">
          {/* Left — Text */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-white/90 text-sm font-medium">
                30 ans d&apos;expertise
              </span>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                  {slides[current].title.split(" ").slice(0, -1).join(" ")}{" "}
                  <span className="text-accent">
                    {slides[current].title.split(" ").slice(-1)}
                  </span>
                </h1>
                <p className="mt-6 text-lg md:text-xl text-white/70 leading-relaxed max-w-xl">
                  {slides[current].subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={() => scrollTo("contact")}
                className="bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-lg font-semibold text-center transition-all duration-300 hover:shadow-lg hover:shadow-accent/25"
              >
                Demander un devis
              </button>
              <button
                onClick={() => scrollTo("a-propos")}
                className="border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-lg font-semibold text-center transition-all duration-300"
              >
                En savoir plus
              </button>
            </motion.div>

            {/* Slide indicators */}
            <div className="mt-14 flex items-center gap-3">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className="group relative h-10 flex items-center"
                  aria-label={`Slide ${i + 1}`}
                >
                  <div
                    className={`h-1 rounded-full transition-all duration-500 overflow-hidden ${
                      i === current
                        ? "w-10 bg-white/20"
                        : "w-4 bg-white/20 group-hover:bg-white/40"
                    }`}
                  >
                    {i === current && (
                      <motion.div
                        className="h-full bg-accent rounded-full"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 5, ease: "linear" }}
                        key={`progress-${current}`}
                      />
                    )}
                  </div>
                </button>
              ))}
              <span className="ml-4 text-white/40 text-sm font-mono">
                {String(current + 1).padStart(2, "0")} /{" "}
                {String(slides.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Right — Image slider */}
          <div className="relative">
            {/* Decorative frame */}
            <div className="absolute -inset-4 md:-inset-6 border border-accent/20 rounded-3xl" />
            <div className="absolute -top-2 -right-2 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-2 -left-2 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />

            <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-primary-light">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                  key={current}
                  custom={direction}
                  variants={imageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={slides[current].src}
                    alt={slides[current].title}
                    fill
                    priority={current === 0}
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Nav arrows over image */}
              <div className="absolute inset-0 flex items-center justify-between px-3 opacity-0 hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={goPrev}
                  className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                  </svg>
                </button>
                <button
                  onClick={goNext}
                  className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
              </div>

              {/* Category badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-accent/90 backdrop-blur-sm text-white text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full">
                  Dernier projet
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-accent/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-primary to-transparent pointer-events-none" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
