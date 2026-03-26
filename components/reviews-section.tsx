'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Sandra M.',
    text: 'Herr Süveges und Frau Imhof nehmen sich wirklich Zeit und behandeln mit viel Fachwissen. Sehr zu empfehlen!',
  },
  {
    name: 'Thomas K.',
    text: 'Die Kombination aus manueller Therapie und Kraftraum-Training hat mich nach meiner Knie-OP schnell wieder fit gemacht.',
  },
  {
    name: 'Maria L.',
    text: 'Spiraldynamik hat mir bei meinen Rückenproblemen enorm geholfen. Endlich verstehe ich, wie ich mich richtig bewege.',
  },
];

export default function ReviewsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section ref={ref} className="py-20 sm:py-24 bg-slate-50">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-1.5 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-semibold text-slate-800 mb-2">
            Was Patienten sagen
          </h2>
          <p className="text-slate-500 text-sm">Bewertungen auf Google</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-5 border border-slate-100 hover:border-brand-200 transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-3">&bdquo;{review.text}&ldquo;</p>
              <p className="font-semibold text-slate-700 text-sm">{review.name}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-6"
        >
          <a
            href="https://www.google.com/maps/place/Beethovenstra%C3%9Fe+23,+68723+Oftersheim/@49.3594,8.5791,17z/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-500 hover:text-brand-600 text-sm font-medium transition-colors"
          >
            Alle Bewertungen auf Google ansehen &rarr;
          </a>
        </motion.div>
      </div>
    </section>
  );
}
