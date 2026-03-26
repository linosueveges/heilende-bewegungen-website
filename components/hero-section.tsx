'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { useRef } from 'react';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.4], [0, -60]);

  return (
    <section ref={sectionRef} className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
      {/* Background */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <Image
          src="/hero-bg-v5.jpg"
          alt="Physiotherapie-Praxis Heilende Bewegungen"
          fill
          className="object-cover scale-110"
          priority
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-slate-900/20" />

      {/* Content — bottom-aligned, editorial */}
      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="relative w-full max-w-[1200px] mx-auto px-4 sm:px-6 pb-16 sm:pb-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          {/* Left: Main headline */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-brand-300 text-sm font-semibold tracking-[0.25em] uppercase mb-4"
            >
              Seit 1995 in Oftersheim
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-[family-name:var(--font-heading)] text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-semibold text-white leading-[0.95] mb-6"
            >
              Heilung<br />
              durch{' '}
              <span className="text-brand-300">Bewegung</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-white/60 text-lg max-w-md leading-relaxed"
            >
              Physiotherapie, alternative Therapien & funktionelles Training.
              Kompetent, individuell, ganzheitlich.
            </motion.p>
          </div>

          {/* Right: CTAs + phone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-3"
          >
            <Link
              href="/kontakt"
              className="group flex items-center justify-between px-7 py-5 bg-brand-500 text-white rounded-2xl hover:bg-brand-600 transition-all font-medium btn-magnetic"
            >
              <span className="text-base">Termin anfragen</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:0620255866"
              className="group flex items-center gap-4 px-7 py-5 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/15 transition-all border border-white/10"
            >
              <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-white font-medium text-sm">06202 / 55 86 6</p>
                <p className="text-white/50 text-xs">24/7 erreichbar — es geht immer jemand ran</p>
              </div>
            </a>
          </motion.div>
        </div>

        {/* Trust strip — bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-12 pt-8 border-t border-white/10 grid grid-cols-3 gap-4 sm:gap-8"
        >
          {[
            { value: '30+', label: 'Jahre Erfahrung' },
            { value: '18+', label: 'Therapieangebote' },
            { value: '3', label: 'Kursangebote' },
          ].map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-white/40 text-xs sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
