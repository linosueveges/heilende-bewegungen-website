'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Flower, Dumbbell, Target, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const courses = [
  {
    title: 'Yoga',
    schedule: 'Di, 20:00–21:30',
    icon: Flower,
    image: '/yoga-class.jpg',
    description: 'Körper und Geist in Einklang bringen.',
  },
  {
    title: 'Pilates',
    schedule: 'Mo, 17:30–18:30',
    icon: Dumbbell,
    image: '/pilates-new.jpg',
    description: 'Starke Körpermitte, bessere Haltung.',
  },
  {
    title: 'CoreStabil',
    schedule: 'Mi, 18:30–19:30',
    icon: Target,
    image: '/core-training-new.jpg',
    description: 'Funktionstraining für Rücken & Becken.',
  },
];

export default function CoursesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-slate-50">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <span className="text-brand-500 text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">Kursprogramm</span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-semibold text-slate-800 leading-tight">
              Regelmäßige Kurse
            </h2>
          </div>
          <p className="text-slate-500 text-sm max-w-xs">Jederzeit einsteigen — basierend auf 30 Jahren Erfahrung.</p>
        </motion.div>

        {/* Horizontal card row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {courses.map((course, idx) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative rounded-2xl overflow-hidden bg-white border border-slate-100 hover:border-brand-200 transition-all duration-500 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
                {/* Schedule pill */}
                <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-slate-800">
                  {course.schedule}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-1.5">
                  <course.icon className="w-4 h-4 text-brand-500" />
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-slate-800">{course.title}</h3>
                </div>
                <p className="text-slate-500 text-sm">{course.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <Link
            href="/kontakt"
            className="inline-flex items-center gap-2 text-brand-500 hover:text-brand-600 font-medium text-sm transition-colors group"
          >
            Kurs anfragen
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
