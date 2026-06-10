/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, Sparkles, ShieldCheck, HelpCircle, ArrowRight, DollarSign, CheckCircle } from 'lucide-react';
import { Locale } from '../types';
import { TRANSLATIONS } from '../data';

interface DonateViewProps {
  locale: Locale;
}

export default function DonateView({ locale }: DonateViewProps) {
  const t = TRANSLATIONS[locale];

  // Preset state
  const [selectedPreset, setSelectedPreset] = useState<number | 'custom'>(1000);
  const [customAmount, setCustomAmount] = useState('');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);

  // Preset explanations
  const presets = [
    { value: 500, labelEn: 'NPR 500 covers bilingual learning slates for a hearing or visually-impaired child.', labelNe: 'रु ५०० ले बहिरा तथा दृष्टिविहीन बालबालिकाहरूका लागि पाठ्य र सांकेतिक सामग्री जोहो गर्छ।' },
    { value: 1000, labelEn: 'NPR 1,000 supports hand-lever modifications for adaptive sewing machines.', labelNe: 'रु १,००० ले शारीरिक अपाङ्गता भएका महिलाहरूका लागि अनुकूलित सिलाई मेसिन आवश्यक परिमार्जन गर्छ।' },
    { value: 2500, labelEn: 'NPR 2,500 sponsors a week of sign-language primary school teaching materials.', labelNe: 'रु २,५०० ले एक हप्ताका लागि समावेशी प्राथमिक विद्यालयको सांकेतिक शिक्षण सिकाइ सामग्री पुर्‍याउँछ।' },
    { value: 5000, labelEn: 'NPR 5,000 sponsors durable custom terrain active wheelchair and physical adjustments.', labelNe: 'रु ५,००० ले दुर्गम बालबालिकालाई विशेष पहाडी अडानयुक्त ह्विलचियर र फिजियोथेरापीमा मद्दत गर्दछ।' }
  ];

  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setCompleted(true);
    }, 1200);
  };

  const getAmountToDisplay = () => {
    if (selectedPreset === 'custom') {
      return customAmount ? Number(customAmount) : 0;
    }
    return selectedPreset;
  };

  return (
    <div className="relative min-h-screen text-left pt-12 pb-20 bg-light-surface dark:bg-deep-navy text-text-dark dark:text-text-light transition-colors duration-250 animate-fade-in">
      
      {/* SECTION HEADER: HIGH-TRUST JOURNALISTIC TOP AREA */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 mt-6 mb-10">
        <div className="border border-light-border dark:border-ngo-dark-border bg-light-surface dark:bg-ngo-dark-surface p-6 md:p-10 text-left relative">
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-deep-navy dark:text-text-light leading-tight">
            {locale === 'en' ? 'Support Universal Access & Livelihoods' : 'सबल र पहुँचयोग्य समाजका लागि सहयोग कार्यक्रम'}
          </h1>

        </div>
      </div>

      {/* CORE DONATION BLOCK */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Preset explanations and verified channels (7/12) */}
        <div className="lg:col-span-7 space-y-8 text-left">
          
          <div>
            <h2 className="text-xl font-serif font-bold text-deep-navy dark:text-text-light mb-4">
              {locale === 'en' ? 'How Your Support Transforms Lives' : 'सहयोग रकमको पारदर्शी खर्च वर्गीकरण'}
            </h2>
            <p className="text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed mb-6">
              {locale === 'en'
                ? 'We operate without intermediaries. Choose one of our core, audited assistance targets below to see how your contribution is spent.'
                : 'हामी प्रत्यक्ष रूपमा फिल्ड स्तरमा रहेर काम गर्दछौं। आफूले सहयोग गर्न चाहेको क्षेत्रको विवरण र लक्ष्य तल हेर्नुहोस्।'}
            </p>

            {/* Pristine List of Preset Actions */}
            <div className="space-y-4">
              {presets.map((pre) => (
                <button
                  key={pre.value}
                  onClick={() => {
                    setSelectedPreset(pre.value);
                    setCustomAmount('');
                  }}
                  className={`
                    w-full p-5 border text-left flex items-start gap-4 transition-all cursor-pointer rounded-none min-h-[44px] btn-interactive
                    ${selectedPreset === pre.value
                      ? 'bg-light-bg dark:bg-ngo-dark-surface border-primary-blue dark:border-sky-blue'
                      : 'bg-light-surface dark:bg-ngo-dark-surface/30 border-light-border dark:border-ngo-dark-border/40 hover:border-light-border'
                    }
                  `}
                >
                  <div className={`w-12 h-12 flex items-center justify-center font-mono font-bold text-xs shrink-0 rounded-none border ${
                    selectedPreset === pre.value 
                      ? 'bg-primary-blue text-white border-primary-blue dark:bg-sky-blue dark:text-deep-navy dark:border-sky-blue' 
                      : 'bg-light-bg dark:bg-deep-navy/40 text-text-muted dark:text-text-light-muted border-light-border dark:border-ngo-dark-border'
                  }`}>
                    रु {pre.value}
                  </div>
                  <div>
                    <h3 className="font-bold text-deep-navy dark:text-text-light text-sm">
                      NPR {pre.value.toLocaleString()} {locale === 'en' ? 'Allocation' : 'बराबरको मद्दत'}
                    </h3>
                    <p className="text-xs text-text-muted dark:text-text-light-muted leading-relaxed mt-1">
                      {locale === 'en' ? pre.labelEn : pre.labelNe}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Secure Bank Ledger Coordinates (High-trust, government institutional style) */}
          <div className="border border-light-border dark:border-ngo-dark-border bg-light-surface dark:bg-ngo-dark-surface p-6 md:p-8">
            <h3 className="text-sm font-bold text-deep-navy dark:text-text-light border-b border-light-border dark:border-ngo-dark-border pb-3 mb-5 uppercase tracking-wider font-mono">
              🔒 OFFICIAL BANK TRANSFER CHANNELS
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs md:text-sm text-text-muted dark:text-text-light-muted">
              
              <div className="space-y-1.5">
                <strong className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#5B6B7A] dark:text-[#94A3B8]">
                  OFFICIAL ACCOUNT HOLDER NAME
                </strong>
                <p className="font-bold text-text-dark dark:text-text-light font-serif">
                  DISABLED FREEDOM ADVOCACY ASSOCIATION
                </p>
              </div>

              <div className="space-y-1.5">
                <strong className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#5B6B7A] dark:text-[#94A3B8]">
                  BANK NAME & BANKING PARTNER
                </strong>
                <p className="font-bold text-text-dark dark:text-text-light">Muktinath Bikas Bank Ltd</p>
              </div>

              <div className="space-y-1.5 border-t border-light-border dark:border-ngo-dark-border/40 pt-4">
                <strong className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#5B6B7A] dark:text-[#94A3B8]">
                  CURRENT ACCOUNT AC/NO
                </strong>
                <p className="font-bold text-text-dark dark:text-text-light font-mono">0048226040101</p>
              </div>

              <div className="space-y-1.5 border-t border-light-border dark:border-ngo-dark-border/40 pt-4">
                <strong className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#5B6B7A] dark:text-[#94A3B8]">
                  SWIFT CODE (FOREIGN TRANSFERS)
                </strong>
                <p className="font-bold text-text-dark dark:text-text-light font-mono">MNBBNPKTXXX</p>
              </div>

            </div>

            <div className="mt-6 pt-4 border-t border-light-border dark:border-ngo-dark-border/30 text-[10px] text-text-muted dark:text-text-light-muted flex items-start gap-1.5 leading-relaxed font-mono">
              <span>* Pledges are registered on the SWC central board in Jorpati. Foreign donations comply with the non-governmental foreign fund regulation policies of Nepal.</span>
            </div>
          </div>

        </div>

        {/* Right Column: Interaction form simulated ledger receipt (5/12) */}
        <div className="lg:col-span-5 border border-light-border dark:border-ngo-dark-border bg-light-surface dark:bg-ngo-dark-surface p-6 md:p-8">
          
          <h3 className="text-base font-serif font-bold text-deep-navy dark:text-text-light mb-4 border-b border-light-border dark:border-ngo-dark-border pb-3">
            {locale === 'en' ? 'Contribution Pledge Registrar' : 'सहयोग अभिलेख दर्ता फारम'}
          </h3>

          {completed ? (
            <div className="bg-emerald-50/20 border border-emerald-200 dark:border-emerald-800 p-6 text-emerald-950 dark:text-emerald-400 text-left space-y-4 animate-fade-in">
              <CheckCircle className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
              <h4 className="font-serif font-bold text-lg leading-snug">
                {locale === 'en' ? 'Pledge Logged Successfully!' : 'सहयोग प्रतिवद्धता दर्ता भयो!'}
              </h4>
              <p className="text-xs text-text-muted dark:text-text-light-muted leading-relaxed">
                {locale === 'en'
                  ? `Thank you, ${donorName || 'Donor'}. Your transaction pledge of NPR ${getAmountToDisplay().toLocaleString()} has been logged in our queue. Please complete your direct bank transfer using the Muktinath Bikas Bank details on the left.`
                  : `तपाईंको रु ${getAmountToDisplay().toLocaleString()} को प्रतिवद्धता सुरक्षित रूपमा दर्ता भएको छ। कृपया वायाँतर्फ उल्लेखित मुक्तिनाथ विकास बैंकको खातामा रकम ट्रान्सफर सम्पन्न गर्नुहोस्।`}
              </p>
              <button
                onClick={() => {
                  setCompleted(false);
                  setDonorName('');
                  setDonorEmail('');
                }}
                className="text-xs font-bold text-primary-blue dark:text-sky-blue hover:underline uppercase tracking-wider block"
              >
                ← {locale === 'en' ? 'Make Another Pledge' : 'अर्को सहयोग फारम भर्नुहोस्'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleDonateSubmit} className="space-y-6">
              
              <div className="space-y-2">
                <label className="block text-[10px] font-mono font-bold text-text-muted dark:text-text-light-muted uppercase tracking-widest text-left">
                  {locale === 'en' ? 'Amount Selection (NPR)' : 'सहयोग रकम चयन (रु)'}
                </label>

                {/* Grid of Preset Toggles */}
                <div className="grid grid-cols-4 gap-2">
                  {[500, 1000, 2500, 5000].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setSelectedPreset(val);
                        setCustomAmount('');
                      }}
                      className={`
                        py-2.5 text-xs font-bold border transition-colors cursor-pointer rounded-none min-h-[44px] btn-interactive
                        ${selectedPreset === val
                          ? 'bg-primary-blue text-white border-primary-blue dark:bg-sky-blue dark:text-deep-navy dark:border-sky-blue font-mono'
                          : 'bg-light-bg dark:bg-deep-navy/40 text-text-muted dark:text-text-light-muted border-light-border dark:border-ngo-dark-border'
                        }
                      `}
                    >
                      {val.toLocaleString()}
                    </button>
                  ))}
                </div>

                {/* Custom toggle option */}
                <button
                  type="button"
                  onClick={() => setSelectedPreset('custom')}
                  className={`
                    w-full py-2.5 border text-xs font-bold mt-2 transition-all cursor-pointer rounded-none min-h-[44px] btn-interactive
                    ${selectedPreset === 'custom'
                      ? 'bg-primary-blue text-white border-primary-blue dark:bg-sky-blue dark:text-deep-navy dark:border-sky-blue'
                      : 'bg-light-bg dark:bg-deep-navy/40 text-text-muted dark:text-text-light-muted border-light-border dark:border-ngo-dark-border hover:bg-light-bg'
                    }
                  `}
                >
                  {locale === 'en' ? 'Or Enter Custom Donation' : 'वा म्यानुअल रकम भर्नुहोस्'}
                </button>

                {selectedPreset === 'custom' && (
                  <div className="relative mt-2">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold font-mono text-text-muted text-xs">NPR</span>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 10000"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border border-light-border dark:border-ngo-dark-border bg-light-surface dark:bg-deep-navy text-xs md:text-sm text-text-dark dark:text-text-light rounded-none focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue"
                    />
                  </div>
                )}
              </div>

              {/* Contributor identification card */}
              <div className="space-y-4 text-left">
                
                <div className="space-y-1.5">
                  <label htmlFor="don-name" className="text-[10px] font-mono font-bold text-text-muted dark:text-text-light-muted uppercase tracking-widest">
                    {locale === 'en' ? 'Full Legal Name' : 'सहयोगदाताको पुरा नाम'}
                  </label>
                  <input
                    id="don-name"
                    type="text"
                    required
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="e.g. Anil Shrestha"
                    className="w-full px-4 py-3 border border-light-border dark:border-ngo-dark-border bg-light-surface dark:bg-deep-navy text-xs md:text-sm text-text-dark dark:text-text-light rounded-none focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="don-email" className="text-[10px] font-mono font-bold text-text-muted dark:text-text-light-muted uppercase tracking-widest">
                    {locale === 'en' ? 'Active Email Address' : 'इमेल ठेगाना'}
                  </label>
                  <input
                    id="don-email"
                    type="email"
                    required
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    placeholder="e.g. anil@gmail.com"
                    className="w-full px-4 py-3 border border-light-border dark:border-ngo-dark-border bg-light-surface dark:bg-deep-navy text-xs md:text-sm text-text-dark dark:text-text-light rounded-none focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue"
                  />
                </div>

              </div>

              <button
                type="submit"
                disabled={submitting}
                className="
                  w-full py-4 bg-primary-blue hover:bg-deep-navy text-white dark:bg-sky-blue dark:text-deep-navy dark:hover:bg-white
                  text-xs uppercase tracking-wider font-bold rounded-none shadow-xs transition-colors duration-150 flex items-center justify-center gap-2 cursor-pointer btn-interactive
                "
              >
                <Heart className="w-4 h-4" />
                <span>
                  {submitting
                    ? t.common.submitting
                    : `${locale === 'en' ? 'Register Contribution Pledge' : 'सहयोग प्रतिवद्धता दर्ता गर्नुहोस्'}`}
                </span>
              </button>

              <p className="text-[10px] text-text-muted dark:text-text-light-muted text-center leading-relaxed font-mono">
                🔒 Pledged transfers are auditable and comply fully with Nepal Social Welfare regulations.
              </p>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
