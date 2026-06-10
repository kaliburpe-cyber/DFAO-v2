/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Instagram, Youtube, Linkedin, Send, Sparkles } from 'lucide-react';
import { Locale } from '../types';
import { TRANSLATIONS } from '../data';

interface FooterProps {
  locale: Locale;
  setActiveTab: (t: string) => void;
}

export default function Footer({ locale, setActiveTab }: FooterProps) {
  const [email, setEmail] = useState('');
  const [newsStatus, setNewsStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const t = TRANSLATIONS[locale];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setNewsStatus('submitting');
    setTimeout(() => {
      setNewsStatus('success');
      setEmail('');
    }, 1200);
  };

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer role="contentinfo" className="bg-deep-navy dark:bg-ngo-dark-bg text-white border-t border-ngo-dark-border/60 dark:border-ngo-dark-border pt-16 pb-8 text-left font-sans">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        
        {/* Editorial Foot Grid block */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-ngo-dark-border/40">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <button
              onClick={() => handleTabClick('home')}
              className="flex items-center gap-3 p-1 rounded-none focus:outline-none focus:ring-1 focus:ring-sky-blue text-left"
            >
              <div className="w-10 h-10 bg-sky-blue flex items-center justify-center font-bold text-deep-navy font-serif">
                DF
              </div>
              <span className="font-bold text-xl font-serif tracking-tight text-white hover:text-sky-blue transition-colors">
                DFAO Nepal
              </span>
            </button>
            <p className="text-xs text-text-light-muted max-w-xs leading-relaxed">
              {t.footer.brand_sub}
            </p>

            {/* Social linkages (Flat border squares, very editorial) */}
            <div className="flex items-center gap-2 pt-2">
              {[
                { icon: <Facebook className="w-4 h-4" />, label: 'Facebook', url: 'https://facebook.com' },
                { icon: <Twitter className="w-4 h-4" />, label: 'Twitter', url: 'https://twitter.com' },
                { icon: <Instagram className="w-4 h-4" />, label: 'Instagram', url: 'https://instagram.com' },
                { icon: <Youtube className="w-4 h-4" />, label: 'YouTube', url: 'https://youtube.com' }
              ].map((soc, i) => (
                <a
                  key={i}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 border border-ngo-dark-border hover:bg-white hover:text-deep-navy text-text-light-muted flex items-center justify-center transition-colors focus:outline-none focus:ring-1 focus:ring-sky-blue"
                  aria-label={soc.label}
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-[10px] font-mono font-bold tracking-widest text-sky-blue uppercase">
              {t.footer.quick_links}
            </h2>
            <ul className="space-y-1.5 text-xs text-text-light-muted font-semibold uppercase">
              {[
                { id: 'home', text: t.nav.home },
                { id: 'about', text: locale === 'en' ? 'About Us' : 'हाम्रो बारेमा र सम्पर्क' },
                { id: 'programs', text: t.nav.programs },
                { id: 'projects', text: t.nav.projects },
                { id: 'stories', text: t.nav.stories },
                { id: 'gallery', text: t.nav.gallery },
                { id: 'blog', text: t.nav.blog }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleTabClick(link.id)}
                    className="hover:text-white transition-colors py-1 block text-left"
                  >
                    • {link.text}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Active streams */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-[10px] font-mono font-bold tracking-widest text-sky-blue uppercase">
              {t.footer.programs}
            </h2>
            <ul className="space-y-2 text-xs text-text-light-muted">
              <li>
                <button
                  onClick={() => handleTabClick('programs')}
                  className="hover:text-white transition-colors text-left font-medium block"
                >
                  • {locale === 'en' ? 'Inclusive Primary School stream' : 'समावेशी प्राथमिक विद्यालय'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleTabClick('programs')}
                  className="hover:text-white transition-colors text-left font-medium block"
                >
                  • {locale === 'en' ? 'Adaptive Livelihoods & Tailoring' : 'अनुकूलित सिलाई-कटाई तालिम'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleTabClick('programs')}
                  className="hover:text-white transition-colors text-left font-medium block"
                >
                  • {locale === 'en' ? 'Sovereign Accessibility Advocacy' : 'पहुँच र संवैधानिक वकालत'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Coordinate pointers */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-[10px] font-mono font-bold tracking-widest text-sky-blue uppercase">
              {t.footer.contact}
            </h2>
            <div className="space-y-3 text-xs text-text-light-muted">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-blue shrink-0 mt-0.5" />
                <span>Gokarneshwor-4, Jorpati, Kathmandu</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-blue shrink-0" />
                <a href="mailto:info@dfaonepal.org" className="hover:text-white font-mono">
                  info@dfaonepal.org
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-blue shrink-0" />
                <a href="tel:+97714822604" className="hover:text-white font-mono">
                  +977-1-4822604
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Subscribe News Bulletin strip (Clean, bordered design) */}
        <div className="border border-ngo-dark-border p-6 md:p-8 my-8 flex flex-col lg:flex-row items-center justify-between gap-6 bg-deep-navy/40">
          <div className="text-left space-y-1">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Mail className="w-4 h-4 text-sky-blue" />
              <span>{t.footer.newsletter_title}</span>
            </h3>
            <p className="text-xs text-text-light-muted">
              {t.footer.newsletter_sub}
            </p>
          </div>

          <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-2">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 w-full">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder={t.footer.newsletter_placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full sm:w-64 px-4 py-2.5 bg-[#0B1F3B] text-white border border-ngo-dark-border text-xs rounded-none placeholder:text-[#5B6B7A] focus:outline-none focus:border-sky-blue"
              />
              <button
                type="submit"
                disabled={newsStatus === 'submitting'}
                className="px-5 py-2.5 bg-sky-blue text-deep-navy hover:bg-white hover:text-deep-navy font-bold uppercase tracking-wider text-xs rounded-none transition-colors duration-150 cursor-pointer disabled:opacity-50"
              >
                {newsStatus === 'submitting' ? '...' : t.footer.newsletter_btn}
              </button>
            </form>
          </div>

          {newsStatus === 'success' && (
            <div className="w-full text-center lg:w-auto bg-[#1E5AA8]/25 border border-primary-blue text-xs text-sky-blue p-2 font-bold uppercase tracking-wider">
              {locale === 'en' ? 'SUBSCRIBED SECURELY' : 'पुष्टि भयो!'}
            </div>
          )}
        </div>

        {/* Regulatory fine-print links */}
        <div className="pt-6 border-t border-ngo-dark-border/40 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono font-bold text-text-light-muted text-center md:text-left">
          <p>{t.footer.copyright}</p>
          <div className="flex flex-wrap justify-center gap-4 text-text-light-muted">
            <a href="#privacy" className="hover:text-white uppercase">
              {t.footer.privacy}
            </a>
            <span>|</span>
            <a href="#terms" className="hover:text-white uppercase">
              {t.footer.terms}
            </a>
            <span>|</span>
            <a href="#accessibility" className="hover:text-white uppercase">
              {t.footer.accessibility}
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
