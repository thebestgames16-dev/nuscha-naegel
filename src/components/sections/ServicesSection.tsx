"use client";

import { motion } from "motion/react";
import { Sparkles, Gem, Palette, Heart } from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Klassische Maniküre",
    description:
      "Professionelle Handpflege mit Nagelformung, Nagelhautpflege und hochwertigem Lack für gepflegte, elegante Hände.",
    price: "ab 35 €",
    duration: "45 Min.",
    highlight: false,
  },
  {
    icon: Gem,
    title: "Gel-Nägel",
    description:
      "Langanhaltende Gel-Modellage oder -Verstärkung für dauerhaft schöne Nägel — natürlich, French oder in Wunschfarbe.",
    price: "ab 55 €",
    duration: "90 Min.",
    highlight: true,
  },
  {
    icon: Palette,
    title: "Nail-Art",
    description:
      "Kreative Nagelkunst nach deinen Wünschen — von zarten Linien und Blüten bis hin zu aufwendigen Designs mit Glitter & Steinen.",
    price: "ab 25 €",
    duration: "30 Min.",
    highlight: false,
  },
  {
    icon: Heart,
    title: "Pediküre",
    description:
      "Verwöhnende Fußpflege mit Peeling, Hornhautentfernung und Nagelpflege — für schöne Füße das ganze Jahr.",
    price: "ab 45 €",
    duration: "60 Min.",
    highlight: false,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-[#FAF7F5]">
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
            Was wir anbieten
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2C2420] mb-4">Unsere Services</h2>
          <div className="w-12 h-px bg-[#D4AF7A] mx-auto" />
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className={`group relative rounded-2xl p-7 cursor-pointer transition-shadow duration-300 hover:shadow-xl ${
                  service.highlight
                    ? "bg-[#6B2737] text-[#FAF7F5]"
                    : "bg-white border border-[#E8D5CC] text-[#2C2420]"
                }`}
              >
                {service.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-[#D4AF7A] text-[#2C2420] text-[10px] tracking-widest uppercase px-4 py-1 rounded-full font-semibold">
                      Beliebt
                    </span>
                  </div>
                )}

                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-5 ${
                    service.highlight ? "bg-white/15" : "bg-[#F8E1E7]"
                  }`}
                >
                  <Icon
                    size={22}
                    className={service.highlight ? "text-[#D4AF7A]" : "text-[#6B2737]"}
                  />
                </div>

                <h3 className="font-heading text-xl mb-3">{service.title}</h3>
                <p
                  className={`text-sm leading-relaxed mb-6 ${
                    service.highlight ? "text-white/80" : "text-[#7A5C54]"
                  }`}
                >
                  {service.description}
                </p>

                <div
                  className={`flex justify-between items-center pt-4 border-t ${
                    service.highlight ? "border-white/20" : "border-[#E8D5CC]"
                  }`}
                >
                  <span
                    className={`text-lg font-semibold ${
                      service.highlight ? "text-[#D4AF7A]" : "text-[#6B2737]"
                    }`}
                  >
                    {service.price}
                  </span>
                  <span
                    className={`text-xs tracking-wide ${
                      service.highlight ? "text-white/60" : "text-[#7A5C54]"
                    }`}
                  >
                    {service.duration}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-14"
        >
          <motion.a
            href="#kontakt"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-10 py-4 bg-[#6B2737] text-[#FAF7F5] text-sm tracking-[0.3em] uppercase rounded-full hover:bg-[#5a1f2e] transition-colors duration-300 cursor-pointer"
          >
            Jetzt buchen
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
