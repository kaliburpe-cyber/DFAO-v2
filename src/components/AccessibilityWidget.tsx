/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Accessibility, 
  X, 
  Eye, 
  Type, 
  Zap, 
  Sparkles, 
  RefreshCw, 
  HelpCircle,
  EyeOff,
  UserPlus
} from 'lucide-react';
import { Locale } from '../types';

interface AccessibilityWidgetProps {
  locale: Locale;
}

export default function AccessibilityWidget({ locale }: AccessibilityWidgetProps) {
  // Panel open state
  const [isOpen, setIsOpen] = useState(false);

  // Individual accessibility states
  const [textSize, setTextSize] = useState<'default' | 'lg' | 'xl' | '2xl'>(() => {
    return (localStorage.getItem('dfao_a11y_text_size') as any) || 'default';
  });

  const [highContrast, setHighContrast] = useState(() => {
    return localStorage.getItem('dfao_a11y_high_contrast') === 'true';
  });

  const [dyslexiaFont, setDyslexiaFont] = useState(() => {
    return localStorage.getItem('dfao_a11y_dyslexia') === 'true';
  });

  const [monochrome, setMonochrome] = useState(() => {
    return localStorage.getItem('dfao_a11y_monochrome') === 'true';
  });

  const [reduceMotion, setReduceMotion] = useState(() => {
    return localStorage.getItem('dfao_a11y_reduce_motion') === 'true';
  });

  const [focusHelper, setFocusHelper] = useState(() => {
    return localStorage.getItem('dfao_a11y_focus_helper') === 'true';
  });

  // Apply visual settings to document.documentElement
  useEffect(() => {
    const html = document.documentElement;

    // Apply text size scale
    if (textSize === 'default') {
      html.removeAttribute('data-text-size');
    } else {
      html.setAttribute('data-text-size', textSize);
    }
    localStorage.setItem('dfao_a11y_text_size', textSize);
  }, [textSize]);

  useEffect(() => {
    const html = document.documentElement;

    // Apply High Contrast
    if (highContrast) {
      html.classList.add('contrast-high');
    } else {
      html.classList.remove('contrast-high');
    }
    localStorage.setItem('dfao_a11y_high_contrast', String(highContrast));
  }, [highContrast]);

  useEffect(() => {
    const html = document.documentElement;

    // Apply Dyslexia-Friendly Fonts
    if (dyslexiaFont) {
      html.setAttribute('data-dyslexia', 'true');
    } else {
      html.removeAttribute('data-dyslexia');
    }
    localStorage.setItem('dfao_a11y_dyslexia', String(dyslexiaFont));
  }, [dyslexiaFont]);

  useEffect(() => {
    const html = document.documentElement;

    // Apply Monochrome
    if (monochrome) {
      html.classList.add('monochrome');
    } else {
      html.classList.remove('monochrome');
    }
    localStorage.setItem('dfao_a11y_monochrome', String(monochrome));
  }, [monochrome]);

  useEffect(() => {
    const html = document.documentElement;

    // Apply Reduce Motion
    if (reduceMotion) {
      html.classList.add('reduce-motion');
    } else {
      html.classList.remove('reduce-motion');
    }
    localStorage.setItem('dfao_a11y_reduce_motion', String(reduceMotion));
  }, [reduceMotion]);

  useEffect(() => {
    const html = document.documentElement;

    // Apply Focus Helper
    if (focusHelper) {
      html.classList.add('focus-helper');
    } else {
      html.classList.remove('focus-helper');
    }
    localStorage.setItem('dfao_a11y_focus_helper', String(focusHelper));
  }, [focusHelper]);

  // Handle escape key to close accessibility menu for WCAG standards
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleReset = () => {
    setTextSize('default');
    setHighContrast(false);
    setDyslexiaFont(false);
    setMonochrome(false);
    setReduceMotion(false);
    setFocusHelper(false);
  };

  // Translations dictionary local helper
  const labels = {
    en: {
      btnTitle: 'Accessibility Hub',
      panelTitle: 'Accessibility Assistance Hub',
      panelSubtitle: 'Customize this portal to your navigation preferences. Conforms to WCAG 2.1 AA+ standards.',
      contrast: 'Visual Contrast & Filter',
      contrastDefault: 'Default Color',
      contrastHigh: 'Enhanced Contrast (AA/AAA)',
      monochrome: 'Monochromatic Feed (Grayscale)',
      fontSize: 'Adjustable Font Dimension',
      sizeDefault: 'Standard Size (100%)',
      sizeLg: 'Large Scaling (110%)',
      sizeXl: 'Extra Enlarged (120%)',
      size2xl: 'Double Magnify (130%)',
      readingCognitive: 'Reading & Cognitive Comfort',
      dyslexiaBtn: 'High Legibility Dyslexic Spec',
      motionControlTitle: 'Motion & Focus Assistance',
      reduceMotionBtn: 'Prevent Transitions & Motion',
      focusHelperBtn: 'Prominent Focus Highlight',
      focusHelperDesc: 'Highly visible borders around selected interactive elements when navigating with keyboard.',
      resetBtn: 'Restore Default Profiles',
      closeBtn: 'Close Panel'
    },
    ne: {
      btnTitle: 'पहुँच संवर्धन प्यानल',
      panelTitle: 'पहुँच र अनुकूलता नियन्त्रण केन्द्र',
      panelSubtitle: 'वेबसाइटको रङ, फन्ट आकार, र दृश्य प्रभावहरूलाई आफ्नो सहजता अनुरूप अनुकूलन गर्नुहोस् (WCAG २.१ प्रमाणित)।',
      contrast: 'कन्ट्रास्ट र रंग अनुकूलन',
      contrastDefault: 'साधारण रंग',
      contrastHigh: 'उच्च कन्ट्रास्ट मोड',
      monochrome: 'श्वेत-श्याम रंग (मलेनोक्रोम)',
      fontSize: 'फन्ट तथा अक्षरको चौडाई',
      sizeDefault: 'साधारण (१००%)',
      sizeLg: 'ठूलो (११०%)',
      sizeXl: 'थप ठूलो (१२०%)',
      size2xl: 'अति ठूलो (१३०%)',
      readingCognitive: 'पढाइ तथा संज्ञानात्मक सहजता',
      dyslexiaBtn: 'पढ्न सजिलो (डिस्लेक्सिया-मैत्री फन्ट)',
      motionControlTitle: 'गति तथा फोकस सहायक प्रणाली',
      reduceMotionBtn: 'गति/एनिमेशन रोक्नुहोस्',
      focusHelperBtn: 'स्पष्ट क्षेत्र फोकस हाइलाइट',
      focusHelperDesc: 'किबोर्ड ट्याब मार्फत नेभिगेट गर्दा सक्रिय बटन र लिङ्कमा बाक्लो सुन्तला रङको घेरा देखाउनुहोस्।',
      resetBtn: 'साधारण अवस्थामा फर्काउनुहोस्',
      closeBtn: 'प्यानल बन्द गर्नुहोस्'
    }
  }[locale];

  return (
    <>
      {/* Dynamic Access trigger icon (Floating Bottom-Left for high design balance) */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-label={labels.btnTitle}
          title={labels.btnTitle}
          className="
            flex items-center justify-center w-12 h-12 
            bg-amber-600 hover:bg-amber-700 text-white 
            rounded-full shadow-lg hover:shadow-xl btn-interactive
            focus:outline-none focus:ring-4 focus:ring-amber-300
            cursor-pointer
          "
          type="button"
        >
          <Accessibility className="w-6 h-6 animate-pulse" />
        </button>
      </div>

      {/* Accessible Modal Dialog Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-navy/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          title={labels.panelTitle}
        >
          {/* Backdrop click close */}
          <div 
            className="absolute inset-0 cursor-default" 
            onClick={() => setIsOpen(false)} 
          />

          {/* Dialog Container with centered scale-in spring animation */}
          <div className="relative w-full max-w-lg bg-light-surface dark:bg-ngo-dark-surface border border-light-border dark:border-ngo-dark-border text-text-dark dark:text-text-light p-6 md:p-8 rounded-none shadow-2xl overflow-y-auto max-h-[90vh] glass-strong text-left origin-center animate-[emil-scale-in_180ms_cubic-bezier(0.23,1,0.32,1)_forwards]">
            
            {/* Header */}
            <div className="flex items-start justify-between border-b border-light-border dark:border-ngo-dark-border pb-4 mb-6">
              <div>
                <h2 className="text-xl md:text-2xl font-serif font-bold text-deep-navy dark:text-text-light flex items-center gap-2">
                  <Accessibility className="w-6 h-6 text-amber-610" />
                  {labels.panelTitle}
                </h2>
                <p className="text-xs text-text-muted dark:text-text-light-muted mt-1 leading-relaxed">
                  {labels.panelSubtitle}
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 border border-light-border dark:border-ngo-dark-border hover:bg-light-bg dark:hover:bg-deep-navy text-text-muted dark:text-text-light-muted cursor-pointer focus:ring-2 focus:ring-amber-500 rounded-none shrink-0"
                aria-label={labels.closeBtn}
                type="button"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Accessibility Controls Form Area */}
            <div className="space-y-6">

              {/* SECTION 1: VISUAL CONTRAST & GRayscale */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-primary-blue dark:text-sky-blue flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" />
                  {labels.contrast}
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {/* High Contrast AA Toggle */}
                  <button
                    onClick={() => setHighContrast(!highContrast)}
                    className={`
                      w-full p-3 text-xs font-bold text-left uppercase tracking-wider border rounded-none flex items-center justify-between btn-interactive
                      ${highContrast 
                        ? 'bg-amber-600 border-amber-600 text-white' 
                        : 'bg-light-bg dark:bg-deep-navy/40 border-light-border dark:border-ngo-dark-border text-text-muted dark:text-text-light-muted hover:border-amber-600'
                      }
                    `}
                    type="button"
                  >
                    <span>{labels.contrastHigh}</span>
                    <span className="text-[10px] font-mono">{highContrast ? 'ON' : 'OFF'}</span>
                  </button>

                  {/* Monochrome Filter */}
                  <button
                    onClick={() => setMonochrome(!monochrome)}
                    className={`
                      w-full p-3 text-xs font-bold text-left uppercase tracking-wider border rounded-none flex items-center justify-between btn-interactive
                      ${monochrome 
                        ? 'bg-amber-600 border-amber-600 text-white' 
                        : 'bg-light-bg dark:bg-deep-navy/40 border-light-border dark:border-ngo-dark-border text-text-muted dark:text-text-light-muted hover:border-amber-600'
                      }
                    `}
                    type="button"
                  >
                    <span>{labels.monochrome}</span>
                    <span className="text-[10px] font-mono">{monochrome ? 'ON' : 'OFF'}</span>
                  </button>
                </div>
              </div>

              {/* SECTION 2: VARIABLE TEXT SIZE SCALING */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-primary-blue dark:text-sky-blue flex items-center gap-1.5">
                  <Type className="w-3.5 h-3.5" />
                  {labels.fontSize}
                </h3>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'default', label: labels.sizeDefault },
                    { id: 'lg', label: labels.sizeLg },
                    { id: 'xl', label: labels.sizeXl },
                    { id: '2xl', label: labels.size2xl }
                  ].map((sizeOpt) => (
                    <button
                      key={sizeOpt.id}
                      onClick={() => setTextSize(sizeOpt.id as any)}
                      className={`
                        p-3 text-xs font-bold text-center uppercase tracking-wider border rounded-none btn-interactive
                        ${textSize === sizeOpt.id 
                          ? 'bg-amber-600 border-amber-600 text-white' 
                          : 'bg-light-bg dark:bg-deep-navy/40 border-light-border dark:border-ngo-dark-border text-text-muted dark:text-text-light-muted hover:border-amber-600'
                        }
                      `}
                      type="button"
                    >
                      {sizeOpt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* SECTION 3: READING & COGNITIVE COMFORT */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-primary-blue dark:text-sky-blue flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5" />
                  {labels.readingCognitive}
                </h3>

                {/* Dyslexia Toggle */}
                <button
                  onClick={() => setDyslexiaFont(!dyslexiaFont)}
                  className={`
                    w-full p-3.5 text-xs font-bold text-left uppercase tracking-wider border rounded-none flex items-center justify-between btn-interactive
                    ${dyslexiaFont 
                      ? 'bg-amber-600 border-amber-600 text-white' 
                      : 'bg-light-bg dark:bg-deep-navy/40 border-light-border dark:border-ngo-dark-border text-text-muted dark:text-text-light-muted hover:border-amber-600'
                    }
                  `}
                  type="button"
                >
                  <span>{labels.dyslexiaBtn}</span>
                  <span className="text-[10px] font-mono">{dyslexiaFont ? 'ON' : 'OFF'}</span>
                </button>
              </div>

              {/* SECTION 4: MOTION & KEYBOARD FOCUS TRACKER */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-primary-blue dark:text-sky-blue flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  {labels.motionControlTitle}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {/* Reduce Motion */}
                  <button
                    onClick={() => setReduceMotion(!reduceMotion)}
                    className={`
                      w-full p-3 text-xs font-bold text-left uppercase tracking-wider border rounded-none flex items-center justify-between btn-interactive
                      ${reduceMotion 
                        ? 'bg-amber-600 border-amber-600 text-white' 
                        : 'bg-light-bg dark:bg-deep-navy/40 border-light-border dark:border-ngo-dark-border text-text-muted dark:text-text-light-muted hover:border-amber-600'
                      }
                    `}
                    type="button"
                  >
                    <span>{labels.reduceMotionBtn}</span>
                    <span className="text-[10px] font-mono">{reduceMotion ? 'ON' : 'OFF'}</span>
                  </button>

                  {/* Focus Helper Outline */}
                  <button
                    onClick={() => setFocusHelper(!focusHelper)}
                    className={`
                      w-full p-3 text-xs font-bold text-left uppercase tracking-wider border rounded-none flex items-center justify-between btn-interactive
                      ${focusHelper 
                        ? 'bg-amber-600 border-amber-600 text-white' 
                        : 'bg-light-bg dark:bg-deep-navy/40 border-light-border dark:border-ngo-dark-border text-text-muted dark:text-text-light-muted hover:border-amber-600'
                      }
                    `}
                    type="button"
                  >
                    <span>{labels.focusHelperBtn}</span>
                    <span className="text-[10px] font-mono">{focusHelper ? 'ON' : 'OFF'}</span>
                  </button>
                </div>

                <p className="text-[10px] text-text-muted dark:text-text-light-muted leading-relaxed italic block mt-1.5">
                  * {labels.focusHelperDesc}
                </p>
              </div>

            </div>

            {/* Actions Footer */}
            <div className="flex items-center gap-3 border-t border-light-border dark:border-ngo-dark-border pt-6 mt-8">
              <button
                onClick={handleReset}
                className="
                  flex items-center gap-1.5 px-4 py-2.5 
                  border border-light-border dark:border-ngo-dark-border hover:bg-light-bg dark:hover:bg-deep-navy
                  text-xs font-bold uppercase tracking-wider rounded-none btn-interactive cursor-pointer
                "
                type="button"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{labels.resetBtn}</span>
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="
                  flex-grow py-2.5 px-4 bg-primary-blue hover:bg-deep-navy text-white dark:bg-sky-blue dark:text-deep-navy dark:hover:bg-white
                  text-xs font-bold uppercase tracking-wider rounded-none text-center btn-interactive cursor-pointer
                "
                type="button"
              >
                {labels.closeBtn}
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
