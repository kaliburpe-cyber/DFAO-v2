/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Image, Camera, User, Calendar, Tag, Layers, ChevronDown, Check } from 'lucide-react';
import { GalleryItem, Locale } from '../types';
import { TRANSLATIONS } from '../data';
import Lightbox from './Lightbox';

interface GalleryViewProps {
  locale: Locale;
  gallery: GalleryItem[];
}

export default function GalleryView({ locale, gallery }: GalleryViewProps) {
  const t = TRANSLATIONS[locale];

  // Gallery view states
  const [activeCategory, setActiveCategory] = useState<'all' | 'Workshops' | 'Training' | 'Awareness' | 'Community'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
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

  const categories = [
    { id: 'all', labelEn: 'All Albums', labelNe: 'सबै एल्बमहरू' },
    { id: 'Workshops', labelEn: 'Workshops', labelNe: 'गोष्ठीहरू' },
    { id: 'Training', labelEn: 'Skill Training', labelNe: 'सीप विकास तालिम' },
    { id: 'Awareness', labelEn: 'Public Awareness', labelNe: 'जनचेतना कार्यक्रम' },
    { id: 'Community', labelEn: 'Community Assembly', labelNe: 'सामुदायिक भेटघाट' }
  ];

  const filtered = gallery.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const handlePrev = () => {
    if (lightboxIndex !== null && lightboxIndex > 0) {
      setLightboxIndex(lightboxIndex - 1);
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null && lightboxIndex < filtered.length - 1) {
      setLightboxIndex(lightboxIndex + 1);
    }
  };

  return (
    <div className="relative min-h-screen text-left pt-6 pb-20 bg-light-surface dark:bg-deep-navy text-text-dark dark:text-text-light transition-colors duration-250 animate-fade-in font-sans">
      
      {/* SECTION HEADER - Elegant minimalist flow */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 mt-6 mb-8">
        <div className="text-left relative pb-6 border-b border-light-border/60 dark:border-ngo-dark-border/40">
          <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-deep-navy dark:text-text-light leading-none">
            {locale === 'en' ? 'Transparencies & Photo Archives' : 'स्थलगत गतिविधि तस्वीर सङ्ग्रह'}
          </h1>
          <div className="h-[3px] w-12 bg-primary-blue dark:bg-sky-blue mt-4"></div>
        </div>
      </div>

      {/* FILTER BUTTONS ROW - Floating style replaced with elegant dropdown */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 mb-8 z-30 relative" ref={dropdownRef}>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-text-muted dark:text-text-light-muted">
            {locale === 'en' ? 'Photo Album Category:' : 'तस्वीर एल्बम कोटी:'}
          </span>
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-none border border-light-border/60 dark:border-ngo-dark-border/60 bg-light-surface dark:bg-ngo-dark-surface text-text-dark dark:text-text-light hover:bg-light-bg dark:hover:bg-ngo-dark-surface/80 flex items-center gap-2 min-h-[44px] cursor-pointer transition-all"
            >
              <span>
                {(() => {
                  const currentOpt = categories.find(opt => opt.id === activeCategory);
                  return currentOpt ? (locale === 'en' ? currentOpt.labelEn : currentOpt.labelNe) : '';
                })()}
              </span>
              <ChevronDown className={`w-4 h-4 text-primary-blue dark:text-sky-blue transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDropdownOpen && (
              <div className="absolute left-0 mt-1.5 w-72 bg-white dark:bg-ngo-dark-surface border border-light-border dark:border-ngo-dark-border shadow-xl z-50 animate-fade-in rounded-none">
                <div className="py-1">
                  {categories.map((btn) => (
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

      {/* MASONRY STREAM ARCHIVE - Clean borderless image elements */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 font-sans">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              className="break-inside-avoid relative overflow-hidden group cursor-pointer bg-light-bg dark:bg-ngo-dark-surface p-4 hover:shadow-md transition-all duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={locale === 'en' ? item.altTextEn : item.altTextNe}
                  loading="lazy"
                  className="w-full h-auto object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>

              {/* Fine Editorial Caption */}
              <div className="pt-4 pb-1 text-left">
                <span className="text-[9px] font-mono font-bold text-primary-blue dark:text-sky-blue uppercase tracking-wider block mb-1">
                  Album Category: {item.category}
                </span>
                <p className="text-sm font-bold text-deep-navy dark:text-text-light font-serif">
                  {locale === 'en' ? item.captionEn : item.captionNe}
                </p>
                <div className="mt-2 text-[10px] text-text-muted dark:text-text-light-muted font-mono uppercase flex items-center gap-2">
                  <span>Photographer: {item.photographer}</span>
                  <span>•</span>
                  <span>{item.dateTaken}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ACCESSIBLE DETAILED LIGHTBOX ATTACHMENT */}
      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <Lightbox
          item={filtered[lightboxIndex]}
          locale={locale}
          onClose={() => setLightboxIndex(null)}
          onPrev={lightboxIndex > 0 ? handlePrev : undefined}
          onNext={lightboxIndex < filtered.length - 1 ? handleNext : undefined}
        />
      )}
    </div>
  );
}
