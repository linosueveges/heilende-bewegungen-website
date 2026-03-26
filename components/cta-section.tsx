'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Phone, ArrowRight, MapPin, Car, Navigation, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const GOOGLE_MAPS_PLACE_URL = 'https://www.google.com/maps/place/Beethovenstra%C3%9Fe+23,+68723+Oftersheim,+Germany';
const GOOGLE_MAPS_DIRECTIONS_URL = 'https://www.google.com/maps/dir//Beethovenstra%C3%9Fe+23,+68723+Oftersheim,+Germany';

export default function CTASection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const [mapOpen, setMapOpen] = useState(false);

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left — CTA */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-semibold text-white leading-tight mb-6">
              Bereit für den<br />
              <span className="text-brand-400">ersten Schritt?</span>
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-8 max-w-md">
              Kontaktieren Sie uns für einen Termin oder kommen Sie einfach vorbei.
              Wir freuen uns auf Sie!
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/kontakt"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-brand-500 text-white rounded-xl hover:bg-brand-600 transition-all font-medium btn-magnetic"
              >
                Kontakt aufnehmen
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="tel:0620255866"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/10 text-white rounded-xl hover:bg-white/15 transition-all font-medium border border-white/10"
              >
                <Phone className="w-4 h-4" />
                24/7: 06202 / 55 86 6
              </a>
            </div>
          </motion.div>

          {/* Right — Location */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-4"
          >
            {/* Info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <MapPin className="w-5 h-5 text-brand-400 mb-2" />
                <p className="text-white font-medium text-sm">Adresse</p>
                <p className="text-slate-400 text-sm">Beethovenstr. 23<br />68723 Oftersheim</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <Car className="w-5 h-5 text-teal-400 mb-2" />
                <p className="text-white font-medium text-sm">Parken</p>
                <p className="text-slate-400 text-sm">Kostenlos direkt<br />vor der Praxis</p>
              </div>
            </div>

            {/* Collapsible map */}
            <button
              onClick={() => setMapOpen(!mapOpen)}
              className="w-full flex items-center justify-between bg-white/5 rounded-xl px-4 py-3 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <span className="flex items-center gap-2 text-white font-medium text-sm">
                <Navigation className="w-4 h-4 text-brand-400" />
                Karte anzeigen
              </span>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${mapOpen ? 'rotate-180' : ''}`} />
            </button>

            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${mapOpen ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="rounded-xl overflow-hidden border border-white/10">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2598.5!2d8.5791!3d49.3594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBeethovenstra%C3%9Fe%2023%2C%2068723%20Oftersheim!5e0!3m2!1sde!2sde!4v1711234567890!5m2!1sde!2sde"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Standort Heilende Bewegungen"
                  className="w-full"
                />
              </div>
            </div>

            {/* Google Maps links */}
            <div className="flex gap-3">
              <a
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-brand-500 text-white rounded-xl hover:bg-brand-600 transition-all text-sm font-medium btn-magnetic"
              >
                <Navigation className="w-4 h-4" />
                Route planen
              </a>
              <a
                href={GOOGLE_MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-white/10 text-white rounded-xl hover:bg-white/15 transition-all text-sm font-medium border border-white/10"
              >
                <MapPin className="w-4 h-4" />
                Maps öffnen
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
