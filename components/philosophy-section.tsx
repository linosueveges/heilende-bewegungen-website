'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Clock, Users, Sparkles, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

const stats = [
  { icon: Clock, value: 30, suffix: '+', label: 'Jahre Erfahrung', color: 'from-brand-400 to-brand-500' },
  { icon: Users, value: 1000, suffix: '+', label: 'Zufriedene Patienten', color: 'from-teal-400 to-teal-500' },
  { icon: Sparkles, value: 18, suffix: '+', label: 'Therapieangebote', color: 'from-brand-500 to-brand-600' },
];

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return <span>{count}{suffix}</span>;
}

export default function PhilosophySection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 sm:py-32 bg-cream-50 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-brand-500 text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">Unsere Philosophie</span>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-semibold text-slate-800 mb-6 leading-tight">
            Richtig gewählte & gut dosierte Bewegungen
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Unser Ziel ist es, Ihnen zu helfen, Ihren Körper durch gezielte Bewegungen neu zu erfahren.
            Mit Fachwissen, Geduld und Leidenschaft arbeiten wir partnerschaftlich mit Ihnen zusammen.
          </p>
        </motion.div>

        {/* Animated stat counters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group relative bg-white rounded-2xl p-8 text-center border border-slate-100 hover:border-brand-200 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 cursor-default overflow-hidden"
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.color} transform origin-left transition-transform duration-500 scale-x-0 group-hover:scale-x-100`} />
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} mx-auto mb-4 flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <p className="font-[family-name:var(--font-heading)] text-5xl font-bold text-slate-800 mb-1">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={inView} />
              </p>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Interactive quote card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="relative bg-white rounded-3xl p-10 sm:p-14 border border-slate-100 shadow-sm text-center group hover:shadow-lg transition-all duration-500"
        >
          <div className="absolute top-6 left-8 text-brand-200 font-[family-name:var(--font-heading)] text-[80px] leading-none select-none">&ldquo;</div>
          <Heart className="w-8 h-8 text-brand-400 mx-auto mb-6 group-hover:scale-110 transition-transform duration-500" />
          <blockquote className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl text-slate-700 leading-relaxed relative z-10">
            Wir vermitteln Wissen über die Funktionsweise und Entwicklung der menschlichen Bewegung.
          </blockquote>
          <p className="text-slate-500 mt-6 text-sm font-medium">— Anja Imhof & Andreas Süveges</p>
        </motion.div>
      </div>
    </section>
  );
}
