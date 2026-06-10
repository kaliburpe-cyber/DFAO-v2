/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Calendar, Briefcase, Award, CheckCircle, ArrowLeft, Users, UserPlus, ChevronDown, Check } from 'lucide-react';
import { Program, Locale } from '../types';
import { TRANSLATIONS } from '../data';

interface ProgramsViewProps {
  locale: Locale;
  programs: Program[];
  selectedSlug: string;
  setSelectedSlug: (slug: string) => void;
}

export default function ProgramsView({
  locale,
  programs,
  selectedSlug,
  setSelectedSlug
}: ProgramsViewProps) {
  const t = TRANSLATIONS[locale];

  // Grid/Search States
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'education' | 'livelihood' | 'advocacy'>('all');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Inline enroll prompt status (To bypass forbidden window.alert)
  const [enrollSuccessMessage, setEnrollSuccessMessage] = useState(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const categoriesList = [
    { id: 'all', labelEn: 'All Realms', labelNe: 'सबै क्षेत्रहरू' },
    { id: 'education', labelEn: 'Inclusive Education', labelNe: 'समावेशी शिक्षा' },
    { id: 'livelihood', labelEn: 'Vocational Livelihood', labelNe: 'सीपमूलक जीविकोपार्जन' },
    { id: 'advocacy', labelEn: 'Policy Advocacy', labelNe: 'नीति र वकालत' }
  ];

  // Filter Logic
  const filtered = programs.filter((prog) => {
    // Search filter (English & Nepali matching)
    const matchesSearch =
      prog.nameEn.toLowerCase().includes(search.toLowerCase()) ||
      prog.nameNe.includes(search) ||
      prog.descriptionEn.toLowerCase().includes(search.toLowerCase()) ||
      prog.descriptionNe.includes(search);

    // Category mappings based on program slug definitions
    let matchesCategory = true;
    if (selectedCategory === 'education') {
      matchesCategory = prog.slug.includes('education');
    } else if (selectedCategory === 'livelihood') {
      matchesCategory = prog.slug.includes('tailoring') || prog.slug.includes('crafts');
    } else if (selectedCategory === 'advocacy') {
      matchesCategory = prog.slug.includes('advocacy') || prog.slug.includes('rights');
    }

    return matchesSearch && matchesCategory;
  });

  // Auto scroll to top if a slug is selected
  useEffect(() => {
    if (selectedSlug) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setEnrollSuccessMessage(false);
  }, [selectedSlug]);

  // Find currently open program detail page, if any
  const currentProgram = programs.find((p) => p.slug === selectedSlug);

  const triggerEnrollmentNotification = (e: React.MouseEvent) => {
    e.preventDefault();
    setEnrollSuccessMessage(true);
    setTimeout(() => {
      setEnrollSuccessMessage(false);
    }, 6000);
  };

  if (currentProgram) {
    return (
      <div className="relative min-h-screen text-left pt-6 pb-20 bg-light-surface dark:bg-deep-navy text-text-dark dark:text-text-light transition-colors duration-250 animate-fade-in">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 mt-6">
          
          {/* Editorial Back btn */}
          <button
            onClick={() => setSelectedSlug('')}
            className="inline-flex items-center gap-2 mb-6 text-xs font-bold uppercase tracking-wider text-primary-blue dark:text-sky-blue hover:opacity-80 cursor-pointer px-4 py-2 bg-light-bg dark:bg-ngo-dark-surface border border-light-border/40 dark:border-ngo-dark-border/40 rounded-none transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.common.back}</span>
          </button>

          {/* Program Header Column - borderless modern look */}
          <div className="pb-6 mb-8 text-left relative border-b border-light-border/60 dark:border-ngo-dark-border/40">
            <span className="inline-block px-3 py-1 bg-primary-blue/5 dark:bg-sky-blue/5 text-primary-blue dark:text-sky-blue border border-primary-blue/25 dark:border-sky-blue/25 text-[10px] font-mono font-bold uppercase tracking-wider mb-3">
              {currentProgram.slug.includes('education')
                ? 'Inclusive Education stream'
                : currentProgram.slug.includes('advocacy') ? 'Legal & Policy Advocacy' : 'Vocational Livelihood'}
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight text-deep-navy dark:text-text-light mt-1">
              {locale === 'en' ? currentProgram.nameEn : currentProgram.nameNe}
            </h1>
          </div>

          {/* Full Width Photo Banner */}
          <div className="aspect-[21/9] overflow-hidden bg-light-bg dark:bg-ngo-dark-surface mb-10">
            <img
              src={currentProgram.featuredImage}
              alt=""
              className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>

          {/* Detailed Content Split: Grid layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Narrative details (8/12) */}
            <div className="lg:col-span-8 space-y-8">
              
              <div>
                <h2 className="text-xl font-serif font-bold text-deep-navy dark:text-text-light mb-4">
                  {locale === 'en' ? 'Core Program Overview' : 'कार्यक्रमको विवरण र पृष्ठभूमि'}
                </h2>
                <p className="text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed">
                  {locale === 'en' ? currentProgram.descriptionEn : currentProgram.descriptionNe}
                </p>
              </div>

              {/* Objectives List in slightly boxed frame */}
              <div className="p-6 md:p-8 bg-light-bg dark:bg-ngo-dark-surface/40">
                <h3 className="text-sm font-bold uppercase tracking-wider text-deep-navy dark:text-text-light mb-4 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary-blue dark:text-sky-blue shrink-0" />
                  <span>{t.common.objectives}</span>
                </h3>
                <ul className="space-y-3 font-medium">
                  {(locale === 'en' ? currentProgram.objectivesEn : currentProgram.objectivesNe).map(
                    (obj, idx) => (
                      <li key={idx} className="flex gap-2.5 text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed">
                        <span className="text-primary-blue dark:text-sky-blue font-bold font-mono shrink-0">✓</span>
                        <span>{obj}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              {/* Outcomes list */}
              <div className="space-y-4">
                <h3 className="text-base font-serif font-bold text-deep-navy dark:text-text-light">{t.common.outcomes}</h3>
                <ol className="space-y-3.5 pl-4 list-decimal text-xs md:text-sm text-text-muted dark:text-text-light-muted">
                  {(locale === 'en' ? currentProgram.outcomesEn : currentProgram.outcomesNe).map(
                    (out, idx) => (
                      <li key={idx} className="leading-relaxed font-sans">
                        {out}
                      </li>
                    )
                  )}
                </ol>
              </div>

            </div>

            {/* Right details sidebar (4/12) without hard borders */}
            <div className="lg:col-span-4 bg-light-bg dark:bg-ngo-dark-surface p-6 space-y-6">
              
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#5B6B7A] dark:text-[#94A3B8] border-b border-light-border/40 dark:border-ngo-dark-border/20 pb-3">
                {t.common.details}
              </h3>

              <div className="space-y-5 text-left text-xs md:text-sm text-text-muted dark:text-text-light-muted">
                
                <div className="space-y-1">
                  <strong className="block text-[9px] font-mono font-bold uppercase tracking-widest">
                    {t.common.beneficiaries}
                  </strong>
                  <span className="text-text-dark dark:text-text-light font-bold flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary-blue dark:text-sky-blue shrink-0" />
                    <span>{locale === 'en' ? currentProgram.beneficiariesEn : currentProgram.beneficiariesNe}</span>
                  </span>
                </div>

                <div className="space-y-1">
                  <strong className="block text-[9px] font-mono font-bold uppercase tracking-widest">
                    {t.common.location}
                  </strong>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {currentProgram.locations.map((loc, i) => (
                      <span key={i} className="px-2 py-0.5 border border-light-border/40 dark:border-ngo-dark-border/20 text-[10px] font-mono uppercase font-bold text-text-muted dark:text-text-light-muted bg-light-surface dark:bg-deep-navy/30">
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <strong className="block text-[9px] font-mono font-bold uppercase tracking-widest">
                    {t.common.duration}
                  </strong>
                  <span className="text-text-dark dark:text-text-light font-bold text-xs md:text-sm">
                    {currentProgram.startDate} — {currentProgram.endDate}
                  </span>
                </div>

                <div className="space-y-1">
                  <strong className="block text-[9px] font-mono font-bold uppercase tracking-widest">
                    {t.common.coordinator}
                  </strong>
                  <span className="text-text-dark dark:text-text-light font-bold text-xs md:text-sm">
                    {currentProgram.coordinatorName}
                  </span>
                </div>

              </div>

              {/* Action enrollment bar incorporating proper state messages instead of javascript alert */}
              <div className="pt-4 border-t border-light-border/40 dark:border-ngo-dark-border/20">
                <button
                  onClick={triggerEnrollmentNotification}
                  className="
                    block text-center w-full py-4 bg-primary-blue hover:bg-deep-navy text-white dark:bg-sky-blue dark:text-deep-navy dark:hover:bg-white text-xs uppercase tracking-wider font-bold rounded-none cursor-pointer
                  "
                >
                  Enroll / Coordinate Now
                </button>

                {enrollSuccessMessage && (
                  <div role="status" aria-live="polite" className="mt-4 p-4 border border-emerald-200 bg-emerald-50/10 text-emerald-800 dark:text-emerald-400 text-xs text-left leading-relaxed">
                    <strong>Pledge Registered.</strong> Please proceed to the <strong>About Us & Contact</strong> section using the navigation header to log your formal application with our secretariat Desk!
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen text-left pt-6 pb-20 bg-light-surface dark:bg-deep-navy text-text-dark dark:text-text-light transition-colors duration-250 animate-fade-in">
      
      {/* SECTION HEADER - Elegant minimalist flow */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 mt-6 mb-8">
        <div className="text-left relative pb-6 border-b border-light-border/60 dark:border-ngo-dark-border/40">
          <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-deep-navy dark:text-text-light leading-none">
            {locale === 'en' ? 'Advocacy & Integration Programs' : 'अधिकार, पहुँच र सबलीकरण कार्यक्रम निर्देशिका'}
          </h1>
          <div className="h-[3px] w-12 bg-primary-blue dark:bg-sky-blue mt-4"></div>
        </div>
      </div>

      {/* SEARCH AND FILTER BAR - Pure floating structure */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 mb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Categories select pills list replaced with custom dropdown */}
          <div className="flex items-center gap-3 w-full md:w-auto z-35 relative" ref={dropdownRef}>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-text-muted dark:text-text-light-muted">
              {locale === 'en' ? 'Category:' : 'कोटी:'}
            </span>
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-none border border-light-border/60 dark:border-ngo-dark-border/60 bg-light-surface dark:bg-ngo-dark-surface text-text-dark dark:text-text-light hover:bg-light-bg dark:hover:bg-ngo-dark-surface/80 flex items-center gap-2 min-h-[44px] cursor-pointer transition-all"
              >
                <span>
                  {(() => {
                    const currentOpt = categoriesList.find(opt => opt.id === selectedCategory);
                    return currentOpt ? (locale === 'en' ? currentOpt.labelEn : currentOpt.labelNe) : '';
                  })()}
                </span>
                <ChevronDown className={`w-4 h-4 text-primary-blue dark:text-sky-blue transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div className="absolute left-0 mt-1.5 w-72 bg-white dark:bg-ngo-dark-surface border border-light-border dark:border-ngo-dark-border shadow-xl z-50 animate-fade-in rounded-none">
                  <div className="py-1">
                    {categoriesList.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setSelectedCategory(cat.id as any);
                          setIsDropdownOpen(false);
                        }}
                        className={`
                          w-full text-left px-5 py-3 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-between cursor-pointer hover:bg-light-bg dark:hover:bg-deep-navy/40
                          ${selectedCategory === cat.id
                            ? 'text-primary-blue dark:text-sky-blue bg-primary-blue/5 dark:bg-sky-blue/5 font-extrabold'
                            : 'text-text-muted dark:text-text-light-muted'
                          }
                        `}
                      >
                        <span>{locale === 'en' ? cat.labelEn : cat.labelNe}</span>
                        {selectedCategory === cat.id && (
                          <Check className="w-3.5 h-3.5 text-primary-blue dark:text-sky-blue" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Clean Search Input */}
          <div className="relative w-full md:w-80">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder={locale === 'en' ? 'Search programs index...' : 'शीर्षक खोज्नुहोस्...'}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-light-bg dark:bg-ngo-dark-surface border border-light-border/60 dark:border-ngo-dark-border/60 rounded-none text-xs md:text-sm text-text-dark dark:text-text-light focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue"
            />
          </div>

        </div>
      </div>

      {/* PROGRAMS LIST DIRECTORY */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((prog) => (
            <div
              key={prog.id}
              className="bg-light-bg dark:bg-ngo-dark-surface p-6 text-left flex flex-col justify-between h-full hover:shadow-md dark:hover:shadow-sky-blue/5 transition-all duration-300"
            >
              <div className="space-y-4">
                
                {/* Visual badge and dist pointer */}
                <div className="flex items-center justify-between border-b border-light-border/40 dark:border-ngo-dark-border/20 pb-2">
                  <span className="text-[10px] font-mono tracking-tight font-bold text-[#D97706] dark:text-amber-400">
                    ✓ OFFICIAL INITIATIVE
                  </span>
                  <span className="text-[9px] font-mono font-bold text-text-muted dark:text-text-light-muted uppercase">
                    LOC: Kathmandu & District
                  </span>
                </div>

                <h2 className="text-lg md:text-xl font-serif font-bold text-deep-navy dark:text-text-light leading-snug">
                  {locale === 'en' ? prog.nameEn : prog.nameNe}
                </h2>

                <p className="text-xs text-text-muted dark:text-text-light-muted leading-relaxed line-clamp-3">
                  {locale === 'en' ? prog.descriptionEn : prog.descriptionNe}
                </p>

              </div>

              <div className="pt-6 mt-6 border-t border-light-border/40 dark:border-ngo-dark-border/20 flex items-center justify-between">
                <span className="text-[10px] font-bold text-text-muted dark:text-text-light-muted">
                  {locale === 'en' ? prog.locations.length + ' Districts' : prog.locations.length + ' कार्यक्षेत्र'}
                </span>
                <button
                  onClick={() => setSelectedSlug(prog.slug)}
                  className="px-4 py-2 bg-primary-blue text-white dark:bg-sky-blue dark:text-deep-navy hover:bg-deep-navy dark:hover:bg-white text-[11px] font-bold uppercase tracking-wider rounded-none transition-colors duration-150 flex items-center gap-1 cursor-pointer"
                >
                  <span>{t.common.learn_more}</span>
                  <ArrowLeft className="w-3 h-3 rotate-180" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="p-12 text-center bg-light-surface dark:bg-ngo-dark-surface border border-light-border/40 dark:border-ngo-dark-border/20">
            <p className="text-xs font-mono text-text-muted dark:text-text-light-muted uppercase tracking-wider">
              No matching programs found. Please update your categories parameters or search key.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
