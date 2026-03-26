'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Physiotherapie',
    subtitle: '11 Behandlungen',
    description: 'Manuelle Therapie, Vojta, PNF, Massage, Lymphdrainage, Elektrotherapie und mehr.',
    image: '/physio-treatment.jpg',
    size: 'large',
  },
  {
    title: 'Alternative Therapien',
    subtitle: '8 Behandlungen',
    description: 'Spiraldynamik®, Cranio Sakrale Therapie, Reflexzonentherapie, Qi Gong.',
    image: '/alternative-therapie.jpg',
    size: 'small',
  },
  {
    title: 'Kraftraum & Training',
    subtitle: 'Individuelle Betreuung',
    description: 'Gerätegestütztes Training mit therapeutischer Anleitung.',
    image: '/kraftraum.jpg',
    size: 'small',
  },
];

export default function ServicesPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section header — left aligned, editorial */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <span className="text-brand-500 text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">Was wir bieten</span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-semibold text-slate-800 leading-tight">
              Unsere Leistungen
            </h2>
          </div>
          <Link
            href="/leistungen"
            className="group inline-flex items-center gap-2 text-brand-500 hover:text-brand-600 font-medium text-sm transition-colors"
          >
            Alle Leistungen ansehen
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {/* Large card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="row-span-2"
          >
            <Link href="/leistungen" className="group block relative h-full min-h-[400px] lg:min-h-full rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-slate-200">
                <Image
                  src={services[0].image}
                  alt={services[0].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span className="text-brand-300 text-xs font-semibold tracking-wider uppercase">{services[0].subtitle}</span>
                <h3 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-semibold text-white mt-2 mb-3">
                  {services[0].title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed max-w-md mb-4">{services[0].description}</p>
                <span className="inline-flex items-center gap-1.5 text-brand-300 text-sm font-medium group-hover:gap-2.5 transition-all">
                  Mehr erfahren <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Two stacked small cards */}
          {services.slice(1).map((s, idx) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.15 }}
            >
              <Link href="/leistungen" className="group block relative h-full min-h-[220px] rounded-3xl overflow-hidden">
                <div className="absolute inset-0 bg-slate-200">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-brand-300 text-xs font-semibold tracking-wider uppercase">{s.subtitle}</span>
                  <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-white mt-1 mb-2">
                    {s.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">{s.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
