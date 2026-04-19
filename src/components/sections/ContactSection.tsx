"use client";

import { motion } from "motion/react";
import { MapPin, Clock, Phone, Mail, Globe } from "lucide-react";
import InstagramIcon from "@/components/icons/InstagramIcon";

const hours = [
  { day: "Montag", time: "Geschlossen" },
  { day: "Dienstag", time: "09:00 — 18:00 Uhr" },
  { day: "Mittwoch", time: "09:00 — 18:00 Uhr" },
  { day: "Donnerstag", time: "09:00 — 18:00 Uhr" },
  { day: "Freitag", time: "09:00 — 18:00 Uhr" },
  { day: "Samstag", time: "09:00 — 18:00 Uhr" },
  { day: "Sonntag", time: "Geschlossen" },
];

export default function ContactSection() {
  return (
    <section id="kontakt" className="section-padding bg-[#FAF7F5]">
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
            Komm vorbei
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2C2420] mb-4">
            Kontakt & Öffnungszeiten
          </h2>
          <div className="w-12 h-px bg-[#D4AF7A] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            {/* Contact Details */}
            <div>
              <h3 className="font-heading text-xl text-[#2C2420] mb-5">Kontakt</h3>
              <ul className="space-y-3">
                {[
                  { icon: MapPin, label: "Bahnhofstraße 2, 72764 Reutlingen" },
                  { icon: Phone, label: "0179 4765945", href: "tel:+491794765945" },
                  { icon: Globe, label: "ighla.com", href: "https://ighla.com" },
                ].map(({ icon: Icon, label, href }) => (
                  <li key={label} className="flex items-center gap-3 text-[#7A5C54] text-sm">
                    <div className="w-9 h-9 rounded-full bg-[#F8E1E7] flex items-center justify-center flex-shrink-0">
                      <Icon size={15} className="text-[#6B2737]" />
                    </div>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-[#6B2737] transition-colors">
                        {label}
                      </a>
                    ) : (
                      <span>{label}</span>
                    )}
                  </li>
                ))}
                <li className="flex items-center gap-3 text-[#7A5C54] text-sm">
                  <div className="w-9 h-9 rounded-full bg-[#F8E1E7] flex items-center justify-center flex-shrink-0">
                    <InstagramIcon size={15} className="text-[#6B2737]" />
                  </div>
                  <a
                    href="https://instagram.com/nuscha.naegel"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#6B2737] transition-colors"
                  >
                    @nuscha.naegel
                  </a>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h3 className="font-heading text-xl text-[#2C2420] mb-5">
                <Clock size={16} className="inline mr-2 text-[#D4AF7A]" />
                Öffnungszeiten
              </h3>
              <ul className="space-y-2">
                {hours.map(({ day, time }) => (
                  <li
                    key={day}
                    className="flex justify-between items-center py-1.5 border-b border-[#E8D5CC] last:border-0"
                  >
                    <span className="text-sm text-[#7A5C54]">{day}</span>
                    <span
                      className={`text-sm font-medium ${
                        time === "Geschlossen" ? "text-[#6B2737]/70 italic" : "text-[#2C2420]"
                      }`}
                    >
                      {time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <motion.a
              href="tel:+491794765945"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#6B2737] text-[#FAF7F5] text-sm tracking-[0.3em] uppercase rounded-full hover:bg-[#5a1f2e] transition-colors duration-300 cursor-pointer"
            >
              <Phone size={16} />
              Jetzt anrufen
            </motion.a>
          </motion.div>

          {/* Right: Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl overflow-hidden border border-[#E8D5CC] shadow-sm min-h-[400px]"
          >
            <iframe
              title="Nuscha Nägel — Bahnhofstraße 2, Reutlingen"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2643.0!2d9.2119!3d48.4922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4799fc5e3a9e0001%3A0x0!2sBahnhofstra%C3%9Fe+2%2C+72764+Reutlingen!5e0!3m2!1sde!2sde!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
