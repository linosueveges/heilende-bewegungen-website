'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-slate-200 py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <Image src="/logo-footer.png" alt="Heilende Bewegungen – Praxis für Physiotherapie" fill className="object-contain brightness-150" />
              </div>
              <span className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white">
                Heilende Bewegungen
              </span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Praxis für Physiotherapie & aktive Rehabilitation.<br />
              Anja Imhof & Andreas Süveges.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Navigation</h4>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-slate-300 hover:text-brand-300 transition-colors text-sm">Startseite</Link>
              <Link href="/ueber-uns" className="text-slate-300 hover:text-brand-300 transition-colors text-sm">Über Uns</Link>
              <Link href="/leistungen" className="text-slate-300 hover:text-brand-300 transition-colors text-sm">Leistungen</Link>
              <Link href="/kontakt" className="text-slate-300 hover:text-brand-300 transition-colors text-sm">Kontakt</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Kontakt</h4>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-400 flex-shrink-0" />
                <span>Beethovenstr. 23, 68723 Oftersheim</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <a href="tel:0620255866" className="hover:text-brand-300 transition-colors">24/7: 06202 / 55 86 6</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <a href="mailto:info@heilendebewegungen.de" className="hover:text-brand-300 transition-colors">info@heilendebewegungen.de</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-6 text-center text-slate-400 text-xs">
          © 2026 Heilende Bewegungen. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
}
