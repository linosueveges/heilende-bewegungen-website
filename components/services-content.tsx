'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Activity, Dumbbell, Flower, Target, Calendar, ArrowRight, Phone,
  Hand, Zap, ThermometerSun, Snowflake, CircleDot,
  RotateCcw, Footprints, Brain, Gem, PersonStanding
} from 'lucide-react';
import { useState } from 'react';

/* ──────── SERVICE CATEGORIES ──────── */

const categories = [
  { id: 'physio', label: 'Physiotherapie', icon: Activity },
  { id: 'alternative', label: 'Alternative Therapien', icon: RotateCcw },
  { id: 'kraftraum', label: 'Kraftraum', icon: Dumbbell },
  { id: 'kurse', label: 'Kursprogramm', icon: Calendar },
];

const physiotherapie = [
  {
    title: 'Physiotherapie',
    desc: 'Aktive und passive Behandlungstechniken zur Wiederherstellung und Erhaltung Ihrer körperlichen Beweglichkeit und Funktionsfähigkeit.',
    icon: Activity,
    image: '/physio-treatment.jpg',
  },
  {
    title: 'Physiotherapie nach Vojta',
    desc: 'Für Säuglinge, Kleinkinder, Kinder, Jugendliche und Erwachsene. Reflexlokomotion zur Aktivierung angeborener Bewegungsmuster.',
    icon: PersonStanding,
    image: '/vojta-therapie.jpg',
  },
  {
    title: 'Physiotherapie nach PNF',
    desc: 'Propriozeptive Neuromuskuläre Fazilitation — gezielte Stimulation von Druck- und Dehnungsrezeptoren zur Normalisierung gestörter Bewegungsabläufe.',
    icon: Zap,
    image: '/pnf-therapie.jpg',
  },
  {
    title: 'Manuelle Therapie',
    desc: 'Gezielte Handgriffe und Mobilisationstechniken zur Behandlung von Funktionsstörungen des Bewegungsapparats, Schmerzlinderung und Verbesserung der Mobilität.',
    icon: Hand,
    image: '/manuelle-therapie.jpg',
  },
  {
    title: 'Klassische Massage',
    desc: 'Mechanische Beeinflussung von Haut, Bindegewebe und Muskulatur zur Entspannung, Schmerzlinderung und Verbesserung der Durchblutung.',
    icon: Hand,
    image: '/massage-therapy.jpg',
  },
  {
    title: 'Bindegewebsmassage',
    desc: 'Spezielle Massagetechnik, die über das Bindegewebe reflektorisch auf innere Organe und den Bewegungsapparat einwirkt.',
    icon: Hand,
    image: '/bindegewebsmassage.jpg',
  },
  {
    title: 'Manuelle Lymphdrainage',
    desc: 'Sanfte, kreisförmige Streichbewegungen zur Entstauung geschwollener Körperregionen — nach Operationen, Verletzungen oder bei chronischen Ödemen.',
    icon: CircleDot,
    image: '/lymphdrainage.jpg',
  },
  {
    title: 'Elektrotherapie',
    desc: 'Therapeutische Anwendung schwacher elektrischer Ströme zur Muskelentspannung, Durchblutungsförderung und Schmerzlinderung.',
    icon: Zap,
    image: '/elektrotherapie.jpg',
  },
  {
    title: 'Heißluft',
    desc: 'Wärmeanwendung mit Infrarotstrahlung zur Tiefenerwärmung, Muskelentspannung und Durchblutungsförderung — ideal als Vorbereitung für physiotherapeutische Behandlungen.',
    icon: ThermometerSun,
    image: '/heissluft.jpg',
  },
  {
    title: 'Heiße Rolle',
    desc: 'Kombination aus feuchter Wärme und Massage — intensiv durchblutungsfördernd und muskelentspannend.',
    icon: ThermometerSun,
    image: '/heisse-rolle.jpg',
  },
  {
    title: 'Kälteanwendungen',
    desc: 'Gezielte Kältetherapie zur Entzündungshemmung, Schmerzlinderung und Schwellungsreduktion — ideal nach akuten Verletzungen.',
    icon: Snowflake,
    image: '/kaelteanwendung.jpg',
  },
];

const alternative = [
  {
    title: 'Spiraldynamik®',
    desc: 'Ein höchst effizientes Körpertraining: Erkennen und Verbessern eigener Bewegungsmuster. Für Menschen mit Problemen am Bewegungsapparat, für Sportler und alle, die gesunde Bewegung fasziniert.',
    icon: RotateCcw,
    image: '/spiraldynamik-new.jpg',
  },
  {
    title: 'Ganzheitliche Massage',
    desc: 'Die gesundheitliche Wirkung einer Massage ist unumstritten. Eine entspannende Pause für Körper und Seele als wichtiger Beitrag für Ihre Gesundheit.',
    icon: Hand,
    image: '/massage-therapy.jpg',
  },
  {
    title: 'Reflexzonentherapie am Fuß',
    desc: 'Stimulation der Reflexzonen am Fuß entsprechend der Fuß- und Organkarten, um die Lebensenergie zu harmonisieren.',
    icon: Footprints,
    image: '/fussreflexzonen.jpg',
  },
  {
    title: 'Metamorphose Arbeit am Fuß',
    desc: 'Achtsame Berührung der Wirbelsäule-Reflexpunkte an den Füßen gibt Impulse, die die Selbstheilungskraft des Körpers anregen.',
    icon: Footprints,
    image: '/fussreflexzonen.jpg',
  },
  {
    title: 'Cranio Sakrale Therapie',
    desc: 'Sanfte manuelle Berührungen am bindegewebigen System. Sinnvoll bei Kopf-, Rücken-, Gelenkschmerzen, Sehstörungen und Konzentrationsstörungen.',
    icon: Brain,
    image: '/cranio-sakral.jpg',
  },
  {
    title: 'LaStone Therapy®',
    desc: 'Die original Hot Stone Massage: Warme und kühle Steine ermöglichen tiefste Entspannung und beeinflussen verspannte Muskeln und Triggerpunkte.',
    icon: Gem,
    image: '/massage-therapy.jpg',
  },
  {
    title: 'Bothmer®-Gymnastik',
    desc: 'Eine ganzheitliche Bewegungserziehung: Der Mensch bewegt sich bewusst im Raum und verbessert seine körperliche und seelische Freiheit.',
    icon: PersonStanding,
    image: '/core-training-new.jpg',
  },
];

const courses = [
  {
    title: 'Yoga',
    schedule: 'Dienstags, 20:00 – 21:30 Uhr',
    icon: Flower,
    image: '/yoga-class.jpg',
    description: 'Körper und Geist in Einklang bringen durch achtsame, sportliche Yoga-Praxis.',
    gradient: 'from-teal-400 to-teal-500',
  },
  {
    title: 'Pilates',
    schedule: 'Montags, 17:30 – 18:30 Uhr',
    icon: Dumbbell,
    image: '/pilates-new.jpg',
    description: 'Kontrollierte Bewegungen für eine starke Körpermitte, bessere Haltung und mehr Stabilität.',
    gradient: 'from-brand-400 to-brand-500',
  },
  {
    title: 'CoreStabil – Funktionstraining',
    schedule: 'Mittwochs, 18:30 – 19:30 Uhr',
    icon: Target,
    image: '/core-training-new.jpg',
    description: 'Ganzheitliches Funktionstraining für die Tiefenmuskulatur von Rücken und Becken — für mehr Stabilität im Alltag.',
    gradient: 'from-brand-500 to-brand-600',
  },
];

/* ──────── SERVICE CARD ──────── */

function ServiceCard({ title, desc, icon: Icon, image }: { title: string; desc: string; icon: any; image: string }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-brand-200 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
      <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
        <Image src={image} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
        <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-semibold rounded-full shadow">
          {title}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <Icon className="w-5 h-5 text-brand-500 flex-shrink-0" />
          <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-slate-800 leading-tight">{title}</h3>
        </div>
        <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

/* ──────── MAIN COMPONENT ──────── */

export default function ServicesContent() {
  const [activeTab, setActiveTab] = useState('physio');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-20 sm:py-24 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-brand-500 text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">Unsere Leistungen</span>
            <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl font-semibold text-slate-800 mb-6 leading-tight">
              Therapie & Kursprogramm
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed">
              Abhängig von der Verordnung Ihres Arztes und abgestimmt auf Ihr Krankheitsbild bieten wir ein breites Spektrum an Behandlungen.
              Selbstverständlich können Sie auch privat alle Leistungen in Anspruch nehmen.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tabbed Navigation */}
      <section ref={ref} className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Tab buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-brand-500 text-white shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800'
                  }`}
                >
                  <cat.icon className="w-4 h-4" />
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'physio' && (
              <motion.div
                key="physio"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mb-6">
                  <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-semibold text-slate-800 mb-2">Physiotherapie</h2>
                  <p className="text-slate-500">Klassische Behandlungen auf ärztliche Verordnung oder privat</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {physiotherapie.map((s) => (
                    <ServiceCard key={s.title} {...s} />
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'alternative' && (
              <motion.div
                key="alternative"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mb-6">
                  <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-semibold text-slate-800 mb-2">Alternative Therapien</h2>
                  <p className="text-slate-500">Ganzheitliche Ansätze zur Ergänzung der klassischen Behandlung</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {alternative.map((s) => (
                    <ServiceCard key={s.title} {...s} />
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'kraftraum' && (
              <motion.div
                key="kraftraum"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-100 shadow-xl group">
                    <Image src="/kraftraum.jpg" alt="Kraftraum der Praxis Heilende Bewegungen" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div>
                    <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-semibold text-slate-800 mb-4">Unser Kraftraum</h2>
                    <p className="text-slate-600 text-lg leading-relaxed mb-4">
                      In unserem kleinen, aber bestens ausgestatteten Kraftraum stehen Ihnen alle wichtigen Geräte zur Verfügung — von Seilzügen und Hanteln über Stabilitätsbälle bis hin zu Widerstandsbändern.
                    </p>
                    <p className="text-slate-600 leading-relaxed mb-6">
                      Ob nach einer Operation, zur Prävention oder als Ergänzung zu Ihrer Physiotherapie: Hier trainieren Sie unter fachkundiger Anleitung gezielt an Ihrer Kraft, Stabilität und Koordination.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {['Seilzuggeräte', 'Hanteln', 'Stabilitätsbälle', 'Widerstandsbänder', 'Therapieliegen', 'Balance-Equipment'].map((item) => (
                        <span key={item} className="px-4 py-2 bg-brand-50 text-brand-700 rounded-full text-sm font-medium border border-brand-100">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'kurse' && (
              <motion.div
                key="kurse"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mb-6">
                  <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-semibold text-slate-800 mb-2">Kursprogramm</h2>
                  <p className="text-slate-500">Jederzeit einsteigen — 30 Jahre Erfahrung in der Körperarbeit</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {courses.map((course, idx) => (
                    <div
                      key={course.title}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onMouseLeave={() => setActiveIdx(null)}
                      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-brand-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 cursor-default"
                    >
                      <div className="relative aspect-video bg-slate-100 overflow-hidden">
                        <Image src={course.image} alt={course.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
                        <div className={`absolute top-4 left-4 px-3.5 py-1.5 bg-gradient-to-r ${course.gradient} text-white text-xs font-semibold rounded-full shadow-lg transition-transform duration-300 ${activeIdx === idx ? 'scale-110' : ''}`}>
                          {course.title}
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <course.icon className="w-5 h-5 text-brand-500" />
                          <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-slate-800">{course.title}</h3>
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed mb-4">{course.description}</p>
                        <div className="flex items-center gap-2 text-slate-600 text-sm bg-brand-50/70 rounded-xl px-4 py-3 border border-brand-100">
                          <Calendar className="w-4 h-4 text-brand-500 flex-shrink-0" />
                          <span className="font-medium">{course.schedule}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Private note */}
          <div className="mt-12 bg-cream-50 rounded-2xl p-6 border border-cream-200 text-center">
            <p className="text-slate-600 text-sm">
              <strong className="text-slate-800">Gut zu wissen:</strong> Selbstverständlich können Sie auch privat alle Leistungen in Anspruch nehmen — um sich etwas Gutes zu tun oder nach Beendigung eines Rezeptes weiter an Ihrem Körper zu arbeiten.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-brand-500 to-brand-600">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-semibold text-white mb-4">
            Interesse an unseren Angeboten?
          </h2>
          <p className="text-white/80 text-lg mb-8">Rufen Sie uns an — wir sind rund um die Uhr telefonisch erreichbar.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/kontakt"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-brand-700 rounded-xl hover:bg-cream-100 transition-all font-medium shadow-lg btn-magnetic"
            >
              Kontakt aufnehmen
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:0620255866"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-600 text-white rounded-xl hover:bg-brand-700 transition-all font-medium border border-brand-400"
            >
              <Phone className="w-4 h-4" /> 24/7 erreichbar: 06202 / 55 86 6
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
