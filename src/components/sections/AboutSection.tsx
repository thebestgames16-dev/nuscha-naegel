"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Award, Clock, Heart } from "lucide-react";

const highlights = [
  { icon: Award, label: "10+ Jahre Erfahrung" },
  { icon: Clock, label: "Flexible Termine" },
  { icon: Heart, label: "500+ zufriedene Kunden" },
];

export default function AboutSection() {
  return (
    <section id="ueber-mich" className="section-padding bg-[#FAF7F5]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=700&q=80"
                alt="Nuscha — Nageldesignerin"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Decorative gold border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#D4AF7A] rounded-2xl -z-10" />
            {/* Rose badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -top-6 -left-6 bg-[#6B2737] text-[#FAF7F5] rounded-full w-24 h-24 flex flex-col items-center justify-center shadow-xl"
            >
              <span className="font-heading text-2xl leading-none">10+</span>
              <span className="text-[9px] tracking-widest uppercase text-white/80 mt-1">Jahre</span>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-[#D4AF7A] text-xs tracking-[0.4em] uppercase mb-4 font-light">
              Über mich
            </p>
            <h2 className="font-heading text-4xl md:text-5xl text-[#2C2420] mb-6">
              Hallo, ich bin Nuscha
            </h2>
            <div className="w-12 h-px bg-[#D4AF7A] mb-8" />

            <div className="space-y-4 text-[#7A5C54] leading-relaxed text-[15px]">
              <p>
                Mit über zehn Jahren Leidenschaft für Nageldesign habe ich mein Hobby zum Beruf
                gemacht. Jedes Nail-Art-Design ist für mich ein kleines Kunstwerk — entstanden aus
                dem Wunsch, deinen persönlichen Stil zum Ausdruck zu bringen.
              </p>
              <p>
                Mein Studio ist ein Ort der Ruhe, in dem du dich fallen lassen kannst. Ich arbeite
                ausschließlich mit hochwertigen, hautfreundlichen Produkten und lege großen Wert auf
                Hygiene und Sorgfalt.
              </p>
              <p>
                Von klassisch-elegant bis kreativ-verspielt — ich freue mich darauf, deine
                Vorstellungen in die Realität umzusetzen.
              </p>
            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-4 mt-10">
              {highlights.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-[#2C2420]">
                  <div className="w-9 h-9 rounded-full bg-[#F8E1E7] flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-[#6B2737]" />
                  </div>
                  <span className="text-sm font-light">{label}</span>
                </div>
              ))}
            </div>

            <motion.a
              href="#kontakt"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block mt-10 px-8 py-4 border-2 border-[#6B2737] text-[#6B2737] text-sm tracking-[0.3em] uppercase rounded-full hover:bg-[#6B2737] hover:text-[#FAF7F5] transition-colors duration-300 cursor-pointer"
            >
              Termin vereinbaren
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
