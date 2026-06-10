/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { MapPin, Calendar, Award, CheckCircle, ArrowLeft, Users, Zap, ChevronDown, Check } from 'lucide-react';
import { Project, Locale } from '../types';
import { TRANSLATIONS } from '../data';

interface ProjectsViewProps {
  locale: Locale;
  projects: Project[];
  selectedSlug: string;
  setSelectedSlug: (slug: string) => void;
}

export default function ProjectsView({
  locale,
  projects,
  selectedSlug,
  setSelectedSlug
}: ProjectsViewProps) {
  const t = TRANSLATIONS[locale];

  // Projects State
  const [statusFilter, setStatusFilter] = useState<'all' | 'ongoing' | 'completed'>('all');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  const filtered = projects.filter((proj) => {
    if (statusFilter === 'all') return true;
    return proj.status === statusFilter;
  });

  useEffect(() => {
    if (selectedSlug) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedSlug]);

  const currentProject = projects.find((p) => p.slug === selectedSlug);

  if (currentProject) {
    return (
      <div className="relative min-h-screen text-left pt-6 pb-20 bg-light-surface dark:bg-deep-navy text-text-dark dark:text-text-light transition-colors duration-250 animate-fade-in">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 mt-6">
          
          {/* Back Action */}
          <button
            onClick={() => setSelectedSlug('')}
            className="inline-flex items-center gap-2 mb-6 text-xs font-bold uppercase tracking-wider text-primary-blue dark:text-sky-blue hover:opacity-80 cursor-pointer px-4 py-2 bg-light-bg dark:bg-ngo-dark-surface border border-light-border/40 dark:border-ngo-dark-border/40 rounded-none transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.common.back}</span>
          </button>

          {/* Heading block without thick box borders */}
          <div className="pb-6 mb-8 text-left relative border-b border-light-border/60 dark:border-ngo-dark-border/40">
            <span className="inline-block px-2.5 py-0.5 bg-primary-blue/5 dark:bg-sky-blue/5 text-primary-blue dark:text-sky-blue border border-primary-blue/25 dark:border-sky-blue/25 text-[10px] font-mono font-bold uppercase tracking-wider mb-3">
              {currentProject.status === 'completed' ? t.common.completed : t.common.ongoing}
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-deep-navy dark:text-text-light tracking-tight mt-1 leading-tight">
              {locale === 'en' ? currentProject.titleEn : currentProject.titleNe}
            </h1>
          </div>

          <div className="aspect-[21/9] overflow-hidden bg-light-bg dark:bg-ngo-dark-surface mb-10">
            <img
              src={currentProject.featuredImage}
              alt=""
              className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Content Column (8/12) */}
            <div className="lg:col-span-8 space-y-8">
              
              <div>
                <h2 className="text-xl font-serif font-bold text-deep-navy dark:text-text-light mb-4">
                  {locale === 'en' ? 'Project Scope & Narrative' : 'परियोजनाको उद्देश्य तथा दायरा'}
                </h2>
                <p className="text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed">
                  {locale === 'en' ? currentProject.descriptionEn : currentProject.descriptionNe}
                </p>
              </div>

              {/* Sub-section field notes */}
              <div className="border-t border-light-border/40 dark:border-ngo-dark-border/20 pt-6">
                <h3 className="text-base font-serif font-bold text-deep-navy dark:text-text-light mb-3">
                  {locale === 'en' ? 'Technical Implementation & Safety' : 'प्राविधिक कार्यान्वयन र सुरक्षा पक्ष'}
                </h3>
                <p className="text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed">
                  {locale === 'en'
                    ? 'All construction materials used follow strict safety, anti-slip thresholds, and load-retaining calculations aligned with Nepalese accessibility mandates.'
                    : 'यस आयोजनामा प्रयोग गरिएका निर्माण सामग्रीहरू अपाङ्गतामैत्री राष्ट्रिय मस्यौदा अनुरुप बलियो र सुरक्षित तथा ह्विलचियर गुडाउन सहज रहने किसिमले जडान भएका छन्।'}
                </p>
              </div>

            </div>

            {/* Right sidebar metrics column (4/12) without hard borders */}
            <div className="lg:col-span-4 bg-light-bg dark:bg-ngo-dark-surface p-6 space-y-6">
              
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#5B6B7A] dark:text-[#94A3B8] border-b border-light-border/40 dark:border-ngo-dark-border/20 pb-3">
                {locale === 'en' ? 'Impact Analytics' : 'आयोजनाको प्रभाव विश्लेषण'}
              </h3>

              {/* Metrics counter grid */}
              <div className="space-y-4">
                {currentProject.impactMetrics.map((met, i) => (
                  <div key={i} className="p-4 text-left bg-light-surface dark:bg-deep-navy/30 border border-light-border/30 dark:border-ngo-dark-border/20">
                    <div className="text-2xl font-bold font-mono text-primary-blue dark:text-sky-blue leading-none mb-1">
                      {met.value}
                    </div>
                    <div className="text-[10px] font-bold text-text-muted dark:text-text-light-muted uppercase tracking-wider">
                      {locale === 'en' ? met.labelEn : met.labelNe}
                    </div>
                  </div>
                ))}
              </div>

              {/* Metadata details */}
              <div className="space-y-4 text-xs md:text-sm text-text-muted dark:text-text-light-muted border-t border-light-border/40 dark:border-ngo-dark-border/20 pt-6 text-left">
                
                <div className="space-y-0.5">
                  <strong className="block text-[9px] font-mono font-bold uppercase tracking-wider text-[#5B6B7A] dark:text-[#94A3B8]">
                    {t.common.location}
                  </strong>
                  <span className="font-bold text-text-dark dark:text-text-light">{currentProject.locationDistrict} ({currentProject.locationProvince})</span>
                </div>

                <div className="space-y-0.5">
                  <strong className="block text-[9px] font-mono font-bold uppercase tracking-wider text-[#5B6B7A] dark:text-[#94A3B8]">
                    {t.common.duration}
                  </strong>
                  <span className="font-bold text-text-dark dark:text-text-light">{currentProject.startDate} — {currentProject.endDate}</span>
                </div>

                <div className="space-y-0.5">
                  <strong className="block text-[9px] font-mono font-bold uppercase tracking-wider text-[#5B6B7A] dark:text-[#94A3B8]">
                    {locale === 'en' ? 'Direct Funding Source' : 'वित्तीय स्रोत वर्गीकरण'}
                  </strong>
                  <span className="font-bold text-text-dark dark:text-text-light">DFAO Core Public Trust Fund</span>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen text-left pt-6 pb-20 bg-light-surface dark:bg-deep-navy text-text-dark dark:text-text-light transition-colors duration-250 animate-fade-in">
      
      {/* HEADER SECTION - Beautiful minimalist fluid layout */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 mt-6 mb-8">
        <div className="text-left relative pb-6 border-b border-light-border/60 dark:border-ngo-dark-border/40">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-deep-navy dark:text-text-light leading-none">
            {locale === 'en' ? 'Our Projects & Active Logs' : 'हाम्रा सञ्चालित आयोजनाहरू र गतिविधि'}
          </h1>
          <div className="h-[3px] w-12 bg-primary-blue dark:bg-sky-blue mt-4"></div>
        </div>
      </div>

      {/* FILTER BUTTONS ROW - Floating style replaced with elegant dropdown */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 mb-8 z-30 relative" ref={dropdownRef}>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-text-muted dark:text-text-light-muted">
            {locale === 'en' ? 'Filter Log Archive:' : 'अभिलेख फिल्टर गर्नुहोस्:'}
          </span>
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-none border border-light-border/60 dark:border-ngo-dark-border/60 bg-light-surface dark:bg-ngo-dark-surface text-text-dark dark:text-text-light hover:bg-light-bg dark:hover:bg-ngo-dark-surface/80 flex items-center gap-2 min-h-[44px] cursor-pointer transition-all"
            >
              <span>
                {(() => {
                  const currentOpt = [
                    { id: 'all', labelEn: 'All Logs', labelNe: 'सबै आयोजनाहरू' },
                    { id: 'ongoing', labelEn: 'Ongoing Cases', labelNe: 'सञ्चालित अभियान' },
                    { id: 'completed', labelEn: 'Completed Hand-offs', labelNe: 'सम्पन्न आयोजनाहरू' }
                  ].find(opt => opt.id === statusFilter);
                  return currentOpt ? (locale === 'en' ? currentOpt.labelEn : currentOpt.labelNe) : '';
                })()}
              </span>
              <ChevronDown className={`w-4 h-4 text-primary-blue dark:text-sky-blue transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDropdownOpen && (
              <div className="absolute left-0 mt-1.5 w-72 bg-white dark:bg-ngo-dark-surface border border-light-border dark:border-ngo-dark-border shadow-xl z-50 animate-fade-in rounded-none">
                <div className="py-1">
                  {[
                    { id: 'all', labelEn: 'All Logs', labelNe: 'सबै आयोजनाहरू' },
                    { id: 'ongoing', labelEn: 'Ongoing Cases', labelNe: 'सञ्चालित अभियान' },
                    { id: 'completed', labelEn: 'Completed Hand-offs', labelNe: 'सम्पन्न आयोजनाहरू' }
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      onClick={() => {
                        setStatusFilter(btn.id as any);
                        setIsDropdownOpen(false);
                      }}
                      className={`
                        w-full text-left px-5 py-3 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-between cursor-pointer hover:bg-light-bg dark:hover:bg-deep-navy/40
                        ${statusFilter === btn.id
                          ? 'text-primary-blue dark:text-sky-blue bg-primary-blue/5 dark:bg-sky-blue/5 font-extrabold'
                          : 'text-text-muted dark:text-text-light-muted'
                        }
                      `}
                    >
                      <span>{locale === 'en' ? btn.labelEn : btn.labelNe}</span>
                      {statusFilter === btn.id && (
                        <Check className="w-3.5 h-3.5 text-primary-blue dark:text-sky-blue" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* PROJECTS DIRECTORY GRID */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((proj) => (
            <div
              key={proj.id}
              className="bg-light-bg dark:bg-ngo-dark-surface p-6 text-left flex flex-col justify-between h-full hover:shadow-md dark:hover:shadow-sky-blue/5 transition-all duration-300"
            >
              <div className="space-y-4">
                
                <div className="flex items-center justify-between border-b border-light-border/60 dark:border-ngo-dark-border/40 pb-2 text-[10px] font-mono leading-none font-bold">
                  <span className="text-[#D97706] dark:text-amber-400">
                    ✓ District: {proj.locationDistrict}
                  </span>
                  <span className="uppercase text-text-muted dark:text-text-light-muted">
                    {proj.status === 'completed' ? t.common.completed : t.common.ongoing}
                  </span>
                </div>

                <h2 className="text-lg md:text-xl font-serif font-bold text-deep-navy dark:text-text-light leading-snug">
                  {locale === 'en' ? proj.titleEn : proj.titleNe}
                </h2>

                <p className="text-xs text-text-muted dark:text-text-light-muted leading-relaxed line-clamp-3">
                  {locale === 'en' ? proj.summaryEn : proj.summaryNe}
                </p>

              </div>

              <div className="pt-6 mt-6 border-t border-light-border/40 dark:border-ngo-dark-border/20 flex items-center justify-between flex-wrap gap-4">
                <span className="text-[10px] font-bold text-text-muted dark:text-text-light-muted">
                  {locale === 'en' ? 'District wide intervention' : 'दुर्गम भौगोलिक क्षेत्र स्तर वर्गीकरण'}
                </span>
                <button
                  onClick={() => setSelectedSlug(proj.slug)}
                  className="px-4 py-2 bg-primary-blue text-white dark:bg-sky-blue dark:text-deep-navy hover:bg-deep-navy dark:hover:bg-white text-[11px] font-bold uppercase tracking-wider rounded-none transition-colors duration-150 flex items-center gap-1 cursor-pointer"
                >
                  <span>{t.common.view_project}</span>
                  <ArrowLeft className="w-3 h-3 rotate-180" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="p-12 text-center bg-light-surface dark:bg-ngo-dark-surface border border-light-border/40 dark:border-ngo-dark-border/20">
            <p className="text-xs font-mono text-text-muted dark:text-text-light-muted uppercase tracking-wider">
              No matching project logs found for the current configuration path.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
