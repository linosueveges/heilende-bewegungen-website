'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';

export default function ContactContent() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...(prev ?? {}), [e?.target?.name ?? '']: e?.target?.value ?? '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res?.ok) {
        const data = await res?.json?.().catch(() => ({}));
        throw new Error(data?.error ?? 'Etwas ist schiefgelaufen.');
      }

      setStatus('success');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(err?.message ?? 'Bitte versuchen Sie es später erneut.');
      console.error('Contact form error:', err);
    }
  };

  return (
    <div className="pt-20">
      {/* Header with overlay */}
      <section className="relative py-24 sm:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/contact-bg-v5.jpg"
            alt="Kontakt aufnehmen mit der Praxis Heilende Bewegungen"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/85" />
        </div>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-brand-300 text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">Kontakt</span>
            <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl font-semibold text-white mb-6 leading-tight">
              Nehmen Sie Kontakt auf
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Wir freuen uns über Ihre Nachricht. Ob Terminanfrage, Fragen zu unseren Leistungen oder Kursen — wir sind für Sie da.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 sm:py-28 bg-cream-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-slate-800 mb-6">Kontaktdaten</h2>
              <div className="space-y-4">
                {[
                  { icon: MapPin, title: 'Adresse', content: 'Beethovenstr. 23\n68723 Oftersheim', gradient: 'from-brand-400 to-brand-500' },
                  { icon: Phone, title: 'Telefon (24/7 erreichbar)', content: '06202 / 55 86 6', href: 'tel:0620255866', gradient: 'from-teal-400 to-teal-500' },
                  { icon: Mail, title: 'E-Mail', content: 'info@heilendebewegungen.de', href: 'mailto:info@heilendebewegungen.de', gradient: 'from-brand-500 to-brand-600' },
                  { icon: Clock, title: 'Rezeptionszeiten', content: 'Di & Do: 08:00–12:30 Uhr', gradient: 'from-teal-500 to-teal-600' },
                ].map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="group flex items-start gap-4 bg-white rounded-2xl p-5 border border-slate-100 hover:border-brand-200 hover:shadow-lg transition-all duration-300"
                  >
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 text-sm mb-1">{item.title}</h3>
                      {item.href ? (
                        <a href={item.href} className="text-slate-600 text-sm hover:text-brand-500 transition-colors">
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-slate-600 text-sm whitespace-pre-line">{item.content}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.a
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                href="tel:0620255866"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-brand-500 text-white rounded-xl hover:bg-brand-600 transition-all font-medium shadow-md btn-magnetic group"
              >
                <Phone className="w-4 h-4" />
                Jetzt anrufen
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100">
                <h2 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-slate-800 mb-6">Nachricht senden</h2>

                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="font-semibold text-slate-800 text-xl mb-2">Vielen Dank!</h3>
                    <p className="text-slate-600">Ihre Nachricht wurde erfolgreich gesendet.</p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-6 px-6 py-2.5 bg-brand-500 text-white rounded-xl hover:bg-brand-600 transition-colors text-sm font-medium btn-magnetic"
                    >
                      Neue Nachricht
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={form?.name ?? ''}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          required
                          className={`w-full px-4 py-3 rounded-xl border text-slate-800 text-sm outline-none transition-all duration-300 ${
                            focusedField === 'name' ? 'border-brand-400 ring-2 ring-brand-100 bg-white shadow-sm' : 'border-slate-200 bg-slate-50/50'
                          }`}
                          placeholder="Ihr Name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">E-Mail *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={form?.email ?? ''}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          required
                          className={`w-full px-4 py-3 rounded-xl border text-slate-800 text-sm outline-none transition-all duration-300 ${
                            focusedField === 'email' ? 'border-brand-400 ring-2 ring-brand-100 bg-white shadow-sm' : 'border-slate-200 bg-slate-50/50'
                          }`}
                          placeholder="ihre@email.de"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1.5">Telefon</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={form?.phone ?? ''}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('phone')}
                          onBlur={() => setFocusedField(null)}
                          className={`w-full px-4 py-3 rounded-xl border text-slate-800 text-sm outline-none transition-all duration-300 ${
                            focusedField === 'phone' ? 'border-brand-400 ring-2 ring-brand-100 bg-white shadow-sm' : 'border-slate-200 bg-slate-50/50'
                          }`}
                          placeholder="Ihre Telefonnummer"
                        />
                      </div>
                      <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1.5">Betreff *</label>
                        <select
                          id="subject"
                          name="subject"
                          value={form?.subject ?? ''}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('subject')}
                          onBlur={() => setFocusedField(null)}
                          required
                          className={`w-full px-4 py-3 rounded-xl border text-slate-800 text-sm outline-none transition-all duration-300 ${
                            focusedField === 'subject' ? 'border-brand-400 ring-2 ring-brand-100 bg-white shadow-sm' : 'border-slate-200 bg-slate-50/50'
                          }`}
                        >
                          <option value="">Bitte wählen</option>
                          <option value="Terminanfrage">Terminanfrage</option>
                          <option value="Kursanmeldung">Kursanmeldung</option>
                          <option value="Gutschein bestellen">Gutschein bestellen</option>
                          <option value="Allgemeine Anfrage">Allgemeine Anfrage</option>
                          <option value="Sonstiges">Sonstiges</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">Nachricht *</label>
                      <textarea
                        id="message"
                        name="message"
                        value={form?.message ?? ''}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        required
                        rows={5}
                        className={`w-full px-4 py-3 rounded-xl border text-slate-800 text-sm outline-none transition-all duration-300 resize-none ${
                          focusedField === 'message' ? 'border-brand-400 ring-2 ring-brand-100 bg-white shadow-sm' : 'border-slate-200 bg-slate-50/50'
                        }`}
                        placeholder="Ihre Nachricht..."
                      />
                    </div>

                    {status === 'error' && (
                      <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-xl border border-red-100">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{errorMsg || 'Bitte versuchen Sie es später erneut.'}</span>
                      </div>
                    )}

                    <p className="text-slate-400 text-xs">Ihre Daten werden vertraulich behandelt und nicht an Dritte weitergegeben.</p>

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-500 text-white rounded-xl hover:bg-brand-600 transition-all font-medium text-sm shadow-md btn-magnetic disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? (
                        <span>Wird gesendet...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Nachricht senden
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
