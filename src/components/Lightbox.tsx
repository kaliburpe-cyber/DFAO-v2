/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, User, Calendar, Tag } from 'lucide-react';
import { GalleryItem, Locale } from '../types';

interface LightboxProps {
  item: GalleryItem;
  locale: Locale;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export default function Lightbox({ item, locale, onClose, onPrev, onNext }: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Focus close button on mount
    closeButtonRef.current?.focus();

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    // Keyboard handlers
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={locale === 'en' ? `Photo detail: ${item.captionEn}` : `फोटो विवरण: ${item.captionNe}`}
      className="fixed inset-0 z-[100] flex flex-col md:flex-row bg-[#0F172A]/98 backdrop-blur-sm transition-all duration-300 animate-fade-in"
    >
      {/* Visual Workspace Area (Image Viewer) */}
      <div className="relative flex-1 flex items-center justify-center p-4">
        {/* Navigation buttons */}
        {onPrev && (
          <button
            onClick={onPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all focus:ring-2 focus:ring-[#3B4CCA] btn-interactive"
            aria-label={locale === 'en' ? 'Previous image' : 'अघिल्लो फोटो'}
            type="button"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <img
          src={item.imageUrl}
          alt={locale === 'en' ? item.altTextEn : item.altTextNe}
          className="max-h-[75vh] md:max-h-[90vh] max-w-full object-contain rounded shadow-xl border border-white/10"
        />

        {onNext && (
          <button
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all focus:ring-2 focus:ring-[#3B4CCA] btn-interactive"
            aria-label={locale === 'en' ? 'Next image' : 'अर्को फोटो'}
            type="button"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Meta Panel Area */}
      <div className="w-full md:w-[400px] bg-[#0F172A] border-t md:border-t-0 md:border-l border-white/10 p-6 md:p-8 flex flex-col justify-between text-white overflow-y-auto">
        <div>
          <div className="flex items-center justify-between mb-6">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-[#D97706] text-[#0F172A]">
              {item.category}
            </span>
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-all focus:ring-2 focus:ring-[#3B4CCA] btn-interactive"
              aria-label={locale === 'en' ? 'Close details' : 'विवरण बन्द गर्नुहोस्'}
              type="button"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <h2 className="text-xl font-bold leading-tight mb-4">
            {locale === 'en' ? item.captionEn : item.captionNe}
          </h2>

          <div className="space-y-4 border-t border-white/10 pt-4 text-sm text-[#94A3B8]">
            {item.photographer && (
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#D97706]" />
                <span>
                  <strong>{locale === 'en' ? 'Photographer:' : 'फोटोग्राफर:'}</strong> {item.photographer}
                </span>
              </div>
            )}
            {item.dateTaken && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#D97706]" />
                <span>
                  <strong>{locale === 'en' ? 'Date Taken:' : 'खिचिएको मिति:'}</strong> {item.dateTaken}
                </span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-[#D97706]" />
              <span>
                <strong>{locale === 'en' ? 'Alt text (Accessibility):' : 'पहुँच चित्र विवरण:'}</strong>{' '}
                {locale === 'en' ? item.altTextEn : item.altTextNe}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-white/5 text-xs text-[#64748B]">
          {locale === 'en'
            ? 'Swipe or use Left/Right arrow keys. Press Escape to close.'
            : 'दायाँ बायाँ कुद्न तीर कुञ्जीहरू वा स्वाइप गर्नुहोस्। बन्द गर्न Escape थिच्नुहोस्।'}
        </div>
      </div>
    </div>
  );
}
