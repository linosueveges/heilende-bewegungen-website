'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Car, Phone, Navigation, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const GOOGLE_MAPS_PLACE_URL = 'https://www.google.com/maps/place/Beethovenstra%C3%9Fe+23,+68723+Oftersheim,+Germany';
const GOOGLE_MAPS_DIRECTIONS_URL = 'https://www.google.com/maps/dir//Beethovenstra%C3%9Fe+23,+68723+Oftersheim,+Germany';

export default function DirectionsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const [mapExpanded, setMapExpanded] = useState(false);

  return (
    <section ref={ref} className="py-20 sm:py-24 bg-white">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="text-brand-500 text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">Anfahrt</span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-semibold text-slate-800 mb-2">
            So finden Sie uns
          </h2>
          <p className="text-slate-600">Kostenlose Parkplätze direkt vor der Tür.</p>
        </motion.div>

        {/* Compact info row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
        >
          <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-4 border border-slate-100">
            <MapPin className="w-5 h-5 text-brand-500 flex-shrink-0" />
            <div>
              <p className="font-semibold text-slate-800 text-sm">Adresse</p>
              <p className="text-slate-600 text-sm">Beethovenstr. 23, 68723 Oftersheim</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-teal-50 rounded-xl p-4 border border-teal-100">
            <Car className="w-5 h-5 text-teal-500 flex-shrink-0" />
            <div>
              <p className="font-semibold text-slate-800 text-sm">Parken</p>
              <p className="text-slate-600 text-sm">Kostenlos direkt vor der Praxis</p>
            </div>
          </div>
          <a
            href="tel:0620255866"
            className="flex items-center gap-3 bg-brand-50 rounded-xl p-4 border border-brand-100 hover:bg-brand-100 transition-colors"
          >
            <Phone className="w-5 h-5 text-brand-500 flex-shrink-0" />
            <div>
              <p className="font-semibold text-slate-800 text-sm">24/7 erreichbar</p>
              <p className="text-slate-600 text-sm">06202 / 55 86 6</p>
            </div>
          </a>
        </motion.div>

        {/* Collapsible map */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <button
            onClick={() => setMapExpanded(!mapExpanded)}
            className="w-full flex items-center justify-between bg-slate-50 rounded-xl px-5 py-3 border border-slate-200 hover:bg-slate-100 transition-colors mb-2"
          >
            <span className="flex items-center gap-2 text-slate-700 font-medium text-sm">
              <Navigation className="w-4 h-4 text-brand-500" />
              Karte anzeigen
            </span>
            <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${mapExpanded ? 'rotate-180' : ''}`} />
          </button>

          <div className={`overflow-hidden transition-all duration-500 ease-in-out ${mapExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2598.5!2d8.5791!3d49.3594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBeethovenstra%C3%9Fe%2023%2C%2068723%20Oftersheim!5e0!3m2!1sde!2sde!4v1711234567890!5m2!1sde!2sde"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Standort Heilende Bewegungen Oftersheim"
                className="w-full"
              />
            </div>
          </div>

          {/* Action links */}
          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <a
              href={GOOGLE_MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-500 text-white rounded-xl hover:bg-brand-600 transition-all font-medium text-sm btn-magnetic"
            >
              <Navigation className="w-4 h-4" />
              Route planen
            </a>
            <a
              href={GOOGLE_MAPS_PLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-all font-medium text-sm"
            >
              <MapPin className="w-4 h-4" />
              In Google Maps öffnen
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
