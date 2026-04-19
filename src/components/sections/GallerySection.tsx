"use client";

import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80",
    alt: "Gel-Nägel in Rosa",
    span: "row-span-2",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80&crop=entropy&sig=1",
    alt: "Nail-Art Design",
    span: "",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400&q=80",
    alt: "Klassische Maniküre",
    span: "",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&q=80&crop=entropy&sig=4",
    alt: "French Nails",
    span: "row-span-2",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80&crop=entropy&sig=5",
    alt: "Glitter Nail-Art",
    span: "",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80&crop=entropy&sig=6",
    alt: "Pediküre",
    span: "",
  },
];

const unsplashNails = [
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80",
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&sat=-20",
  "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&q=80",
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&bri=10",
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&con=10",
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&hue=20",
];

export default function GallerySection() {
  const [selected, setSelected] = useState<number | null>(null);

  const close = () => setSelected(null);
  const prev = () => setSelected((s) => (s === null ? null : (s - 1 + images.length) % images.length));
  const next = () => setSelected((s) => (s === null ? null : (s + 1) % images.length));

  return (
    <section id="galerie" className="section-padding bg-[#F5EDE8]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#D4AF7A] text-xs tracking-[0.4em] uppercase mb-4 font-light">
            Unsere Arbeiten
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2C2420] mb-4">Galerie</h2>
          <div className="w-12 h-px bg-[#D4AF7A] mx-auto" />
        </motion.div>

        {/* Masonry Grid */}
        <LayoutGroup>
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {images.map((img, i) => (
              <motion.div
                key={img.id}
                layoutId={`gallery-${img.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelected(i)}
                className="relative overflow-hidden rounded-xl cursor-pointer break-inside-avoid"
                style={{ aspectRatio: i % 3 === 0 ? "3/4" : "4/3" }}
              >
                <Image
                  src={unsplashNails[i]}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    className="text-white text-xs tracking-widest uppercase"
                  >
                    Ansehen
                  </motion.span>
                </div>
              </motion.div>
            ))}
          </div>
        </LayoutGroup>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4"
          >
            <button
              onClick={close}
              className="absolute top-6 right-6 text-white/80 hover:text-white cursor-pointer"
              aria-label="Schließen"
            >
              <X size={32} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 text-white/80 hover:text-white cursor-pointer z-10"
              aria-label="Vorheriges Bild"
            >
              <ChevronLeft size={48} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 text-white/80 hover:text-white cursor-pointer z-10"
              aria-label="Nächstes Bild"
            >
              <ChevronRight size={48} />
            </button>

            <motion.div
              layoutId={`gallery-${images[selected].id}`}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl aspect-[4/3] rounded-xl overflow-hidden"
            >
              <Image
                src={unsplashNails[selected]}
                alt={images[selected].alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </motion.div>

            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-sm tracking-wide">
              {selected + 1} / {images.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
