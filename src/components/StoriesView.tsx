/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Quote, ArrowLeft, Calendar, MapPin, Sparkles, BookOpen, ChevronDown, Check } from 'lucide-react';
import { Story, Locale } from '../types';
import { TRANSLATIONS } from '../data';
import YouTubeEmbed from './YouTubeEmbed';

interface StoriesViewProps {
  locale: Locale;
  stories: Story[];
  selectedSlug: string;
  setSelectedSlug: (slug: string) => void;
}

export default function StoriesView({
  locale,
  stories,
  selectedSlug,
  setSelectedSlug
}: StoriesViewProps) {
  const t = TRANSLATIONS[locale];

  const [activeCategory, setActiveCategory] = useState<'all' | 'Employment' | 'Education'>('all');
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

  const filtered = stories.filter((story) => {
    if (activeCategory === 'all') return true;
    return story.category === activeCategory;
  });

  useEffect(() => {
    if (selectedSlug) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedSlug]);

  const currentStory = stories.find((s) => s.slug === selectedSlug);

  if (currentStory) {
    return (
      <div className="relative min-h-screen text-left pt-6 pb-20 bg-light-surface dark:bg-deep-navy text-text-dark dark:text-text-light transition-colors duration-250 animate-fade-in">
        <div className="max-w-[768px] mx-auto px-4 mt-6">
          
          {/* Back btn */}
          <button
            onClick={() => setSelectedSlug('')}
            className="inline-flex items-center gap-2 mb-6 text-xs font-bold uppercase tracking-wider text-primary-blue dark:text-sky-blue hover:opacity-80 cursor-pointer px-4 py-2 bg-light-bg dark:bg-ngo-dark-surface border border-light-border/40 dark:border-ngo-dark-border/40 rounded-none transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.common.back}</span>
          </button>

          {/* Core Story Header */}
          <div className="mb-8 border-b border-light-border/60 dark:border-ngo-dark-border/40 pb-6 text-left">
            <span className="inline-block px-2 py-0.5 bg-primary-blue/5 dark:bg-sky-blue/5 text-primary-blue dark:text-sky-blue border border-primary-blue/25 dark:border-sky-blue/25 text-[10px] font-mono font-bold uppercase tracking-wider mb-3 font-sans">
              Case Study Category: {currentStory.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight mb-4 text-deep-navy dark:text-text-light leading-tight">
              {locale === 'en' ? currentStory.titleEn : currentStory.titleNe}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-text-muted dark:text-text-light-muted font-mono uppercase">
              <span>
                <strong>Subject Profile:</strong> {currentStory.subjectName}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 font-sans font-bold">
                <MapPin className="w-3.5 h-3.5 text-primary-blue dark:text-sky-blue" />
                {currentStory.location}
              </span>
            </div>
          </div>

          {/* Photographic Portrait Frame (No borders, pure focus on portrait) */}
          <div className="aspect-[4/3] overflow-hidden bg-light-bg dark:bg-ngo-dark-surface mb-10">
            <img
              src={currentStory.featuredImage}
              alt={locale === 'en' ? currentStory.subjectName : currentStory.subjectName}
              className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>

          {/* Editorial Long-Form Typography structure */}
          <article className="max-w-[65ch] mx-auto text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed space-y-6">
            
            <div className="border-l-4 border-primary-blue dark:border-sky-blue pl-4 py-3 italic font-serif text-deep-navy dark:text-text-light my-6 bg-light-bg dark:bg-ngo-dark-surface/40">
              <Quote className="w-5 h-5 text-primary-blue/30 dark:text-sky-blue/30 mb-1" />
              "{locale === 'en' ? currentStory.excerptEn : currentStory.excerptNe}"
            </div>

            <p className="whitespace-pre-line leading-relaxed text-slate-700 dark:text-slate-300 font-sans">
              {locale === 'en' ? currentStory.bodyEn : currentStory.bodyNe}
            </p>

            {/* Optional video transcript */}
            {currentStory.videoUrl && (
              <div className="mt-12 border-t border-light-border/40 dark:border-ngo-dark-border/20 pt-8 text-left">
                <h3 className="text-sm font-bold uppercase tracking-wider text-deep-navy dark:text-text-light mb-4 flex items-center gap-2 font-serif">
                  <BookOpen className="w-4 h-4 text-primary-blue dark:text-sky-blue" />
                  <span>{locale === 'en' ? 'Documentary Lens Video' : 'वृत्तचित्र भिडियो सामग्री'}</span>
                </h3>
                {/* Embed video */}
                <YouTubeEmbed videoId="Youtubemp4" title={currentStory.subjectName} />
              </div>
            )}
          </article>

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
            {locale === 'en' ? 'Stories of Livelihood & Access' : 'आत्मनिर्भरता र पैरवीका जिवन्त कथाहरू'}
          </h1>
          <div className="h-[3px] w-12 bg-primary-blue dark:bg-sky-blue mt-4"></div>
        </div>
      </div>

      {/* FILTER BUTTONS ROW - Floating style replaced with elegant dropdown */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 mb-8 z-30 relative" ref={dropdownRef}>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-text-muted dark:text-text-light-muted">
            {locale === 'en' ? 'Story Subject Area:' : 'कथा विषय क्षेत्र:'}
          </span>
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-none border border-light-border/60 dark:border-ngo-dark-border/60 bg-light-surface dark:bg-ngo-dark-surface text-text-dark dark:text-text-light hover:bg-light-bg dark:hover:bg-ngo-dark-surface/80 flex items-center gap-2 min-h-[44px] cursor-pointer transition-all"
            >
              <span>
                {(() => {
                  const currentOpt = [
                    { id: 'all', labelEn: 'All Testimonies', labelNe: 'सबै अभिलेख कथाहरू' },
                    { id: 'Employment', labelEn: 'Employment Success', labelNe: 'आर्थिक सबलीकरण' },
                    { id: 'Education', labelEn: 'Academic Inclusions', labelNe: 'बौद्धिक तथा सामाजिक पहुँच' }
                  ].find(opt => opt.id === activeCategory);
                  return currentOpt ? (locale === 'en' ? currentOpt.labelEn : currentOpt.labelNe) : '';
                })()}
              </span>
              <ChevronDown className={`w-4 h-4 text-primary-blue dark:text-sky-blue transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDropdownOpen && (
              <div className="absolute left-0 mt-1.5 w-72 bg-white dark:bg-ngo-dark-surface border border-light-border dark:border-ngo-dark-border shadow-xl z-50 animate-fade-in rounded-none">
                <div className="py-1">
                  {[
                    { id: 'all', labelEn: 'All Testimonies', labelNe: 'सबै अभिलेख कथाहरू' },
                    { id: 'Employment', labelEn: 'Employment Success', labelNe: 'आर्थिक सबलीकरण' },
                    { id: 'Education', labelEn: 'Academic Inclusions', labelNe: 'बौद्धिक तथा सामाजिक पहुँच' }
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      onClick={() => {
                        setActiveCategory(btn.id as any);
                        setIsDropdownOpen(false);
                      }}
                      className={`
                        w-full text-left px-5 py-3 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-between cursor-pointer hover:bg-light-bg dark:hover:bg-deep-navy/40
                        ${activeCategory === btn.id
                          ? 'text-primary-blue dark:text-sky-blue bg-primary-blue/5 dark:bg-sky-blue/5 font-extrabold'
                          : 'text-text-muted dark:text-text-light-muted'
                        }
                      `}
                    >
                      <span>{locale === 'en' ? btn.labelEn : btn.labelNe}</span>
                      {activeCategory === btn.id && (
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

      {/* CARDS LIST DIRECTORY */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filtered.map((st) => (
            <div
              key={st.id}
              className="bg-light-bg dark:bg-ngo-dark-surface p-6 text-left flex flex-col justify-between h-full hover:shadow-md dark:hover:shadow-sky-blue/5 transition-all duration-300"
            >
              <div className="space-y-4">
                
                {/* Coordinates header labels */}
                <div className="flex items-center justify-between border-b border-light-border/40 dark:border-ngo-dark-border/20 pb-2 text-[10px] font-mono leading-none font-bold">
                  <span className="text-[#D97706] dark:text-amber-400">
                    ✓ Verified Testimony
                  </span>
                  <span className="uppercase text-text-muted dark:text-text-light-muted">
                    {st.category}
                  </span>
                </div>

                <div className="aspect-[16/9] w-full bg-light-surface dark:bg-deep-navy/40 overflow-hidden">
                  <img
                    src={st.featuredImage}
                    alt={st.subjectName}
                    className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>

                <h2 className="text-xl font-serif font-bold text-deep-navy dark:text-text-light leading-snug">
                  {locale === 'en' ? st.titleEn : st.titleNe}
                </h2>

                <p className="text-xs text-text-muted dark:text-text-light-muted leading-relaxed line-clamp-3">
                  {locale === 'en' ? st.excerptEn : st.excerptNe}
                </p>

              </div>

              <div className="pt-6 mt-6 border-t border-light-border/40 dark:border-ngo-dark-border/20 flex items-center justify-between flex-wrap gap-4">
                <span className="text-[10px] font-mono uppercase font-bold text-text-muted dark:text-text-light-muted">
                  Subject Name: {st.subjectName}
                </span>
                <button
                  onClick={() => setSelectedSlug(st.slug)}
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
              No matching success case histories registered for the criteria.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
