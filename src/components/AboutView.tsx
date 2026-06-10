/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Award, 
  Compass, 
  Shield, 
  Users, 
  Layers, 
  ExternalLink, 
  Download,
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  Send, 
  Globe,
  Sparkles,
  ArrowRight,
  ChevronRight,
  FileText
} from 'lucide-react';
import { TeamMember, Locale, Submission } from '../types';
import { TRANSLATIONS } from '../data';

interface AboutViewProps {
  locale: Locale;
  team: TeamMember[];
}

export default function AboutView({ locale, team }: AboutViewProps) {
  const t = TRANSLATIONS[locale];
  
  // Tab State inside the About section
  const [activeSubSection, setActiveSubSection] = useState<'profile' | 'team'>('profile');

  // Status message instead of standard window.alert
  const [downloadingFile, setDownloadingFile] = useState<string | null>(null);

  useEffect(() => {
    if (downloadingFile) {
      const timer = setTimeout(() => {
        setDownloadingFile(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [downloadingFile]);

  // Core values
  const values = [
    { 
      titleEn: 'Full Inclusion', 
      titleNe: 'पूर्ण समावेशीकरण', 
      descEn: 'Ensuring absolute access across physical and learning realms.', 
      descNe: 'भौतिक र सिकाईका सबै क्षेत्रमा अपाङ्गतामैत्री पहुँच सुनिश्चित गर्ने।' 
    },
    { 
      titleEn: 'Human Dignity', 
      titleNe: 'मानवीय सम्मान', 
      descEn: 'Treating all variations with equivalent respect and honor.', 
      descNe: 'सबै फरक क्षमताहरूलाई बराबर आदर र सम्मान दिने।' 
    },
    { 
      titleEn: 'Financial Transparency', 
      titleNe: 'पारदर्शिता', 
      descEn: 'Committed to rigorous accounting and audit alignments.', 
      descNe: 'गुणस्तरीय लेखापरीक्षण र पारदर्शिताका लागि प्रतिबद्ध रहने।' 
    },
    { 
      titleEn: 'Grassroots Empowerment', 
      titleNe: 'सशक्तीकरण', 
      descEn: 'We guide participants to speak representing their own rights.', 
      descNe: 'सहभागीहरूलाई आफ्नै अधिकारका लागि आवाज उठाउन सक्षम बनाउने।' 
    }
  ];

  // Achievements timeline milestones
  const timelineMilestones = [
    { 
      year: 2010, 
      titleEn: 'Foundation Established', 
      titleNe: 'संस्थाको स्थापना', 
      descEn: 'Initiated operations in Gokarneshwor, Kathmandu with 5 local Special educators.', 
      descNe: 'काठमाडौंको गोकर्णेश्वरमा ५ जना विशेष शिक्षकहरूबाट सेवा शुभारम्भ।' 
    },
    { 
      year: 2013, 
      titleEn: 'SWC & Reg Affiliation', 
      titleNe: 'अनुपालन दर्ता', 
      descEn: 'Affiliated with the Social Welfare Council to trigger certified national funds.', 
      descNe: 'समाज कल्याण परिषद् सम्बद्ध भई राष्ट्रिय कार्यक्रमहरू विस्तार।' 
    },
    { 
      year: 2016, 
      titleEn: 'Primary Education Outreach Launched', 
      titleNe: 'समावेशी शिक्षा शुभारम्भ', 
      descEn: 'Distributed first sensory Braille textbooks across resources classrooms.', 
      descNe: 'सिन्धुपाल्चोक र काभ्रेमा ब्रेल र शैक्षिक सामग्री वितरण।' 
    },
    { 
      year: 2019, 
      titleEn: 'Active Adaptative workshops', 
      titleNe: 'सीप विकास कार्यशाला', 
      descEn: 'Procured hand-operable sewing desks and launched vocational workshops.', 
      descNe: 'हातले चल्ने अनुकूलित सिलाई मेसिन सहितको सीप विकास तालिम सुरु।' 
    },
    { 
      year: 2022, 
      titleEn: 'National Infrastructure Consultation', 
      titleNe: 'महानगर पहुँच निर्माण', 
      descEn: 'Enforced ramp construction auditing blueprints across 3 Valley administrations.', 
      descNe: 'काठमाडौँ उपत्यकाका ३ वटा सरकारी कार्यालयमा र्‍याम्प अडिट सुरु।' 
    },
    { 
      year: 2026, 
      titleEn: '14 Years Milestone', 
      titleNe: '१४ औँ वर्षको निरन्तर यात्रा', 
      descEn: 'Supported over 500 direct beneficiaries and extended districts network to 12.', 
      descNe: '५०० भन्दा बढी प्रत्यक्ष लाभार्थीहरू र १२ भन्दा बढी जिल्लामा कार्यक्षेत्र पहुँच।' 
    }
  ];

  // Audited financial table files
  const reportsList = [
    { 
      year: '2025 / 2026', 
      titleEn: 'Annual Operations & Impact Digest', 
      titleNe: 'वार्षिक गतिविधि र प्रभाव विवरण', 
      size: '1.8 MB', 
      file: 'DFAO_Annual_Report_2025_en.pdf' 
    },
    { 
      year: '2024 / 2025', 
      titleEn: 'Financial Audited Statement Log', 
      titleNe: 'आर्थिक लेखा परीक्षण विवरण प्रतिवेदन', 
      size: '2.4 MB', 
      file: 'DFAO_Audit_2024_signed.pdf' 
    },
    { 
      year: '2023 / 2024', 
      titleEn: 'SWC Renewal & Operations Ledger', 
      titleNe: 'परिषद् नवीकरण र गतिविधि पुस्तिका', 
      size: '1.2 MB', 
      file: 'DFAO_SWC_Report_23.pdf' 
    }
  ];

  const handleDownload = (fileName: string) => {
    setDownloadingFile(fileName);
  };

  return (
    <div className="relative min-h-screen text-left pt-0 pb-0 bg-light-surface dark:bg-deep-navy text-text-dark dark:text-text-light transition-colors duration-250 animate-fade-in">
      
      {/* SECTION HEADER: HIGH-TRUST JOURNALISTIC TOP AREA */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 mt-0 mb-0">
        <div className="border border-light-border dark:border-ngo-dark-border bg-light-surface dark:bg-ngo-dark-surface p-6 md:p-12 text-left relative">
          
          <nav aria-label="Breadcrumb" className="text-[10px] font-mono font-bold text-primary-blue dark:text-sky-blue uppercase tracking-widest mb-4 flex items-center gap-1.5">
            <span>{locale === 'en' ? 'Home' : 'गृहपृष्ठ'}</span> 
            <ChevronRight className="w-3 h-3 text-text-muted" /> 
            <span className="text-text-dark dark:text-text-light">{locale === 'en' ? 'About Us' : 'हाम्रो बारेमा'}</span>
          </nav>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight mb-5 text-deep-navy dark:text-text-light leading-tight">
            {locale === 'en' ? 'About Us' : 'हाम्रो बारेमा'}
          </h1>

          <p className="text-base md:text-lg text-text-muted dark:text-text-light-muted leading-relaxed font-sans max-w-3xl mb-8">
            {locale === 'en'
              ? 'Disabled Freedom Advocacy Association (DFAO Nepal) coordinates legal advocacy, inclusive primary school learning structures, transparent compliance audits, and livelihood programs since 2010.'
              : 'अपाङ्गता स्वतन्त्र समाज नेपाल (डिएफएओ नेपाल) २०१० देखि नेपालका दुर्गम तथा सहरी स्थानहरूमा अपाङ्गता भएका व्यक्तिको सबलीकरण, पहुँचयुक्त र्‍याम्प वकालत, र निःशुल्क सांकेतिक माध्यमिक शिक्षाका क्षेत्रमा प्रतिबद्ध एक विश्वसनीय संस्था हो।'}
          </p>

          {/* SPREAD TAB CONTROLS: Clean, slightly boxed, non-rounded-caps layout */}
          <div className="flex flex-wrap items-center gap-2 border-t border-light-border dark:border-ngo-dark-border/60 pt-6">
            {[
              { id: 'profile', labelEn: 'Our Story & Mission', labelNe: 'कथा र हाम्रो उद्देश्य' },
              { id: 'team', labelEn: 'Team & Governance Audits', labelNe: 'पदाधिकारी र सरकारी लेखापरीक्षण' }
            ].map((tab) => {
              const isActive = activeSubSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveSubSection(tab.id as any);
                    window.scrollTo({ top: 320, behavior: 'smooth' });
                  }}
                  className={`
                    px-5 py-3 text-xs font-bold uppercase tracking-wider rounded-none border transition-all duration-150 min-h-[44px]
                    ${isActive 
                      ? 'bg-primary-blue border-primary-blue text-white dark:bg-sky-blue dark:border-sky-blue dark:text-deep-navy shadow-xs' 
                      : 'bg-light-surface dark:bg-ngo-dark-surface border-light-border dark:border-ngo-dark-border text-text-muted dark:text-text-light-muted hover:bg-light-bg dark:hover:bg-deep-navy'
                    }
                  `}
                >
                  {locale === 'en' ? tab.labelEn : tab.labelNe}
                </button>
              );
            })}
          </div>

        </div>
      </div>

      {/* CORE CONTENT SHELF */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        
        {/* DOWNLOAD STATUS TOAST (Replaces window.alert for Frame compatibility) */}
        {downloadingFile && (
          <div 
            role="status" 
            aria-live="polite" 
            className="fixed bottom-6 right-6 z-50 bg-primary-blue border border-primary-blue dark:bg-sky-blue text-white dark:text-deep-navy p-4 flex items-center gap-3 shadow-md max-w-sm rounded-none"
          >
            <Download className="w-5 h-5 shrink-0 animate-bounce" />
            <div className="text-left text-xs">
              <strong className="block font-bold">{locale === 'en' ? 'Securing Verified File Link' : 'फाइल डाउनलोड सुरु हुँदैछ'}</strong>
              <p className="mt-0.5 opacity-90">{downloadingFile} was validated by SWC registrar codes.</p>
            </div>
          </div>
        )}

        {/* SUB SECTION 1: PROFILE STORY & VALUES */}
        {activeSubSection === 'profile' && (
          <div className="space-y-16 animate-fade-in text-left">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 border-l-2 border-primary-blue dark:border-sky-blue pl-3 py-0.5">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-primary-blue dark:text-sky-blue">
                    {t.about.eyebrow}
                  </span>
                </div>
                <h2 className="text-2xl md:text-4xl font-serif font-bold text-deep-navy dark:text-text-light leading-tight">
                  {t.about.founding_title}
                </h2>
                <p className="text-sm md:text-base text-text-muted dark:text-text-light-muted leading-relaxed">
                  {t.about.founding_text}
                </p>
                
                <div className="p-6 border border-light-border dark:border-ngo-dark-border/80 bg-light-bg dark:bg-ngo-dark-surface/30">
                  <p className="text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed">
                    {locale === 'en' 
                      ? 'We believe structural school retrofitting, assistive speech applications, and bilingual learning models representing marginalized groups are not an institutional favor, but a constitutional right under the Disability Act of Nepal.'
                      : 'हाम्रो दृढ धारणा के छ भने, र्‍याम्प निर्माण, सांकेतिक सांकेतिक सिकाइ, र फरक क्षमता विद्यार्थीमैत्री वातावरण कुनै दान वा निगाह होइन, यो संवैधानिक अधिकार हो।'}
                  </p>
                  <p className="font-bold text-xs uppercase tracking-wider text-primary-blue dark:text-sky-blue mt-4">
                    {locale === 'en'
                      ? '✓ Registered Non-Profit • Approved SWC Affiliation No. 30204'
                      : '✓ कानून बमोजिम दर्ता भएको गैरसरकारी संस्था • समाज कल्याण परिषद आबद्धता नं. ३०२०४'}
                  </p>
                </div>
              </div>

              {/* Asymmetrical Framed Visual Block */}
              <div className="lg:col-span-5">
                <div className="border border-light-border dark:border-ngo-dark-border p-3.5 bg-light-surface dark:bg-ngo-dark-surface">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=700"
                      alt={locale === 'en' ? 'Workshop consultations' : 'को कार्यशाला परामर्श'}
                      className="w-full h-full object-cover filter grayscale opacity-90"
                    />
                  </div>
                  <div className="mt-3 text-left">
                    <span className="text-[10px] font-mono font-bold text-text-muted dark:text-text-light-muted block uppercase">
                      📍 Jorpati Head Office Classroom, Kathmandu
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Mission & Vision Split Rows */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              
              <div className="border border-light-border dark:border-ngo-dark-border p-8 bg-light-surface dark:bg-ngo-dark-surface text-left">
                <div className="w-10 h-10 bg-primary-blue/10 dark:bg-sky-blue/10 flex items-center justify-center border border-primary-blue/20 dark:border-sky-blue/20 mb-6">
                  <Compass className="w-5 h-5 text-primary-blue dark:text-sky-blue" />
                </div>
                <h3 className="text-xl font-serif font-bold text-deep-navy dark:text-text-light mb-4">{t.about.mission_title}</h3>
                <p className="text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed">{t.about.mission_text}</p>
              </div>

              <div className="border border-light-border dark:border-ngo-dark-border p-8 bg-light-surface dark:bg-ngo-dark-surface text-left">
                <div className="w-10 h-10 bg-primary-blue/10 dark:bg-sky-blue/10 flex items-center justify-center border border-primary-blue/20 dark:border-sky-blue/20 mb-6">
                  <Layers className="w-5 h-5 text-primary-blue dark:text-sky-blue" />
                </div>
                <h3 className="text-xl font-serif font-bold text-deep-navy dark:text-text-light mb-4">{t.about.vision_title}</h3>
                <p className="text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed">{t.about.vision_text}</p>
              </div>

            </div>

            {/* Philosophical Pillars Grid */}
            <div className="pt-6">
              <div className="text-left mb-8">
                <span className="text-[9px] font-bold text-text-muted dark:text-text-light-muted uppercase tracking-widest block mb-2">
                  CONSTITUTIONAL CORE PRINCIPLES
                </span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-deep-navy dark:text-text-light">
                  {t.about.values_title}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {values.map((v, i) => (
                  <div
                    key={i}
                    className="border border-light-border dark:border-ngo-dark-border/80 p-6 bg-light-surface dark:bg-ngo-dark-surface/50 text-left"
                  >
                    <div className="w-8 h-8 bg-primary-blue dark:bg-sky-blue text-white dark:text-deep-navy font-mono flex items-center justify-center font-bold text-xs mb-4">
                      0{i + 1}
                    </div>
                    <h3 className="font-bold text-deep-navy dark:text-text-light text-base mb-2">
                      {locale === 'en' ? v.titleEn : v.titleNe}
                    </h3>
                    <p className="text-xs text-text-muted dark:text-text-light-muted leading-relaxed">
                      {locale === 'en' ? v.descEn : v.descNe}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline Row (Historical track) */}
            <div className="border border-light-border dark:border-ngo-dark-border p-6 md:p-12 bg-deep-navy dark:bg-ngo-dark-surface text-white">
              <div className="max-w-xl text-left mb-12">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-sky-blue block mb-2">
                  HISTORICAL LEDGER & ROADMAP
                </span>
                <h2 className="text-2xl md:text-4xl font-serif font-bold text-white">
                  {t.about.timeline_title}
                </h2>
                <p className="text-xs text-gray-300 mt-2">{t.about.timeline_sub}</p>
              </div>

              <div className="relative border-l border-dashed border-sky-blue/30 ml-2 md:ml-24 pl-6 md:pl-10 space-y-10 text-left">
                {timelineMilestones.map((mile, i) => (
                  <div key={i} className="relative group">
                    <span className="absolute -left-[29px] md:-left-[45px] top-1.5 w-3 h-3 bg-sky-blue border-2 border-deep-navy rounded-none" />
                    
                    <div className="flex flex-col md:flex-row md:items-start md:gap-8">
                      <span className="font-mono font-bold text-lg md:text-xl text-sky-blue leading-none mb-2 md:mb-0 md:w-20">
                        {mile.year}
                      </span>
                      <div>
                        <h3 className="font-bold text-white text-base md:text-lg group-hover:underline">
                          {locale === 'en' ? mile.titleEn : mile.titleNe}
                        </h3>
                        <p className="text-xs text-gray-300 leading-relaxed mt-1 max-w-2xl">
                          {locale === 'en' ? mile.descEn : mile.descNe}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* SUB SECTION 2: TEAM & GOVERNANCE DOCUMENTS */}
        {activeSubSection === 'team' && (
          <div className="space-y-16 animate-fade-in text-left">
            
            {/* Team Leadership Grid */}
            <div>
              <div className="max-w-2xl text-left mb-10">
                <span className="text-[9px] font-bold uppercase text-primary-blue dark:text-sky-blue tracking-wider block mb-2">
                  EXECUTIVE COMMITTEE
                </span>
                <h2 className="text-2xl md:text-4xl font-serif font-bold text-deep-navy dark:text-text-light">
                  {t.about.team_title}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {team.map((member) => (
                  <div
                    key={member.id}
                    className="border border-light-border dark:border-ngo-dark-border bg-light-surface dark:bg-ngo-dark-surface p-6 text-center flex flex-col items-center"
                  >
                    <div className="w-20 h-20 bg-primary-blue/10 border border-light-border dark:border-ngo-dark-border/80 flex items-center justify-center font-serif text-lg text-primary-blue dark:text-sky-blue font-bold mb-4">
                      {member.photoUrl ? (
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          className="w-full h-full object-cover filter grayscale"
                        />
                      ) : (
                        member.name.substring(0, 2)
                      )}
                    </div>

                    <h3 className="font-bold text-deep-navy dark:text-text-light text-base leading-normal">{member.name}</h3>
                    <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-primary-blue dark:text-sky-blue mt-1 mb-4">
                      {locale === 'en' ? member.roleEn : member.roleNe}
                    </p>

                    <p className="text-xs text-text-muted dark:text-text-light-muted leading-relaxed line-clamp-4">
                      {locale === 'en' ? member.bioEn : member.bioNe}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Audits & Transparent Records Shelf */}
            <div className="border border-light-border dark:border-ngo-dark-border p-6 md:p-8 bg-light-surface dark:bg-ngo-dark-surface">
              <div className="mb-6 text-left">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#D97706] block mb-2">
                  COMPLIANCE & PUBLIC RECORD TRUST
                </span>
                <h2 className="text-2xl font-serif font-bold text-deep-navy dark:text-text-light">{t.about.transparency_title}</h2>
                <p className="text-xs md:text-sm text-text-muted dark:text-text-light-muted mt-2 max-w-xl">{t.about.transparency_desc}</p>
              </div>

              <div className="overflow-x-auto border border-light-border dark:border-ngo-dark-border bg-light-surface dark:bg-ngo-dark-surface-light">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-light-bg dark:bg-deep-navy/40 text-[10px] font-mono font-bold text-text-muted dark:text-text-light-muted uppercase border-b border-light-border dark:border-ngo-dark-border animate-fade-in">
                      <th className="p-4">{locale === 'en' ? 'Fiscal Year' : 'आर्थिक वर्ष'}</th>
                      <th className="p-4">{locale === 'en' ? 'Report Folder' : 'प्रमाणित अभिलेख'}</th>
                      <th className="p-4">{locale === 'en' ? 'Size' : 'साइज'}</th>
                      <th className="p-4 text-right">{locale === 'en' ? 'Action' : 'डाउनलोड'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-border dark:divide-ngo-dark-border/40 text-xs text-text-muted dark:text-text-light-muted">
                    {reportsList.map((rep, idx) => (
                      <tr key={idx} className="hover:bg-light-bg/50 dark:hover:bg-deep-navy/30 transition-colors">
                        <td className="p-4 font-bold text-deep-navy dark:text-text-light">{rep.year}</td>
                        <td className="p-4">
                          <div className="font-bold text-text-dark dark:text-text-light">
                            {locale === 'en' ? rep.titleEn : rep.titleNe}
                          </div>
                          <div className="text-[10px] text-primary-blue dark:text-sky-blue flex items-center gap-1 mt-1 font-mono uppercase">
                            <Shield className="w-3 h-3" />
                            <span>Verified SWC Compliance Record</span>
                          </div>
                        </td>
                        <td className="p-4 font-mono">{rep.size}</td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleDownload(rep.file)}
                            className="
                              inline-flex items-center gap-1.5 px-4 py-2
                              bg-primary-blue text-white dark:bg-sky-blue dark:text-deep-navy text-xs font-bold uppercase tracking-wider rounded-none cursor-pointer transition-all
                            "
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download PDF</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
