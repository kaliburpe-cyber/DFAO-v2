/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Globe, ChevronDown, Award, Sparkles, LogIn, Sun, Moon } from 'lucide-react';
import { Locale } from '../types';
import { TRANSLATIONS } from '../data';

interface NavbarProps {
  locale: Locale;
  setLocale: (l: Locale) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Navbar({
  locale,
  setLocale,
  activeTab,
  setActiveTab,
  isAdmin,
  setIsAdmin,
  theme,
  toggleTheme
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const t = TRANSLATIONS[locale];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Tab definitions
  const primaryTabs = [
    { id: 'home', label: t.nav.home },
    { id: 'programs', label: t.nav.programs },
    { id: 'projects', label: t.nav.projects },
    { id: 'stories', label: t.nav.stories },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'blog', label: t.nav.blog },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact }
  ];

  const toggleLocale = () => {
    setLocale(locale === 'en' ? 'ne' : 'en');
  };

  const handleTabSelect = (tabId: string) => {
    setActiveTab(tabId);
    setMobileOpen(false);
    setDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Skip to Content landmark for supreme accessibility safety */}
      <a
        href="#main-content"
        className="
          sr-only focus:not-sr-only
          focus:fixed focus:top-4 focus:left-4 focus:z-[99999]
          focus:px-4 focus:py-2.5 focus:bg-primary-blue focus:text-white
          focus:font-semibold focus:rounded-sm focus:shadow-md
          focus:ring-2 focus:ring-offset-2 focus:ring-sky-blue
        "
      >
        {locale === 'en' ? 'Skip to main content' : 'मुख्य सामग्रीमा जानुहोस्'}
      </a>

      {/* Structured Institutional Top Header */}
      <header
        role="banner"
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-light-surface/95 dark:bg-deep-navy/95 backdrop-blur-md shadow-xs py-2 border-light-border dark:border-ngo-dark-border'
            : 'bg-light-surface dark:bg-deep-navy py-3 border-light-border dark:border-ngo-dark-border/60'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Brand Identity / Government Entity Layout Vibe */}
          <button
            onClick={() => handleTabSelect('home')}
            className="flex items-center gap-3.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue dark:focus-visible:ring-sky-blue rounded-sm p-1 text-left btn-interactive"
            aria-label={locale === 'en' ? 'DFAO Nepal Home' : 'डिएफएओ नेपाल गृहपृष्ठ'}
          >
            {/* Elegant, flat, institutional geometric patch logo */}
            <div className="w-10 h-10 bg-primary-blue dark:bg-sky-blue flex items-center justify-center text-white dark:text-deep-navy font-bold rounded-none tracking-tight">
              <span className="text-lg font-serif">DF</span>
            </div>
            <div>
              <h1 className="font-bold tracking-tight text-lg md:text-xl font-serif text-deep-navy dark:text-text-light leading-none">
                DFAO Nepal
              </h1>
              <p className="text-[10px] tracking-widest uppercase font-semibold mt-1 text-text-muted dark:text-text-light-muted">
                {locale === 'en' ? 'Disabled Freedom Advocacy' : 'अपाङ्गता स्वतन्त्रता वकालत'}
              </p>
            </div>
          </button>

          {/* Desktop Navigation Menu (Real-World NGO Editorial Look) */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5 font-sans flex-nowrap">
            {primaryTabs.filter((tab) => tab.id !== 'about' && tab.id !== 'contact').map((tab) => {
              const isActive = activeTab === tab.id;
              if (tab.id === 'programs') {
                return (
                  <div key={tab.id} className="relative shrink-0">
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className={`
                        lg:px-2 xl:px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-none whitespace-nowrap
                        flex items-center gap-1 border border-transparent shrink-0 btn-interactive
                        focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue
                        ${isActive
                          ? 'text-primary-blue dark:text-sky-blue bg-light-border/40 dark:bg-ngo-dark-surface border-light-border/60 dark:border-ngo-dark-border font-extrabold'
                          : 'text-text-muted dark:text-text-light-muted hover:text-primary-blue dark:hover:text-text-light hover:bg-light-border/25 dark:hover:bg-ngo-dark-surface/50'
                        }
                      `}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                    >
                      {tab.label}
                      <ChevronDown className="w-3.5 h-3.5 shrink-0 text-primary-blue dark:text-sky-blue" />
                    </button>
                    {dropdownOpen && (
                      <div className="absolute top-full left-0 mt-1.5 w-64 bg-light-surface dark:bg-ngo-dark-surface text-text-dark dark:text-text-light rounded-none shadow-md border border-light-border dark:border-ngo-dark-border py-2 animate-emil-popover z-50">
                        <button
                          onClick={() => handleTabSelect('programs')}
                          className="w-full text-left px-4 py-2 hover:bg-light-bg/80 dark:hover:bg-deep-navy/50 font-bold text-xs uppercase text-primary-blue dark:text-sky-blue border-b border-light-border dark:border-ngo-dark-border flex items-center gap-2"
                        >
                          <Award className="w-3.5 h-3.5 text-primary-blue dark:text-sky-blue animate-pulse" />
                          {locale === 'en' ? 'All Core Programs' : 'सबै मुख्य कार्यक्रमहरू'}
                        </button>
                        <button
                          onClick={() => handleTabSelect('programs')}
                          className="w-full text-left px-5 py-2 hover:bg-light-bg/40 dark:hover:bg-deep-navy/30 text-xs font-medium text-text-muted dark:text-text-light-muted"
                        >
                          • {locale === 'en' ? 'Inclusive Primary Education' : 'समावेशी प्राथमिक शिक्षा'}
                        </button>
                        <button
                          onClick={() => handleTabSelect('programs')}
                          className="w-full text-left px-5 py-2 hover:bg-light-bg/40 dark:hover:bg-deep-navy/30 text-xs font-medium text-text-muted dark:text-text-light-muted"
                        >
                          • {locale === 'en' ? 'Adaptive Tailoring' : 'अनुकूलित सिलाई-कटाई'}
                        </button>
                        <button
                          onClick={() => handleTabSelect('programs')}
                          className="w-full text-left px-5 py-2 hover:bg-light-bg/40 dark:hover:bg-deep-navy/30 text-xs font-medium text-text-muted dark:text-text-light-muted"
                        >
                          • {locale === 'en' ? 'Accessibility Advocacy' : 'पहुँच र वकालत'}
                        </button>
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabSelect(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`
                    lg:px-2 xl:px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-none whitespace-nowrap shrink-0 border border-transparent btn-interactive
                    focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue
                    ${isActive
                      ? 'text-primary-blue dark:text-sky-blue bg-light-border/40 dark:bg-ngo-dark-surface border-light-border/60 dark:border-ngo-dark-border font-extrabold'
                      : 'text-text-muted dark:text-text-light-muted hover:text-primary-blue dark:hover:text-text-light hover:bg-light-border/25 dark:hover:bg-ngo-dark-surface/50'
                    }
                  `}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Action Row containing premium tools and slightly squared accessibility buttons */}
          <div className="hidden lg:flex items-center gap-3.5">
            
            {/* About Us Nav Link */}
            <button
              onClick={() => handleTabSelect('about')}
              aria-current={activeTab === 'about' ? 'page' : undefined}
              className={`
                px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-none whitespace-nowrap shrink-0 border border-transparent cursor-pointer btn-interactive
                focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue
                ${activeTab === 'about'
                  ? 'text-primary-blue dark:text-sky-blue bg-light-border/40 dark:bg-ngo-dark-surface border-light-border/60 dark:border-ngo-dark-border font-extrabold'
                  : 'text-text-muted dark:text-text-light-muted hover:text-primary-blue dark:hover:text-text-light hover:bg-light-border/25 dark:hover:bg-ngo-dark-surface/50'
                }
              `}
              type="button"
            >
              {locale === 'en' ? 'About Us' : 'हाम्रो बारेमा'}
            </button>

            {/* Contact Nav Link */}
            <button
              onClick={() => handleTabSelect('contact')}
              aria-current={activeTab === 'contact' ? 'page' : undefined}
              className={`
                px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-none whitespace-nowrap shrink-0 border border-transparent cursor-pointer btn-interactive
                focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue
                ${activeTab === 'contact'
                  ? 'text-primary-blue dark:text-sky-blue bg-light-border/40 dark:bg-ngo-dark-surface border-light-border/60 dark:border-ngo-dark-border font-extrabold'
                  : 'text-text-muted dark:text-text-light-muted hover:text-primary-blue dark:hover:text-text-light hover:bg-light-border/25 dark:hover:bg-ngo-dark-surface/50'
                }
              `}
              type="button"
            >
              {locale === 'en' ? 'Contact' : 'सम्पर्क'}
            </button>

            {/* High Contrast Light/Dark Mode Toggle Switch */}
            <button
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to high-contrast dark theme' : 'Switch to clean light theme'}
              className="p-2 border border-light-border dark:border-ngo-dark-border text-text-muted dark:text-text-light-muted hover:text-primary-blue dark:hover:text-sky-blue hover:bg-light-bg dark:hover:bg-ngo-dark-surface rounded-none btn-interactive focus:outline-none focus:ring-1 focus:ring-primary-blue cursor-pointer"
              type="button"
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 text-primary-blue" />
              ) : (
                <Sun className="w-4 h-4 text-amber-400" />
              )}
            </button>

            {/* Language Switch */}
            <button
              onClick={toggleLocale}
              aria-label={locale === 'en' ? 'Switch to Nepali' : 'Switch to English'}
              className="
                flex items-center gap-1.5 px-3 py-1.5 border border-light-border dark:border-ngo-dark-border text-xs font-semibold uppercase tracking-wider text-text-muted dark:text-text-light-muted hover:text-primary-blue dark:hover:text-text-light hover:bg-light-bg dark:hover:bg-ngo-dark-surface rounded-none btn-interactive
                focus:outline-none focus:ring-1 focus:ring-primary-blue
              "
              type="button"
            >
              <Globe className="w-3.5 h-3.5 text-primary-blue dark:text-sky-blue" />
              {locale === 'en' ? 'नेपाली' : 'English'}
            </button>

            {/* Admin toggle / portal */}
            <button
              onClick={() => handleTabSelect('admin')}
              aria-label="CMS Admin Control"
              className={`
                p-2 border rounded-none btn-interactive focus:outline-none focus:ring-1 focus:ring-primary-blue
                ${activeTab === 'admin'
                  ? 'bg-primary-blue border-primary-blue text-white' 
                  : 'border-light-border dark:border-ngo-dark-border text-text-muted dark:text-text-light-muted hover:bg-light-bg dark:hover:bg-ngo-dark-surface'
                }
              `}
              title="CMS Admin Dashboard"
              type="button"
            >
              <LogIn className="w-4 h-4" />
            </button>

            {/* Slightly squared solid CTA button (no rounded pills, real senior design feel) */}
            <button
              onClick={() => handleTabSelect('donate')}
              className="
                inline-flex items-center gap-1.5 px-5 py-2
                bg-primary-blue text-white font-bold uppercase tracking-wider text-xs rounded-none
                hover:bg-deep-navy border border-primary-blue dark:bg-sky-blue dark:text-deep-navy dark:border-sky-blue dark:hover:bg-white dark:hover:border-white
                btn-interactive cursor-pointer shadow-xs
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-blue
              "
              type="button"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {t.nav.donate}
            </button>
          </div>

          {/* Mobile hamburger controls */}
          <div className="flex lg:hidden items-center gap-2">
            
            {/* Light/Dark toggle for mobile */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle high-contrast theme"
              className="p-2 border border-light-border dark:border-ngo-dark-border rounded-none text-text-muted dark:text-text-light-muted mr-1 focus:ring-1 focus:ring-primary-blue"
              type="button"
            >
              {theme === 'light' ? <Moon className="w-4 h-4 text-primary-blue" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>

            <button
              onClick={toggleLocale}
              aria-label={locale === 'en' ? 'Switch language' : 'भाषा परिवर्तन'}
              className="p-2 border border-light-border dark:border-ngo-dark-border rounded-none text-text-muted dark:text-text-light-muted focus:ring-1 focus:ring-primary-blue"
              type="button"
            >
              <Globe className="w-4 h-4 text-primary-blue dark:text-sky-blue" />
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 border border-light-border dark:border-ngo-dark-border rounded-none text-text-muted dark:text-text-light-muted focus:outline-none focus:ring-1 focus:ring-primary-blue"
              aria-label={mobileOpen ? 'Close main menu' : 'Open main menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              type="button"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation (Slide from Right) */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-200 ${
          mobileOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        }`}
      >
        {/* Backdrop overlay */}
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-deep-navy/60 transition-opacity duration-200 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Floating panel */}
        <div
          className={`absolute right-0 top-0 bottom-0 w-4/5 max-w-[340px] bg-light-surface dark:bg-ngo-dark-surface text-text-dark dark:text-text-light p-6 shadow-2xl flex flex-col justify-between transition-transform duration-250 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-light-border dark:border-ngo-dark-border pb-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-none bg-primary-blue flex items-center justify-center font-bold text-white font-serif">
                  DF
                </div>
                <span className="font-bold font-serif tracking-tight text-text-dark dark:text-text-light">DFAO Nepal</span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1.5 border border-light-border dark:border-ngo-dark-border rounded-none text-text-muted dark:text-text-light-muted"
                aria-label="Close menu"
                type="button"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Menu Links list (Strictly editorial) */}
            <nav className="flex flex-col gap-1.5 text-left">
              {primaryTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabSelect(tab.id)}
                    className={`
                      w-full py-2.5 px-3 border transition-colors text-sm font-semibold uppercase tracking-wider
                      ${isActive
                        ? 'bg-light-border/40 dark:bg-deep-navy border-light-border text-primary-blue dark:text-sky-blue'
                        : 'border-transparent text-text-muted dark:text-text-light-muted hover:bg-light-bg dark:hover:bg-deep-navy'
                      }
                    `}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Footer Area of Mobile drawer */}
          <div className="space-y-3 pt-6 mt-6 border-t border-light-border dark:border-ngo-dark-border">
            <button
              onClick={() => handleTabSelect('admin')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-light-border dark:border-ngo-dark-border text-xs font-semibold uppercase tracking-wider text-text-muted dark:text-text-light-muted hover:bg-light-bg dark:hover:bg-ngo-dark-surface"
              type="button"
            >
              <LogIn className="w-4 h-4 text-primary-blue dark:text-sky-blue" />
              {locale === 'en' ? 'Staff CMS Access' : 'कर्मचारी प्रशासक पोर्टल'}
            </button>

            <button
              onClick={() => handleTabSelect('donate')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary-blue text-white dark:bg-sky-blue dark:text-deep-navy uppercase text-xs font-bold tracking-wider rounded-none shadow-sm"
              type="button"
            >
              <Sparkles className="w-4 h-4" />
              {t.nav.donate}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
