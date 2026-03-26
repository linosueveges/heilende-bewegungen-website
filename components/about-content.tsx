'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Award, Users, Zap, UserPlus, Phone } from 'lucide-react';
import { useState } from 'react';

const values = [
  { icon: Heart, title: 'Leidenschaft', text: 'Wir arbeiten mit Herz und Hingabe für Ihre Gesundheit.', gradient: 'from-brand-400 to-brand-500' },
  { icon: Award, title: 'Expertise', text: 'Über 30 Jahre Erfahrung in der Physiotherapie.', gradient: 'from-teal-400 to-teal-500' },
  { icon: Users, title: 'Partnerschaft', text: 'Wir arbeiten partnerschaftlich an Ihren Zielen.', gradient: 'from-brand-500 to-brand-600' },
  { icon: Zap, title: 'Funktionalität', text: 'Gezielte Bewegung statt pauschaler Rezepte.', gradient: 'from-teal-500 to-teal-600' },
];

export default function AboutContent() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: ref3, inView: inView3 } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 sm:py-28 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-brand-500 text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">Über Uns</span>
            <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl font-semibold text-slate-800 mb-6 leading-tight">
              Lernen Sie uns kennen
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed">
              Seit 1995 sind wir Ihre Anlaufstelle für Physiotherapie und aktive Rehabilitation in Oftersheim.
            </p>
          </motion.div>

          {/* Compact team section */}
          <div ref={ref} className="flex flex-col gap-4 items-center justify-center max-w-3xl mx-auto">
            {/* Therapeuten */}
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              {[
                { name: 'Andreas Süveges', role: 'Praxisinhaber & Physiotherapeut', img: '/portrait-andreas.jpg' },
                { name: 'Anja Imhof', role: 'Praxisinhaberin & Physiotherapeutin', img: '/portrait-anja.jpg' },
              ].map((person, idx) => (
                <motion.div
                  key={person.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  className="group flex items-center gap-4 bg-white rounded-2xl p-4 pr-6 border border-slate-100 hover:border-brand-200 hover:shadow-lg transition-all duration-500 w-full sm:w-auto"
                >
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 border-brand-100 group-hover:border-brand-300 transition-colors">
                    <Image
                      src={person.img}
                      alt={`${person.name} – Heilende Bewegungen`}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-slate-800 leading-tight">{person.name}</h3>
                    <p className="text-slate-500 text-xs mt-0.5">{person.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Rezeptionistin */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-4 bg-white rounded-2xl p-4 pr-6 border border-slate-100 hover:border-teal-200 hover:shadow-lg transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-teal-400 to-teal-500 flex items-center justify-center flex-shrink-0">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-slate-800 leading-tight">Monica Zieger</h3>
                <p className="text-slate-500 text-xs mt-0.5">Rezeption & Praxisorganisation</p>
              </div>
            </motion.div>

            {/* Subtle recruiting hint */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-4"
            >
              <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-100 text-teal-700 rounded-full px-5 py-2.5 text-sm">
                <UserPlus className="w-4 h-4" />
                <span>Und bald vielleicht <strong>du</strong>!</span>
                <a href="mailto:info@heilendebewegungen.de" className="text-teal-600 hover:text-teal-800 font-semibold underline underline-offset-2 transition-colors">Bewirb dich</a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story section */}
      <section className="py-20 sm:py-28 bg-cream-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-semibold text-slate-800 mb-6 leading-tight">
                Unsere Geschichte
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Unsere Praxis wurde 1995 gegründet und hat sich seitdem zu einer festen Institution für
                Physiotherapie und aktive Rehabilitation in Oftersheim entwickelt. Wir verbinden klassische
                Behandlungsmethoden mit funktionellen Trainingsansätzen und alternativen Therapien.
              </p>
              <p className="text-slate-600 leading-relaxed mb-4">
                Unser Ziel ist es, Ihnen zu helfen, Ihren Körper durch richtig gewählte und gut
                dosierte Bewegungen neu zu erfahren. Wir vermitteln Wissen über die Funktionsweise
                und Entwicklung der menschlichen Bewegung.
              </p>
              <div className="bg-brand-50 rounded-xl p-5 border border-brand-100 mt-6">
                <p className="text-slate-700 text-sm">
                  <span className="text-brand-600 font-semibold">Rezeptionszeiten:</span><br />
                  Dienstags und Donnerstags 08:00–12:30 Uhr
                </p>
                <p className="text-slate-700 text-sm mt-2">
                  <span className="text-brand-600 font-semibold">📞 Telefonisch immer erreichbar:</span><br />
                  Unser Telefonservice ist rund um die Uhr für Sie da — 06202 / 55 86 6
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-100 shadow-xl"
            >
              <Image
                src="/praxis-story.jpg"
                alt="Die Praxis Heilende Bewegungen in Oftersheim"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values with hover interaction */}
      <section ref={ref3} className="py-20 sm:py-28 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView3 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-semibold text-slate-800 text-center mb-14"
          >
            Unsere Werte
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, idx) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView3 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onMouseEnter={() => setHoveredValue(idx)}
                onMouseLeave={() => setHoveredValue(null)}
                className="group bg-white rounded-2xl p-6 text-center border border-slate-100 hover:border-brand-200 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 cursor-default relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${v.gradient} transform origin-left transition-transform duration-500 scale-x-0 group-hover:scale-x-100`} />
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${v.gradient} mx-auto mb-4 flex items-center justify-center shadow-md transition-all duration-500 ${hoveredValue === idx ? 'scale-110 rotate-3' : ''}`}>
                  <v.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
