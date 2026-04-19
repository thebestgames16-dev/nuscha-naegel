"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Anna-Lena Böhler",
    rating: 5,
    text: "Ich bin schon lange Kundin bei Nuscha und freue mich alle drei Wochen auf die Behandlung bei ihr. Sie ist ein Sonnenschein, arbeitet sehr sauber und ordentlich und das Ergebnis begeistert mich jedes Mal aufs Neue. Für mich die beste Nageldesignerin in der Umgebung.",
    service: "Stammkundin",
  },
  {
    name: "Claudia Pacia",
    rating: 5,
    text: "Jedes Mal gehe ich mit einem Wow-Effekt aus dem Nagelstudio. Sie ist sehr nett, arbeitet sehr sauber, sehr präzise und ist sehr kreativ.",
    service: "Nageldesign",
  },
  {
    name: "Ines Hammour",
    rating: 5,
    text: "Nuscha macht ihre Arbeit sehr gut! Eine liebe Frau die dir eine schöne Zeit bereitet! Ich kann sie empfehlen.",
    service: "Nagelstudio",
  },
  {
    name: "Google-Kundin",
    rating: 5,
    text: "Sehr gutes Nagelstudio, super nett und sehr saubere Arbeit — finde ich mega.",
    service: "Nagelstudio",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d * 60 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d * -60 }),
  };

  return (
    <section className="section-padding bg-[#6B2737] overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-6"
        >
          <p className="text-[#D4AF7A] text-xs tracking-[0.4em] uppercase mb-4 font-light">
            Was Kunden sagen
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-white mb-4">Bewertungen</h2>
          {/* Google Rating Badge */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="fill-[#D4AF7A] text-[#D4AF7A]" />
              ))}
            </div>
            <span className="text-white font-semibold text-lg">5,0</span>
            <span className="text-white/50 text-sm">· 30 Google-Rezensionen</span>
          </div>
          <div className="w-12 h-px bg-[#D4AF7A] mx-auto mt-6" />
        </motion.div>

        {/* Carousel */}
        <div className="relative mt-10">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="text-center px-8 md:px-16"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-[#D4AF7A] text-[#D4AF7A]" />
                ))}
              </div>

              <blockquote className="font-heading text-xl md:text-2xl text-white/95 leading-relaxed mb-8 italic">
                &ldquo;{testimonials[current].text}&rdquo;
              </blockquote>

              <div>
                <p className="text-[#D4AF7A] font-semibold text-sm tracking-wide">
                  {testimonials[current].name}
                </p>
                <p className="text-white/50 text-xs tracking-widest uppercase mt-1">
                  {testimonials[current].service}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors cursor-pointer"
            aria-label="Vorheriges Testimonial"
          >
            <ChevronLeft size={36} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors cursor-pointer"
            aria-label="Nächstes Testimonial"
          >
            <ChevronRight size={36} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                i === current ? "w-6 h-2 bg-[#D4AF7A]" : "w-2 h-2 bg-white/30 hover:bg-white/60"
              }`}
              aria-label={`Bewertung ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
