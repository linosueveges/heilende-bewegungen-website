'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Startseite' },
  { href: '/ueber-uns', label: 'Über Uns' },
  { href: '/leistungen', label: 'Leistungen' },
  { href: '/kontakt', label: 'Kontakt' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isTransparent = isHome && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-100'
          : isHome
            ? 'bg-slate-900/60 backdrop-blur-lg'
            : 'bg-white/60 backdrop-blur-md'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-18 sm:h-20 py-2">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Heilende Bewegungen Logo"
                fill
                className={`object-contain ${isTransparent ? 'drop-shadow-md' : ''}`}
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className={`font-[family-name:var(--font-heading)] text-lg sm:text-xl font-semibold transition-colors leading-tight ${
                isTransparent ? 'text-white' : 'text-slate-800 group-hover:text-brand-600'
              }`}>
                Heilende Bewegungen
              </span>
              <span className={`text-[10px] tracking-widest uppercase hidden sm:block transition-colors ${
                isTransparent ? 'text-white/70' : 'text-slate-400'
              }`}>Physiotherapie & Rehabilitation</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isTransparent
                      ? isActive
                        ? 'text-white bg-white/20'
                        : 'text-white/90 hover:text-white hover:bg-white/15'
                      : isActive
                        ? 'text-brand-600 bg-brand-50'
                        : 'text-slate-600 hover:text-brand-600 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/kontakt"
              className={`ml-3 px-5 py-2.5 rounded-lg transition-all text-sm font-medium shadow-sm hover:shadow-md btn-magnetic flex items-center gap-2 ${
                isTransparent
                  ? 'bg-white/15 backdrop-blur-sm text-white hover:bg-white/25 border border-white/20'
                  : 'bg-brand-500 text-white hover:bg-brand-600'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              Termin anfragen
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2.5 rounded-lg transition-colors ${
              isTransparent ? 'text-white hover:bg-white/15' : 'text-slate-600 hover:bg-slate-50'
            }`}
            aria-label="Navigation öffnen"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/98 backdrop-blur-xl border-t border-slate-100"
          >
            <nav className="max-w-[1200px] mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      isActive ? 'text-brand-600 bg-brand-50' : 'text-slate-600 hover:text-brand-600 hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/kontakt"
                onClick={() => setIsOpen(false)}
                className="mt-2 px-5 py-3 bg-brand-500 text-white rounded-lg text-center hover:bg-brand-600 transition-colors font-medium flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Termin anfragen
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
