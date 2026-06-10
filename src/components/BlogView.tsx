/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Search, Calendar, User, ArrowLeft, Tag, BookOpen, Clock, ChevronDown, Check } from 'lucide-react';
import { Post, Locale } from '../types';
import { TRANSLATIONS } from '../data';

interface BlogViewProps {
  locale: Locale;
  posts: Post[];
  selectedSlug: string;
  setSelectedSlug: (slug: string) => void;
}

export default function BlogView({
  locale,
  posts,
  selectedSlug,
  setSelectedSlug
}: BlogViewProps) {
  const t = TRANSLATIONS[locale];

  // Search/Filter indexes
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'Advocacy' | 'Education'>('all');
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

  const filtered = posts.filter((p) => {
    const matchesSearch =
      p.titleEn.toLowerCase().includes(search.toLowerCase()) ||
      p.titleNe.includes(search) ||
      p.excerptEn.toLowerCase().includes(search.toLowerCase()) ||
      p.excerptNe.includes(search);

    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  useEffect(() => {
    if (selectedSlug) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedSlug]);

  const currentPost = posts.find((p) => p.slug === selectedSlug);

  if (currentPost) {
    return (
      <div className="relative min-h-screen text-left pt-6 pb-20 bg-light-surface dark:bg-deep-navy text-text-dark dark:text-text-light transition-colors duration-250 animate-fade-in font-sans">
        <div className="max-w-[768px] mx-auto px-4 mt-6">
          
          {/* Back btn */}
          <button
            onClick={() => setSelectedSlug('')}
            className="inline-flex items-center gap-2 mb-6 text-xs font-bold uppercase tracking-wider text-primary-blue dark:text-sky-blue hover:opacity-80 cursor-pointer px-4 py-2 bg-light-bg dark:bg-ngo-dark-surface border border-light-border/40 dark:border-ngo-dark-border/40 rounded-none transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.common.back}</span>
          </button>

          {/* Article Meta Header */}
          <div className="mb-6 border-b border-light-border/60 dark:border-ngo-dark-border/40 pb-6 text-left">
            <span className="inline-block px-2 py-0.5 bg-primary-blue/5 dark:bg-sky-blue/5 text-primary-blue dark:text-sky-blue border border-primary-blue/25 dark:border-sky-blue/25 text-[10px] font-mono font-bold uppercase tracking-wider mb-3">
              Article Category: {currentPost.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight mb-4 text-deep-navy dark:text-text-light leading-tight">
              {locale === 'en' ? currentPost.titleEn : currentPost.titleNe}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-text-muted dark:text-text-light-muted font-mono uppercase">
              <span className="flex items-center gap-1 font-sans font-bold">
                <Calendar className="w-3.5 h-3.5 text-primary-blue dark:text-sky-blue" />
                {currentPost.publishedAt}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 font-sans font-bold">
                <User className="w-3.5 h-3.5 text-primary-blue dark:text-sky-blue" />
                <span>By: {currentPost.author}</span>
              </span>
            </div>
          </div>

          {/* Photographic cover banner - borderless */}
          <div className="aspect-video overflow-hidden bg-light-bg dark:bg-ngo-dark-surface mb-10">
            <img
              src={currentPost.featuredImage}
              alt=""
              className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>

          {/* Editorial article text flow */}
          <article className="max-w-[65ch] mx-auto text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed space-y-6">
            
            <div className="border-l-4 border-primary-blue dark:border-sky-blue pl-4 py-3 italic font-serif text-deep-navy dark:text-text-light my-6 bg-light-bg dark:bg-ngo-dark-surface/40">
              "{locale === 'en' ? currentPost.excerptEn : currentPost.excerptNe}"
            </div>

            <p className="whitespace-pre-line text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
              {locale === 'en' ? currentPost.bodyEn : currentPost.bodyNe}
            </p>

            {currentPost.tags && currentPost.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-8 border-t border-light-border/40 dark:border-ngo-dark-border/20 mt-10">
                {currentPost.tags.map((tag, i) => (
                  <span key={i} className="inline-flex items-center gap-1 px-3 py-1 bg-light-bg dark:bg-deep-navy/30 border border-light-border/40 dark:border-ngo-dark-border/20 text-text-muted dark:text-text-light-muted text-[10px] font-mono uppercase font-semibold">
                    <Tag className="w-3 h-3 text-primary-blue dark:text-sky-blue" />
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>

        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen text-left pt-6 pb-20 bg-light-surface dark:bg-deep-navy text-text-dark dark:text-text-light transition-colors duration-250 animate-fade-in font-sans">
      
      {/* SECTION HEADER - Elegant minimalist flow */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 mt-6 mb-8">
        <div className="text-left relative pb-6 border-b border-light-border/60 dark:border-ngo-dark-border/40">
          <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-deep-navy dark:text-text-light leading-none">
            {locale === 'en' ? 'Advocacy Journal & Media' : 'आधिकारिक समाचार, लेख र गतिविधि दस्तावेज'}
          </h1>
          <div className="h-[3px] w-12 bg-primary-blue dark:bg-sky-blue mt-4"></div>
        </div>
      </div>

      {/* FILTER BUTTONS & SEARCH BAR ROW - Float design without outline boxing */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 mb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Categories select pills list replaced with custom dropdown */}
          <div className="flex items-center gap-3 w-full md:w-auto z-30 relative" ref={dropdownRef}>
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
                    const currentOpt = [
                      { id: 'all', labelEn: 'All Documents', labelNe: 'सबै बुलेटिन' },
                      { id: 'Advocacy', labelEn: 'Advocacy Policy', labelNe: 'पैरवी र नीति' },
                      { id: 'Education', labelEn: 'Bilingual Education', labelNe: 'समावेशी शिक्षा' }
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
                      { id: 'all', labelEn: 'All Documents', labelNe: 'सबै बुलेटिन' },
                      { id: 'Advocacy', labelEn: 'Advocacy Policy', labelNe: 'पैरवी र नीति' },
                      { id: 'Education', labelEn: 'Bilingual Education', labelNe: 'समावेशी शिक्षा' }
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

          <div className="relative w-full md:w-80">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder={locale === 'en' ? 'Search journal logs...' : 'खोज्नुहोस्...'}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-light-bg dark:bg-ngo-dark-surface border border-light-border/60 dark:border-ngo-dark-border/60 rounded-none text-xs md:text-sm text-text-dark dark:text-text-light focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue"
            />
          </div>

        </div>
      </div>

      {/* JOURNAL DIRECTORY LINES */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-light-bg dark:bg-ngo-dark-surface p-6 text-left flex flex-col justify-between h-full hover:shadow-md dark:hover:shadow-sky-blue/5 transition-all duration-300 animate-fade-in"
            >
              <div className="space-y-4">
                
                <div className="flex items-center justify-between border-b border-light-border/40 dark:border-ngo-dark-border/20 pb-2 text-[10px] font-mono leading-none font-bold">
                  <span className="text-[#D97706] dark:text-amber-400">
                    {item.publishedAt}
                  </span>
                  <span className="uppercase text-text-muted dark:text-text-light-muted">
                    {item.category}
                  </span>
                </div>

                <div className="aspect-[16/9] w-full bg-light-surface dark:bg-deep-navy/40 overflow-hidden">
                  <img
                    src={item.featuredImage}
                    alt=""
                    className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>

                <h2 className="text-xl font-serif font-bold text-deep-navy dark:text-text-light leading-snug">
                  {locale === 'en' ? item.titleEn : item.titleNe}
                </h2>

                <p className="text-xs text-text-muted dark:text-text-light-muted leading-relaxed line-clamp-3 font-sans">
                  {locale === 'en' ? item.excerptEn : item.excerptNe}
                </p>

              </div>

              <div className="pt-6 mt-6 border-t border-light-border/40 dark:border-ngo-dark-border/20 flex items-center justify-between flex-wrap gap-4">
                <span className="text-[10px] font-mono uppercase font-bold text-text-muted dark:text-text-light-muted">
                  Author: {item.author}
                </span>
                <button
                  onClick={() => setSelectedSlug(item.slug)}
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
              No matching journal entries catalogued.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
