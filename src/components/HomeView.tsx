/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  MapPin,
  Heart,
  Users,
  Award,
  BookOpen,
  Quote,
  ShieldCheck,
  Lock,
  Check,
  Briefcase,
  Brain,
  Megaphone,
  GraduationCap,
  Sparkles,
  Info,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import {
  Post,
  Program,
  Project,
  Story,
  Partner,
  Testimonial,
  Locale
} from '../types';
import { TRANSLATIONS } from '../data';

interface HomeViewProps {
  locale: Locale;
  setActiveTab: (tab: string) => void;
  setSelectedSlug: (slug: string) => void;
  programs: Program[];
  projects: Project[];
  stories: Story[];
  posts: Post[];
  testimonials: Testimonial[];
  partners: Partner[];
}

// DRY bilingual trust & interactive estimator dictionary
const IMPACT_DICTIONARY = {
  en: {
    badge: "Verified Consultative Human Rights & Disability NGO",
    modalTrigger: "Verify Compliance & SWC Licensure",
    estimatorTitle: "Direct-Impact Transparency Estimator",
    estimatorSubtitle: "Calculate the physical educational and livelihood outputs bought with your selected allocation:",
    customInput: "Or configure custom amount (USD)",
    calculatedBooks: "Bilingual tactile books printed",
    calculatedMeals: "Midday hot school meals served",
    calculatedTutors: "Hours of licensed sign tutoring",
    taxCompliantSign: "Audit Ledger Hash: SWC-ATH2010/30204. Supported by the Ministry of Women, Children and Senior Citizens.",
    verifyTitle: "Institutional Credentials & Compliance Dossier",
    verifySubtitle: "Full public accountability registry aligned with Kathmandu District Office, Social Welfare Council, and UN SDG standards.",
    registrationID: "District CDO Registration Number",
    swcAffiliation: "Social Welfare Council Affiliation No.",
    latestTaxAudit: "Latest Financial Year Tax Status & Audit",
    complianceRating: "Accountability Governance Rating",
    verifiedTitle: "Verifiable Public Credentials",
    activeUNSDGs: "Active UN SDG Primary Alignment Indicators",
    closeDossier: "Disengage Dossier Portal",
    verifyStatus: "Certified Active"
  },
  ne: {
    badge: "प्रमाणित नागरिक अधिकार तथा समावेशी पैरवी संस्था डिएफएओ",
    modalTrigger: "दर्ता र संस्थागत वैधानिकता प्रमाणीकरण प्रतिवेदन",
    estimatorTitle: "पारदर्शिता तथा सुशासन प्रत्यक्ष प्रभाव मापन संयन्त्र",
    estimatorSubtitle: "तपाईंको सहयोग रकम वा विनियोजनबाट स्थलगत रूपमा वितरण हुने प्रमाणित र वास्तविक सहयोग परिणाम मापन:",
    customInput: "वा अन्य रकम प्रविष्ट गर्नुहोस् (USD):",
    calculatedBooks: "द्विभाषिक शैक्षिक वा ब्रेल पुस्तक छपाई",
    calculatedMeals: "पोषिलो तातो दिवा तयारी खाजा सदावहार वितरण",
    calculatedTutors: "विशेषज्ञ सांकेतिक शिक्षक सेवा समय (घण्टा)",
    tailoringOutput: "व्यावसायिक सिलाई मेसिन र जीविकोपार्जन तालिम सहायता",
    taxCompliantSign: "वित्तीय सुशासन प्रतिवेदन संकेत: SWC-२०१०/३०२०४। महिला, बालबालिका तथा ज्येष्ठ नागरिक मन्त्रालय अन्तर्गत दर्ता।",
    verifyTitle: "संस्थागत वैधानिकता, दर्ता तथा सुशासन अभिलेखालय",
    verifySubtitle: "जिल्ला प्रशासन कार्यालय काठमाडौँ, समाज कल्याण परिषद्, र संयुक्त राष्ट्रसंघीय दीगो विकास लक्ष्य सम्बन्धी सार्वजनिक प्रमाणित तथ्याङ्क।",
    registrationID: "जिल्ला प्रशासन कार्यालय दर्ता नं.",
    swcAffiliation: "समाज कल्याण परिषद् आवद्धता नं.",
    latestTaxAudit: "हालको आर्थिक वर्षको नियमित लेखापरीक्षण अवस्था",
    complianceRating: "पारदर्शिता तथा सुशासन मूल्याङ्कन अंक",
    verifiedTitle: "प्रमाणित सार्वजनिक कागजात र आधिकारिक अभिलेख",
    activeUNSDGs: "सम्बद्ध संयुक्त राष्ट्रसंघीय दिगो विकास लक्ष्यहरू",
    closeDossier: "विवरण बन्द गर्नुहोस्",
    verifyStatus: "प्रमाणित सक्रिय"
  }
};



export default function HomeView({
  locale,
  setActiveTab,
  setSelectedSlug,
  programs,
  projects,
  stories,
  posts,
  testimonials,
  partners
}: HomeViewProps) {
  const t = TRANSLATIONS[locale];
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  // Scroll references for programs, projects and blogs
  const programsScrollRef = useRef<HTMLDivElement>(null);
  const projectsScrollRef = useRef<HTMLDivElement>(null);
  const blogsScrollRef = useRef<HTMLDivElement>(null);

  const scrollContainer = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Background carousel variables
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselBackgrounds = [
    "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1600"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % carouselBackgrounds.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // States for transparency dossier
  const [isCredsOpen, setIsCredsOpen] = useState(false);
  const [estimateAmount, setEstimateAmount] = useState<number>(35);

  // Volunteer quick form state
  const [volName, setVolName] = useState('');
  const [volSkill, setVolSkill] = useState('audits');
  const [volEmail, setVolEmail] = useState('');
  const [volSubmitted, setVolSubmitted] = useState(false);

  const handleProgramClick = (slug: string) => {
    setSelectedSlug(slug);
    setActiveTab('programs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProjectClick = (slug: string) => {
    setSelectedSlug(slug);
    setActiveTab('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVolunteerForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volName || !volEmail) return;

    setVolSubmitted(true);
    setTimeout(() => {
      setVolSubmitted(false);
      setVolName('');
      setVolEmail('');
    }, 5000);
  };

  // Safe impact calculator calculations
  const textDict = IMPACT_DICTIONARY[locale];
  const booksCalculated = Math.floor(estimateAmount / 5);
  const mealsCalculated = Math.floor(estimateAmount / 1.5);
  const tutorsCalculated = Math.floor(estimateAmount / 8);

  return (
    <div className="animate-fade-in font-sans">
      
      {/* SECTION 1: HERO SECTION - TWO-COLUMN ADVANCED IMAGE CAROUSEL */}
      <section
        role="region"
        aria-label="Welcome narrative"
        className="relative bg-light-surface dark:bg-deep-navy text-text-dark dark:text-text-light border-b border-light-border dark:border-ngo-dark-border py-16 md:py-24 lg:py-28 overflow-hidden"
      >
        {/* Soft background ambient gradient glows to act as a designer-grade background frame */}
        <div 
          className="absolute w-96 h-96 -top-12 -left-12 bg-gradient-to-tr from-primary-blue/10 to-sky-blue/10 rounded-full blur-3xl opacity-60 dark:opacity-30 -z-10" 
          style={{ contentVisibility: 'auto' }}
        />
        <div 
          className="absolute w-[500px] h-[500px] -bottom-24 -right-12 bg-gradient-to-bl from-sky-blue/10 to-emerald-500/10 rounded-[4rem] blur-3xl opacity-50 dark:opacity-20 -z-10" 
          style={{ contentVisibility: 'auto' }}
        />

        <div className="max-w-[1280px] mx-auto px-4 md:px-8 z-10 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
            
            {/* Left Column: Mission, Title, Two Primary CTAs, Trust Sign (50% Width) */}
            <div className="flex flex-col justify-center items-start text-left space-y-6 py-4">
              
              {/* Institutional verification badge & trigger */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-[#EAFAF1] dark:bg-ngo-dark-surface px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-800 dark:text-emerald-400 uppercase border border-emerald-200 dark:border-ngo-dark-border/80">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 animate-pulse" />
                  {textDict.badge}
                </span>

                {/* Interactivity: Verification dossier trigger */}
                <button
                  onClick={() => setIsCredsOpen(true)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-primary-blue hover:text-deep-navy dark:text-sky-blue dark:hover:text-white underline focus:outline-none transition-all cursor-pointer"
                  aria-label={textDict.modalTrigger}
                >
                  {textDict.modalTrigger}
                </button>
              </div>

              {/* Mission-Driven Headline & Subtitle focusing on Ability and Independence */}
              <h1 className="text-3xl md:text-5xl lg:text-5xl font-display font-bold text-deep-navy dark:text-text-light tracking-tight leading-tight">
                {locale === 'en' 
                  ? 'Co-Creating Independence and Dignity with Disabled Youth' 
                  : 'अपाङ्गता भएका युवाहरूको आत्मसम्मान, स्वतन्त्रता र सशक्तीकरण'}
              </h1>

              <p className="text-sm md:text-base text-text-muted dark:text-text-light-muted max-w-2xl leading-relaxed">
                {locale === 'en'
                  ? 'We work representing disabled youth across Nepal to build universally accessible physical infrastructures, secure affirmative employment avenues, and spark deep social leadership without patronizing constraints.'
                  : 'हामी अपाङ्गता भएका बालबालिका तथा युवाहरूलाई दयाको पात्रको रूपमा होइन, समाजको उत्पादनशील र नेतृत्वदायी नागरिकको रूपमा स्थापित गर्न गुणस्तरीय शिक्षा, अनुकूलित रोजगारी र नीतिगत अधिकार सुनिश्चितताका लागि वकालत गर्दछौँ।'}
              </p>

              {/* TWO PRIMARY CTAs */}
              <div className="flex flex-wrap gap-4 pt-1">
                <button
                  id="hero-cta-donate"
                  onClick={() => {
                    setActiveTab('donate');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="
                    px-6 py-3.5 bg-primary-blue text-white dark:bg-sky-blue dark:text-deep-navy text-xs font-bold uppercase tracking-wider rounded-none hover:bg-deep-navy dark:hover:bg-white transition-all shadow-md focus:outline-none focus:ring-4 focus:ring-primary-blue/30 min-h-[44px] cursor-pointer inline-flex items-center gap-2 btn-interactive
                  "
                >
                  <Heart className="w-4 h-4 shrink-0" />
                  <span>{locale === 'en' ? 'Support Our Mission' : 'सहयोग गर्नुहोस्'}</span>
                </button>
                <button
                  id="hero-cta-volunteer"
                  onClick={() => {
                    const el = document.getElementById('get-involved');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="
                    px-6 py-3.5 border-2 border-primary-blue dark:border-sky-blue text-primary-blue dark:text-sky-blue hover:bg-primary-blue hover:text-white dark:hover:bg-sky-blue dark:hover:text-deep-navy text-xs font-bold uppercase tracking-wider rounded-none transition-all min-h-[44px] cursor-pointer inline-flex items-center gap-2 btn-interactive
                  "
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span>{locale === 'en' ? 'Become a Volunteer' : 'स्वयंसेवक बन्नुहोस्'}</span>
                </button>
              </div>

              {/* Compliance trust signals and dots selector */}
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <span className="text-[11px] font-mono font-bold text-text-muted dark:text-text-light-muted">
                  {t.hero.trust_signal}
                </span>
              </div>

            </div>

            {/* Right Column: Premium Custom Photo Carousel (50% Width) with overlay breadcrumbs */}
            <div className="relative flex flex-col justify-stretch py-4 lg:py-0 min-h-[400px] lg:min-h-full">
              {/* Spinning geometric details for design aesthetics */}
              <div 
                className="absolute -top-4 -right-4 w-12 h-12 rounded-full border-2 border-dashed border-primary-blue/30 dark:border-sky-blue/30 animate-spin z-25" 
                style={{ animationDuration: '24s' }} 
              />
              
              {/* Premium image holder frame wrapping the carousel, filling the container height on desktop */}
              <div className="relative w-full h-full min-h-[350px] lg:h-full rounded-[2rem] overflow-hidden bg-neutral-100 dark:bg-neutral-900 shadow-xl border border-light-border dark:border-ngo-dark-border/45">
                
                {/* Sliding/fading carousel pictures - clean and natural without heavy internal vignettes */}
                {carouselBackgrounds.map((bgUrl, idx) => (
                  <img
                    key={bgUrl}
                    src={bgUrl}
                    alt={locale === 'en' 
                      ? `A life-affirming, inclusive work perspective image ${idx + 1}.` 
                      : `अपाङ्गता भएका व्यक्तिको सशक्तीकरण चक्र ${idx + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                      activeSlide === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                ))}

                {/* Elegant carousel breadcrumbs overlaid directly on top of the photos */}
                <div 
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10"
                  role="tablist"
                  aria-label="Slideshow slide selectors"
                >
                  {carouselBackgrounds.map((_, idx) => (
                    <button
                      key={idx}
                      role="tab"
                      aria-selected={activeSlide === idx}
                      onClick={() => setActiveSlide(idx)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        activeSlide === idx ? 'bg-sky-400 w-5 md:w-6' : 'bg-white/55 hover:bg-white/80'
                      }`}
                      aria-label={`Interactive presentation view slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      <section
        id="dynamic-programs"
        className="bg-light-surface dark:bg-[#0E1524] pt-[7rem] pb-[7rem] border-b border-light-border dark:border-ngo-dark-border"
      >
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="flex flex-row items-center justify-between mb-[7rem] gap-6 text-left border-b border-light-border dark:border-ngo-dark-border/40 pt-[2.5rem] pb-[2.5rem]">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-deep-navy dark:text-text-light tracking-tight leading-tight">
                {locale === 'en' ? 'Featured Programs in Action' : 'सञ्चालित प्रमुख कार्यक्रमहरू'}
              </h2>
            </div>
            <div className="flex items-center gap-3 shrink-0 mb-1">
              <button
                onClick={() => scrollContainer(programsScrollRef, 'left')}
                className="w-11 h-11 rounded-full border border-light-border dark:border-ngo-dark-border/80 flex items-center justify-center text-deep-navy dark:text-text-light hover:bg-primary-blue hover:text-white dark:hover:bg-sky-blue dark:hover:text-deep-navy transition-all shadow-sm active:scale-95 cursor-pointer bg-white dark:bg-ngo-dark-surface"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollContainer(programsScrollRef, 'right')}
                className="w-11 h-11 rounded-full border border-light-border dark:border-ngo-dark-border/80 flex items-center justify-center text-deep-navy dark:text-text-light hover:bg-primary-blue hover:text-white dark:hover:bg-sky-blue dark:hover:text-deep-navy transition-all shadow-sm active:scale-95 cursor-pointer bg-white dark:bg-ngo-dark-surface"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div ref={programsScrollRef} className="flex overflow-x-auto pb-6 gap-6 md:gap-8 snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 scrollbar-thin scrollbar-thumb-primary-blue/20 scrollbar-track-transparent">
            {programs.slice(0, 3).map((program) => (
              <div
                key={program.id}
                className="w-[280px] sm:w-[320px] md:w-[380px] min-h-[450px] md:min-h-[490px] shrink-0 snap-start bg-white dark:bg-ngo-dark-surface border border-light-border dark:border-ngo-dark-border/80 text-left flex flex-col justify-between transition-all hover:shadow-md hover:border-primary-blue dark:hover:border-sky-blue group"
              >
                <div>
                  <div className="relative w-full h-44 overflow-hidden bg-light-surface dark:bg-deep-navy/40">
                    <img
                      src={program.featuredImage}
                      alt={locale === 'en' ? program.nameEn : program.nameNe}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase bg-primary-blue text-white dark:bg-sky-blue dark:text-deep-navy px-2.5 py-1">
                        {program.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 md:p-8 space-y-3">
                    <h3 className="text-base md:text-lg font-display font-bold text-deep-navy dark:text-text-light leading-tight group-hover:text-primary-blue dark:group-hover:text-sky-blue transition-colors">
                      {locale === 'en' ? program.nameEn : program.nameNe}
                    </h3>
                    <p className="text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed line-clamp-4">
                      {locale === 'en' ? program.shortDescriptionEn : program.shortDescriptionNe}
                    </p>
                    <div className="flex flex-wrap gap-1 items-center pt-2 text-[10px] font-mono text-text-muted">
                      <MapPin className="w-3.5 h-3.5 text-primary-blue dark:text-sky-blue opacity-85 shrink-0" />
                      <span>{program.locations.join(', ')}</span>
                    </div>
                  </div>
                </div>
                <div className="px-6 md:px-8 pt-0 pb-10 flex justify-between items-center bg-white dark:bg-ngo-dark-surface">
                  <button
                    onClick={() => handleProgramClick(program.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary-blue dark:text-sky-blue hover:text-deep-navy dark:hover:text-white cursor-pointer btn-interactive"
                  >
                    <span>{t.common.learn_more}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] font-mono text-text-muted">
                    {program.coordinatorName.split(' ')[0]}
                  </span>
                </div>
              </div>
            ))}

            {/* Fourth Tile: Discover All detailed Programs */}
            <div 
              onClick={() => {
                setActiveTab('programs');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-[280px] sm:w-[320px] md:w-[380px] min-h-[450px] md:min-h-[490px] shrink-0 snap-start bg-gradient-to-br from-primary-blue to-deep-navy dark:from-sky-blue/15 dark:to-deep-navy/80 border-2 border-dashed border-primary-blue/40 dark:border-sky-blue/30 flex flex-col justify-between p-6 md:p-8 text-left group hover:border-primary-blue dark:hover:border-sky-blue transition-all cursor-pointer"
            >
              <div className="py-2">
                <div className="w-12 h-12 rounded-full bg-white/10 dark:bg-sky-blue/10 flex items-center justify-center mb-6 text-white dark:text-sky-blue border border-white/20 dark:border-sky-blue/20">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-200" />
                </div>
                <h3 className="text-lg md:text-xl font-display font-bold text-white dark:text-text-light leading-tight group-hover:text-amber-300 dark:group-hover:text-sky-blue transition-colors">
                  {locale === 'en' ? 'Discover All Detailed Programs' : 'सबै कार्यक्रमहरू हेर्नुहोस्'}
                </h3>
                <p className="text-xs text-white/80 dark:text-text-light-muted mt-3 leading-relaxed">
                  {locale === 'en' 
                    ? 'Explore our full spectrum of pilot initiatives, training curriculums, and detailed sign-language resource coordinates.'
                    : 'हाम्रा सम्पूर्ण विस्तृत पहलहरू, तालिम पाठ्यक्रमहरू र सांकेतिक भाषा श्रोत विवरणहरू बुझ्नुहोस्।'}
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white dark:text-sky-blue pt-0 pb-2">
                <span>{locale === 'en' ? 'Explore More' : 'थप अन्वेषण गर्नुहोस्'}</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4C: FEATURED DYNAMIC PROJECTS SECTION */}
      <section
        id="dynamic-projects"
        className="bg-light-bg dark:bg-ngo-dark-bg/10 pt-[7rem] pb-[7rem] border-b border-light-border dark:border-ngo-dark-border"
      >
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="flex flex-row items-center justify-between mb-[7rem] gap-6 text-left border-b border-light-border dark:border-ngo-dark-border/40 pt-[2.5rem] pb-[2.5rem]">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-deep-navy dark:text-text-light tracking-tight leading-tight">
                {locale === 'en' ? 'Our Projects on the Ground' : 'सञ्चालित मुख्य भौतिक परियोजनाहरू'}
              </h2>
            </div>
            <div className="flex items-center gap-3 shrink-0 mb-1">
              <button
                onClick={() => scrollContainer(projectsScrollRef, 'left')}
                className="w-11 h-11 rounded-full border border-light-border dark:border-ngo-dark-border/80 flex items-center justify-center text-deep-navy dark:text-text-light hover:bg-primary-blue hover:text-white dark:hover:bg-sky-blue dark:hover:text-deep-navy transition-all shadow-sm active:scale-95 cursor-pointer bg-white dark:bg-ngo-dark-surface"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollContainer(projectsScrollRef, 'right')}
                className="w-11 h-11 rounded-full border border-light-border dark:border-ngo-dark-border/80 flex items-center justify-center text-deep-navy dark:text-text-light hover:bg-primary-blue hover:text-white dark:hover:bg-sky-blue dark:hover:text-deep-navy transition-all shadow-sm active:scale-95 cursor-pointer bg-white dark:bg-ngo-dark-surface"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div ref={projectsScrollRef} className="flex overflow-x-auto pb-6 gap-6 md:gap-8 snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 scrollbar-thin scrollbar-thumb-primary-blue/20 scrollbar-track-transparent">
            {projects.slice(0, 3).map((project) => (
              <div
                key={project.id}
                className="w-[280px] sm:w-[320px] md:w-[380px] min-h-[520px] md:min-h-[560px] shrink-0 snap-start bg-white dark:bg-ngo-dark-surface border border-light-border dark:border-ngo-dark-border/80 text-left flex flex-col justify-between transition-all hover:shadow-md hover:border-primary-blue dark:hover:border-sky-blue group"
              >
                <div>
                  <div className="relative w-full h-44 overflow-hidden bg-light-surface dark:bg-deep-navy/40">
                    <img
                      src={project.featuredImage}
                      alt={locale === 'en' ? project.titleEn : project.titleNe}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={`text-[9px] font-mono font-bold tracking-wider uppercase px-2.5 py-1 text-white ${
                        project.status === 'completed' ? 'bg-emerald-600' : 'bg-amber-600'
                      }`}>
                        {locale === 'en' ? project.status.toUpperCase() : (project.status === 'completed' ? 'सम्पन्न' : 'मध्यान्तर')}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 md:p-8 space-y-3">
                    <span className="text-[10px] font-mono font-semibold text-primary-blue dark:text-sky-blue tracking-wider block">
                      {project.locationDistrict}, {project.locationProvince}
                    </span>
                    <h3 className="text-base md:text-lg font-display font-bold text-deep-navy dark:text-text-light leading-tight group-hover:text-primary-blue dark:group-hover:text-sky-blue transition-colors">
                      {locale === 'en' ? project.titleEn : project.titleNe}
                    </h3>
                    <p className="text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed line-clamp-3">
                      {locale === 'en' ? project.summaryEn : project.summaryNe}
                    </p>

                    {/* Impact metrics mini pill grid inside card */}
                    <div className="grid grid-cols-3 gap-2 pt-3 border-t border-light-border dark:border-ngo-dark-border/30">
                      {project.impactMetrics.slice(0, 3).map((metric, mIdx) => (
                        <div key={mIdx} className="text-center p-1.5 bg-light-bg/50 dark:bg-deep-navy/30 border border-light-border/40 dark:border-ngo-dark-border/40">
                          <span className="block text-xs md:text-sm font-mono font-bold text-primary-blue dark:text-sky-blue">
                            {metric.value}
                          </span>
                          <span className="block text-[8px] sm:text-[9px] leading-tight text-text-muted font-display uppercase tracking-widest mt-0.5">
                            {locale === 'en' ? metric.labelEn : metric.labelNe}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="px-6 md:px-8 pt-0 pb-10 bg-white dark:bg-ngo-dark-surface flex justify-between items-center">
                  <button
                    onClick={() => handleProjectClick(project.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary-blue dark:text-sky-blue hover:text-deep-navy dark:hover:text-white cursor-pointer btn-interactive"
                  >
                    <span>{locale === 'en' ? 'View Details' : 'विवरण हेर्नुहोस्'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[9px] truncate max-w-[120px] font-mono text-text-muted" title={project.fundingSource}>
                    {project.fundingSource.split('&')[0]}
                  </span>
                </div>
              </div>
            ))}

            {/* Fourth Tile: Discover All detailed Projects */}
            <div 
              onClick={() => {
                setActiveTab('projects');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-[280px] sm:w-[320px] md:w-[380px] min-h-[520px] md:min-h-[560px] shrink-0 snap-start bg-gradient-to-br from-primary-blue to-deep-navy dark:from-sky-blue/15 dark:to-deep-navy/80 border-2 border-dashed border-primary-blue/40 dark:border-sky-blue/30 flex flex-col justify-between p-6 md:p-8 text-left group hover:border-primary-blue dark:hover:border-sky-blue transition-all cursor-pointer"
            >
              <div className="py-2">
                <div className="w-12 h-12 rounded-full bg-white/10 dark:bg-sky-blue/10 flex items-center justify-center mb-6 text-white dark:text-sky-blue border border-white/20 dark:border-sky-blue/20">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-200" />
                </div>
                <h3 className="text-lg md:text-xl font-display font-bold text-white dark:text-text-light leading-tight group-hover:text-amber-300 dark:group-hover:text-sky-blue transition-colors">
                  {locale === 'en' ? 'Review All Active Projects' : 'सबै सक्रिय परियोजनाहरू'}
                </h3>
                <p className="text-xs text-white/80 dark:text-text-light-muted mt-3 leading-relaxed">
                  {locale === 'en' 
                    ? 'Check raw ramp calibration measurements, physical construction status, municipal approval logs, and geographic coordinates.'
                    : 'भौतिक पूर्वाधारको नक्शा, ¥याम्प जाँच रिपोर्ट, स्थानीय सरकारी सहकार्य र स्थलगत विवरणहरू बुझ्नुहोस्।'}
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white dark:text-sky-blue pt-0 pb-2">
                <span>{locale === 'en' ? 'Review Projects' : 'परियोजनाहरू हेर्नुहोस्'}</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4D: FEATURED DYNAMIC NEWS & BLOGS SECTION */}
      <section
        id="dynamic-blog"
        className="bg-light-surface dark:bg-[#0E1524] pt-[7rem] pb-[7rem] border-b border-light-border dark:border-ngo-dark-border"
      >
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-[7rem] gap-6 text-left border-b border-light-border dark:border-ngo-dark-border/40 pt-[2.5rem] pb-[2.5rem]">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-deep-navy dark:text-text-light tracking-tight leading-tight">
                {locale === 'en' ? "Blogs & Latest News" : "हाम्रा ताजा ब्लग तथा सूचनाहरू"}
              </h2>
            </div>
            <div className="flex items-center gap-3 shrink-0 mb-1">
              <button
                onClick={() => scrollContainer(blogsScrollRef, 'left')}
                className="w-11 h-11 rounded-full border border-light-border dark:border-ngo-dark-border/80 flex items-center justify-center text-deep-navy dark:text-text-light hover:bg-primary-blue hover:text-white dark:hover:bg-sky-blue dark:hover:text-deep-navy transition-all shadow-sm active:scale-95 cursor-pointer bg-white dark:bg-ngo-dark-surface"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollContainer(blogsScrollRef, 'right')}
                className="w-11 h-11 rounded-full border border-light-border dark:border-ngo-dark-border/80 flex items-center justify-center text-deep-navy dark:text-text-light hover:bg-primary-blue hover:text-white dark:hover:bg-sky-blue dark:hover:text-deep-navy transition-all shadow-sm active:scale-95 cursor-pointer bg-white dark:bg-ngo-dark-surface"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div ref={blogsScrollRef} className="flex overflow-x-auto pb-6 gap-6 md:gap-8 snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 scrollbar-thin scrollbar-thumb-primary-blue/20 scrollbar-track-transparent">
            {posts.slice(0, 2).map((post) => (
              <div
                key={post.id}
                className="w-[280px] sm:w-[320px] md:w-[380px] min-h-[460px] md:min-h-[500px] shrink-0 snap-start bg-white dark:bg-ngo-dark-surface border border-light-border dark:border-ngo-dark-border/80 text-left flex flex-col justify-between transition-all hover:shadow-md hover:border-primary-blue dark:hover:border-sky-blue group"
              >
                <div>
                  <div className="relative w-full h-48 overflow-hidden bg-light-surface dark:bg-deep-navy/40">
                    <img
                      src={post.featuredImage}
                      alt={locale === 'en' ? post.titleEn : post.titleNe}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="text-[10px] font-mono font-bold tracking-wider bg-primary-blue/90 text-white dark:bg-sky-blue/90 dark:text-deep-navy px-2.5 py-1 uppercase">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 md:p-8 space-y-3">
                    <span className="text-[10px] font-mono text-text-muted">
                      {post.publishedAt}
                    </span>
                    <h3 className="text-lg md:text-xl font-display font-bold text-deep-navy dark:text-text-light leading-tight group-hover:text-primary-blue dark:group-hover:text-sky-blue transition-colors">
                      {locale === 'en' ? post.titleEn : post.titleNe}
                    </h3>
                    <p className="text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed line-clamp-3">
                      {locale === 'en' ? post.excerptEn : post.excerptNe}
                    </p>
                  </div>
                </div>
                <div className="px-6 md:px-8 pt-0 pb-10 bg-white dark:bg-ngo-dark-surface flex justify-between items-center">
                  <button
                    onClick={() => {
                      setSelectedSlug(post.slug);
                      setActiveTab('blog');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary-blue dark:text-sky-blue hover:text-deep-navy dark:hover:text-white cursor-pointer btn-interactive"
                  >
                    <span>{t.common.read_more}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] font-mono text-text-muted">
                    {post.author}
                  </span>
                </div>
              </div>
            ))}

            {/* Dynamic View All Blogs Card */}
            <div
              onClick={() => {
                setActiveTab('blog');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-[280px] sm:w-[320px] md:w-[380px] shrink-0 snap-start bg-light-bg/40 dark:bg-[#111A2D]/40 border-2 border-dashed border-primary-blue/30 dark:border-sky-blue/30 hover:border-primary-blue dark:hover:border-sky-blue text-left flex flex-col justify-between p-6 md:p-8 cursor-pointer transition-all hover:bg-light-bg/50 dark:hover:bg-ngo-dark-surface hover:shadow-md group relative rounded-none min-h-[460px] md:min-h-[500px]"
            >
              <div className="flex flex-col h-full justify-between space-y-8">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full border border-primary-blue/10 dark:border-sky-blue/10 bg-primary-blue/5 dark:bg-sky-blue/5 flex items-center justify-center text-primary-blue dark:text-sky-blue group-hover:scale-110 transition-transform duration-300">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase font-bold text-primary-blue dark:text-sky-blue tracking-wider">
                      {locale === 'en' ? 'EXPANDED KNOWLEDGE BASE' : 'समग्र सिकाई तथा रिपोर्टहरू'}
                    </span>
                    <h3 className="text-lg md:text-xl font-display font-bold text-deep-navy dark:text-text-light leading-tight group-hover:text-primary-blue dark:group-hover:text-sky-blue transition-colors">
                      {locale === 'en' ? 'Access All Blogs & Field Statements' : 'सबै ब्लग, रिपोर्ट तथा वकालत अपडेटहरू'}
                    </h3>
                    <p className="text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed line-clamp-4">
                      {locale === 'en'
                        ? 'Explore our systematic advocacy logs, municipal compliance updates, workshops, and educational reports in detail.'
                        : 'नगरपालिका अनुपालन, अपाङ्गता अधिकार कार्यगोष्ठी र हाम्रो वकालत अभियानका प्रत्येक रिपोर्टहरू पूर्ण रुपमा पढ्नुहोला।'}
                    </p>
                  </div>
                </div>
                
                <div className="pt-0 pb-2 flex items-center justify-between text-primary-blue dark:text-sky-blue text-xs font-bold uppercase tracking-wider">
                  <span>{locale === 'en' ? 'View Directory' : 'डाइरेक्टरी हेर्नुहोस्'}</span>
                  <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: EMPOWERING TESTIMONIALS (NO PITY WORDING) */}
      <section className="bg-light-bg dark:bg-ngo-dark-bg/30 pt-[7rem] pb-[7rem] border-b border-light-border dark:border-ngo-dark-border">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-[7rem] gap-6 text-left border-b border-light-border dark:border-ngo-dark-border/40 pt-[2.5rem] pb-[2.5rem]">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-deep-navy dark:text-text-light tracking-tight">
                {locale === 'en' ? 'Narratives of Real Leadership' : 'नेतृत्व तथा दृढताका अनुभवहरू'}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Primary Quote Column (8/12 layout) */}
            <div className="lg:col-span-8 bg-light-surface dark:bg-ngo-dark-surface border border-light-border dark:border-ngo-dark-border p-8 md:p-12 relative text-left">
              <Quote className="absolute top-6 right-6 w-16 h-16 text-primary-blue/5 dark:text-sky-blue/5 pointer-events-none" />
              
              <p className="text-base md:text-lg italic text-deep-navy dark:text-text-light leading-relaxed mb-6">
                "{locale === 'en' ? testimonials[activeTestimonialIdx]?.quoteEn : testimonials[activeTestimonialIdx]?.quoteNe}"
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-light-border dark:border-ngo-dark-border/60">
                <div className="w-12 h-12 bg-primary-blue text-white flex items-center justify-center font-display font-extrabold text-sm border-2 border-white dark:border-ngo-dark-border">
                  {testimonials[activeTestimonialIdx]?.authorName.substring(0, 2)}
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-deep-navy dark:text-text-light">
                    {testimonials[activeTestimonialIdx]?.authorName}
                  </h4>
                  <p className="text-xs text-text-muted dark:text-text-light-muted">
                    {testimonials[activeTestimonialIdx]?.location} •{' '}
                    <span className="text-primary-blue dark:text-sky-blue font-bold">
                      {locale === 'en' ? testimonials[activeTestimonialIdx]?.programNameEn : testimonials[activeTestimonialIdx]?.programNameNe}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Selection Selector (4/12 layout) */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <span className="text-xs uppercase font-extrabold text-text-muted dark:text-text-light-muted text-left mb-1 block">
                {locale === 'en' ? 'Dignity Accounts' : 'सम्बद्ध सफलताका कथाहरू'}
              </span>
              {testimonials.map((test, idx) => (
                <button
                  key={test.id}
                  onClick={() => setActiveTestimonialIdx(idx)}
                  className={`
                    w-full p-4 border text-left transition-all rounded-none cursor-pointer
                    ${activeTestimonialIdx === idx
                      ? 'bg-light-surface dark:bg-ngo-dark-surface border-primary-blue dark:border-sky-blue ring-2 ring-primary-blue/10 dark:ring-sky-blue/10'
                      : 'bg-light-surface/60 dark:bg-ngo-dark-surface/40 border-light-border dark:border-ngo-dark-border/50 hover:border-primary-blue'
                    }
                  `}
                  aria-pressed={activeTestimonialIdx === idx}
                >
                  <h4 className={`text-xs font-bold ${activeTestimonialIdx === idx ? 'text-primary-blue dark:text-sky-blue' : 'text-text-dark dark:text-text-light'}`}>
                    {test.authorName}
                  </h4>
                  <p className="text-[10px] text-text-muted dark:text-text-light-muted mt-0.5 line-clamp-1">
                    {test.location} • {locale === 'en' ? test.programNameEn : test.programNameNe}
                  </p>
                </button>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 6: DYNAMIC DIRECT-IMPACT TRANSPARENCY ESTIMATOR */}
      <section
        id="transparency-estimator"
        className="bg-light-surface dark:bg-deep-navy text-text-dark dark:text-text-light pt-[7rem] pb-[7rem] border-b border-light-border dark:border-ngo-dark-border relative overflow-hidden"
      >
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 z-10 relative">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-[7rem] gap-6 text-left border-b border-light-border dark:border-ngo-dark-border/40 pt-[2.5rem] pb-[2.5rem]">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-deep-navy dark:text-text-light tracking-tight leading-tight">
                {textDict.estimatorTitle}
              </h2>
            </div>
            {/* Ledger reference */}
            <div className="flex items-center gap-2 bg-light-bg dark:bg-ngo-dark-surface px-4 py-2 border border-light-border dark:border-ngo-dark-border">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#059669]">
                {locale === 'en' ? 'Ledger V2 Certified' : 'श्रेणी-१ प्रमाणित'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Left Box: Allocation Controls (5/12) */}
            <div className="lg:col-span-5 bg-light-bg dark:bg-ngo-dark-surface/40 border border-light-border dark:border-ngo-dark-border p-6 md:p-8 flex flex-col justify-between">
              
              <div className="space-y-6">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs uppercase font-extrabold text-text-muted dark:text-text-light-muted tracking-wide">
                    {locale === 'en' ? 'Select Funding Allocation' : 'सहयोग रकम चयन गर्नुहोस्'}
                  </span>
                  {/* Dynamic absolute price reader in Monospace */}
                  <div className="text-4xl font-mono font-extrabold text-primary-blue dark:text-sky-blue flex items-center gap-1">
                    <span className="text-2xl font-light">$</span>
                    <span>{estimateAmount}</span>
                    <span className="text-xs font-sans text-text-muted font-normal ml-1">USD</span>
                  </div>
                </div>

                {/* Main range input slider */}
                <div className="space-y-2 py-2">
                  <input
                    type="range"
                    min="10"
                    max="1000"
                    step="5"
                    value={estimateAmount}
                    onChange={(e) => setEstimateAmount(Number(e.target.value))}
                    className="w-full h-2 bg-light-border dark:bg-ngo-dark-border rounded-lg appearance-none cursor-pointer accent-primary-blue dark:accent-sky-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/30"
                    aria-label={locale === 'en' ? 'Allocation Slider' : 'सहयोग मापन स्लाइडर'}
                  />
                  <div className="flex justify-between text-[10px] font-mono text-text-muted">
                    <span>$10</span>
                    <span>$250</span>
                    <span>$500</span>
                    <span>$1000</span>
                  </div>
                </div>

                {/* Multi Preset Quick-Allocation Option Pins */}
                <div className="space-y-2">
                  <span className="block text-[10.5px] uppercase font-bold text-text-muted dark:text-text-light-muted tracking-wider">
                    {locale === 'en' ? 'Quick Options (USD)' : 'द्रुत विकल्पहरू (अमेरिकी डलर)'}
                  </span>
                  <div className="grid grid-cols-5 gap-2">
                    {[15, 35, 100, 250, 500].map((presetVal) => (
                      <button
                        key={presetVal}
                        onClick={() => setEstimateAmount(presetVal)}
                        className={`
                          py-2.5 text-xs font-mono font-semibold border rounded-none cursor-pointer transition-all active:scale-[0.97] btn-interactive
                          ${estimateAmount === presetVal
                            ? 'bg-primary-blue border-primary-blue text-white dark:bg-sky-blue dark:text-deep-navy dark:border-sky-blue font-bold'
                            : 'bg-white dark:bg-ngo-dark-surface/80 border-light-border dark:border-ngo-dark-border hover:border-primary-blue text-text-dark dark:text-text-light'
                          }
                        `}
                      >
                        ${presetVal}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom direct configurations */}
                <div className="space-y-2 pt-1 border-t border-light-border dark:border-ngo-dark-border/40">
                  <label htmlFor="custom-est-inp" className="block text-[10.5px] uppercase font-bold text-text-muted dark:text-text-light-muted tracking-wider">
                    {textDict.customInput}
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono font-semibold text-text-muted">$</span>
                    <input
                      id="custom-est-inp"
                      type="number"
                      min="10"
                      max="10000"
                      value={estimateAmount || ''}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setEstimateAmount(val > 10000 ? 10000 : val);
                      }}
                      className="w-full bg-white dark:bg-ngo-dark-surface/50 border border-light-border dark:border-ngo-dark-border text-xs font-mono pl-7 pr-4 py-2.5 focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue text-text-dark dark:text-text-light"
                      placeholder="Custom Amount"
                    />
                  </div>
                </div>

              </div>

              {/* Subtitle / Verification Ledger Link */}
              <div className="mt-8 pt-4 border-t border-light-border dark:border-ngo-dark-border/50 text-[10.5px] text-text-muted dark:text-text-light-muted flex items-start gap-2">
                <Info className="w-4 h-4 text-primary-blue dark:text-sky-blue shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  {textDict.taxCompliantSign}
                </p>
              </div>

            </div>

            {/* Right Box: Bento Grid Outputs (7/12) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Card A: Books printed */}
              <div className="border border-light-border dark:border-ngo-dark-border bg-white dark:bg-ngo-dark-surface p-6 flex flex-col justify-between transition-all hover:border-primary-blue dark:hover:border-sky-blue">
                <div className="space-y-3">
                  <div className="w-9 h-9 border border-light-border dark:border-ngo-dark-border bg-light-bg dark:bg-deep-navy/30 flex items-center justify-center text-primary-blue dark:text-sky-blue">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs uppercase font-extrabold text-text-muted dark:text-text-light-muted tracking-wider">
                    {textDict.calculatedBooks}
                  </h4>
                  <p className="text-xs text-text-muted dark:text-text-light-muted leading-relaxed">
                    {locale === 'en'
                      ? 'Durable sensory literature featuring dual Braille, tactile line icons, and simplified sign scripts designed to foster early reading.'
                      : 'बहु-संवेदी वा स्पर्श संकेत पाठ्यपुस्तिका मुद्रण, जसले दृष्टिविहीन वा बहिरा बालबालिकाको प्रारम्भिक साक्षरता स्तर सुधार गर्दछ।'}
                  </p>
                </div>
                <div className="pt-6 border-t border-light-border dark:border-ngo-dark-border/40 flex items-baseline justify-between mt-3">
                  <span className="text-[10px] font-mono uppercase text-text-muted">Target Qty</span>
                  <span className="text-3xl font-mono font-extrabold text-primary-blue dark:text-sky-blue">
                    {booksCalculated}
                  </span>
                </div>
              </div>

              {/* Card B: Hot school meals */}
              <div className="border border-light-border dark:border-ngo-dark-border bg-white dark:bg-ngo-dark-surface p-6 flex flex-col justify-between transition-all hover:border-primary-blue dark:hover:border-sky-blue">
                <div className="space-y-3">
                  <div className="w-9 h-9 border border-light-border dark:border-ngo-dark-border bg-light-bg dark:bg-deep-navy/30 flex items-center justify-center text-primary-blue dark:text-sky-blue">
                    <Heart className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs uppercase font-extrabold text-text-muted dark:text-text-light-muted tracking-wider">
                    {textDict.calculatedMeals}
                  </h4>
                  <p className="text-xs text-text-muted dark:text-text-light-muted leading-relaxed">
                    {locale === 'en'
                      ? 'Nutrient-rich hot midday meals prepared in compliant school kitchens, fostering student retention and physical development.'
                      : 'विद्यालय खाजा कार्यक्रम अनुरुप विशेष विद्यालय भान्सामा तयार पारिने पोषिलो तातो दिवा खाजा, जसले विद्यार्थी निरन्तरता बढाउँछ।'}
                  </p>
                </div>
                <div className="pt-6 border-t border-light-border dark:border-ngo-dark-border/40 flex items-baseline justify-between mt-3">
                  <span className="text-[10px] font-mono uppercase text-text-muted">Meals Served</span>
                  <span className="text-3xl font-mono font-extrabold text-[#111A2D] dark:text-sky-blue">
                    {mealsCalculated}
                  </span>
                </div>
              </div>

              {/* Card C: Sign Language hours */}
              <div className="border border-light-border dark:border-ngo-dark-border bg-white dark:bg-ngo-dark-surface p-6 flex flex-col justify-between transition-all hover:border-primary-blue dark:hover:border-sky-blue">
                <div className="space-y-3">
                  <div className="w-9 h-9 border border-light-border dark:border-ngo-dark-border bg-light-bg dark:bg-deep-navy/30 flex items-center justify-center text-primary-blue dark:text-sky-blue">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs uppercase font-extrabold text-text-muted dark:text-text-light-muted tracking-wider">
                    {textDict.calculatedTutors}
                  </h4>
                  <p className="text-xs text-text-muted dark:text-text-light-muted leading-relaxed">
                    {locale === 'en'
                      ? 'Direct contact hours with licensed speech-language orthopedists, sign-instructors, and special educators to spark leadership.'
                      : 'विषयगत अनुशासित बहिरा शिक्षकहरू र सांकेतिक भाषा प्रशिक्षकहरू मार्फत दिइने प्रत्यक्ष विशेषज्ञ सांकेतिक भाषा कक्षाहरू।'}
                  </p>
                </div>
                <div className="pt-6 border-t border-light-border dark:border-ngo-dark-border/40 flex items-baseline justify-between mt-3">
                  <span className="text-[10px] font-mono uppercase text-text-muted">Total Hours</span>
                  <span className="text-3xl font-mono font-extrabold text-[#111A2D] dark:text-sky-blue">
                    {tutorsCalculated}
                  </span>
                </div>
              </div>

              {/* Card D: Entrepreneurship / Vocational Seed Guidance */}
              <div className="border border-light-border dark:border-ngo-dark-border bg-white dark:bg-ngo-dark-surface p-6 flex flex-col justify-between transition-all hover:border-primary-blue dark:hover:border-sky-blue">
                <div className="space-y-3">
                  <div className="w-9 h-9 border border-light-border dark:border-ngo-dark-border bg-light-bg dark:bg-deep-navy/30 flex items-center justify-center text-primary-[#1E3A8A] dark:text-sky-blue">
                    <Award className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs uppercase font-extrabold text-text-muted dark:text-text-light-muted tracking-wider">
                    {locale === 'en' ? 'Livelihood & Tailoring Support' : 'विशेष जीविकोपार्जन तथा लघु उद्यम'}
                  </h4>
                  <p className="text-xs text-text-muted dark:text-text-light-muted leading-relaxed">
                    {locale === 'en'
                      ? 'Procurement of customized adaptive sewing equipment or material grants, laying self-employment foundations for disabled youth.'
                      : 'अपाङ्गता अनुकूलित मेसिन, औजार वा स्वरोजगार उद्यम सुरु गर्न प्रदान गरिने सानो आकारको विउ पूँजी वा प्रविधि सहयोग सहायता।'}
                  </p>
                </div>
                <div className="pt-6 border-t border-light-border dark:border-ngo-dark-border/40 flex items-baseline justify-between mt-3">
                  <span className="text-[10px] font-mono uppercase text-text-muted font-bold">Youth Assisted</span>
                  <span className="text-3xl font-mono font-extrabold text-primary-[#1E3A8A] dark:text-sky-blue">
                    {Math.max(1, Math.floor(estimateAmount / 25))}
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* SECTION 7: GET INVOLVED SECTION */}
      <section
        id="get-involved"
        className="bg-light-bg dark:bg-ngo-dark-bg/20 pt-[7rem] pb-[7rem] border-b border-light-border dark:border-ngo-dark-border"
      >
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-[7rem] gap-6 text-left border-b border-light-border dark:border-ngo-dark-border/40 pt-[2.5rem] pb-[2.5rem]">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-deep-navy dark:text-text-light tracking-tight leading-tight">
                {locale === 'en' ? 'Co-Build an Accessible Nepal Across Districts' : 'नेपालभर सर्वव्यापी पहुँच पुर्‍याउन सघाउनुहोस्'}
              </h2>
            </div>
          </div>

          {/* Three Column Actions: Donate, Volunteer, Partner */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
            
            {/* COLUMN A: Resource Allocation (Donate) */}
            <div className="border border-light-border dark:border-ngo-dark-border bg-white dark:bg-[#111A2D] p-6 md:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-primary-blue dark:text-sky-blue block uppercase tracking-widest">[ 01 ]</span>
                <h3 className="text-lg md:text-xl font-display font-bold text-deep-navy dark:text-text-light">
                  {locale === 'en' ? 'Direct Allocation (Donate)' : 'सहयोग विनियोजन (दान)'}
                </h3>
                <p className="text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed">
                  {locale === 'en'
                    ? "Directly sponsor physical school transformations, tactile Braille reader procurement, or entrepreneurial seed grants for out-of-work disabled youths."
                    : "शैक्षिक संस्थामा ह्विलचियर ¥याम्प निर्माण, स्पर्श वा ब्रेल पाठ्यसामग्री मुद्रण तथा विपन्न अपाङ्गता भएका स्वरोजगार युवालाई आवश्यक कच्चा पदार्थ सहयोग।"}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-light-border dark:border-ngo-dark-border/40">
                <button
                  onClick={() => {
                    setActiveTab('donate');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full text-center py-3 bg-primary-blue text-white dark:bg-sky-blue dark:text-deep-navy text-xs font-bold uppercase tracking-wider rounded-none hover:bg-deep-navy dark:hover:bg-white transition-colors cursor-pointer"
                >
                  {locale === 'en' ? 'Initiate Bank Transfer' : 'बैंकिङ्ग विवरण हेर्नुहोस्'}
                </button>
              </div>
            </div>

            {/* COLUMN B: Skill Transfers (Volunteer Application with Interactive submission form) */}
            <div className="border border-light-border dark:border-ngo-dark-border bg-white dark:bg-[#111A2D] p-6 md:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-primary-blue dark:text-sky-blue block uppercase tracking-widest">[ 02 ]</span>
                <h3 className="text-lg md:text-xl font-display font-bold text-deep-navy dark:text-text-light">
                  {locale === 'en' ? 'Become a Volunteer' : 'स्वयंसेवक बन्नुहोस्'}
                </h3>
                
                {volSubmitted ? (
                  <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-300 dark:border-emerald-800 p-4 text-xs text-emerald-800 dark:text-emerald-400">
                    <span className="font-bold uppercase tracking-wider block mb-1">Application Logged!</span>
                    {locale === 'en' 
                      ? 'Thank you for co-building an accessible Nepal. DFAO special educators will map your coordination details.' 
                      : 'आवेदन दर्ता भएको छ। हामी छिट्टै तपाईंसँग सम्पर्क गरी स्वयम्सेवा अभिमुखीकरण मिलाउनेछौँ।'}
                  </div>
                ) : (
                  <form onSubmit={handleVolunteerForm} className="space-y-3 mt-2">
                    <div>
                      <label htmlFor="vol-name" className="sr-only">Your Name</label>
                      <input
                        id="vol-name"
                        type="text"
                        required
                        placeholder={locale === 'en' ? 'Full Name' : 'तपाईंको नाम'}
                        value={volName}
                        onChange={(e) => setVolName(e.target.value)}
                        className="w-full bg-light-bg dark:bg-deep-navy border border-light-border dark:border-ngo-dark-border text-xs px-3 py-2 focus:outline-none focus:border-primary-blue"
                      />
                    </div>
                    <div>
                      <label htmlFor="vol-skill" className="sr-only">Your interest area</label>
                      <select
                        id="vol-skill"
                        value={volSkill}
                        onChange={(e) => setVolSkill(e.target.value)}
                        className="w-full bg-light-bg dark:bg-deep-navy border border-light-border dark:border-ngo-dark-border text-xs px-3 py-2 focus:outline-none focus:border-primary-blue"
                      >
                        <option value="audits">{locale === 'en' ? 'Ramp Accessibility Audits' : 'पहुँच अडिट र र्‍याम्प नाप'}</option>
                        <option value="education">{locale === 'en' ? 'Sign Tutoring Assist' : 'सांकेतिक भाषा तथा शिक्षण सहयोग'}</option>
                        <option value="vocational">{locale === 'en' ? 'Adaptive Livelihoods help' : 'विशेष सीप उद्यम मार्गदर्शन'}</option>
                      </select>
                    </div>
                    <div className="flex gap-2">
                      <label htmlFor="vol-email" className="sr-only">Your contact details</label>
                      <input
                        id="vol-email"
                        type="text"
                        required
                        placeholder={locale === 'en' ? 'Contact Email / Phone' : 'सम्पर्क फोन / इमेल'}
                        value={volEmail}
                        onChange={(e) => setVolEmail(e.target.value)}
                        className="w-full bg-light-bg dark:bg-deep-navy border border-light-border dark:border-ngo-dark-border text-xs px-3 py-2 focus:outline-none focus:border-primary-blue"
                      />
                      <button
                        type="submit"
                        className="bg-primary-blue text-white dark:bg-sky-blue dark:text-deep-navy px-4 text-xs font-bold uppercase tracking-wider cursor-pointer font-mono hover:bg-deep-navy"
                      >
                        SUBMIT
                      </button>
                    </div>
                  </form>
                )}

                <p className="text-xs text-text-muted dark:text-text-light-muted leading-relaxed">
                  {locale === 'en'
                    ? "Deliver core skill transfers in sign-tutoring class, audit ramp levels, or translate audio description logs. Volunteers co-create genuine functional advances."
                    : "विद्यालयमा शैक्षिक सहायता, दृष्टिविहीनका लागि श्रव्य सामग्री रूपान्तरण, वा विद्यालय भवनको र्‍याम्प अडिट सम्बन्धी महत्वपूर्ण स्वयम्सेवा।"}
                </p>
              </div>
            </div>

            {/* COLUMN C: Compliance Partners (Partner) */}
            <div className="border border-light-border dark:border-ngo-dark-border bg-white dark:bg-[#111A2D] p-6 md:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-primary-blue dark:text-sky-blue block uppercase tracking-widest">[ 03 ]</span>
                <h3 className="text-lg md:text-xl font-display font-bold text-deep-navy dark:text-text-light">
                  {locale === 'en' ? 'Corporate & Civic Partners' : 'साझेदारी र प्राविधिक परामर्श'}
                </h3>
                <p className="text-xs md:text-sm text-text-muted dark:text-text-light-muted leading-relaxed">
                  {locale === 'en'
                    ? "DFAO offers specialized accessibility audit counseling, blueprint reviews, and sensitivity seminars targeting schools, hospitals, bank offices, and urban wards."
                    : "डिएफएओले विभिन्न व्यावसायिक भवन, अस्पताल, बैंक वा स्थानीय वडा कार्यालयहरूका लागि भौतिक पहुँचयोग्यता नक्शा पास र पूर्वाधार अडिट सेवा प्रदान गर्दछ।"}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-light-border dark:border-ngo-dark-border/40">
                <button
                  onClick={() => {
                    setActiveTab('about');
                    setTimeout(() => {
                      const fm = document.getElementById('contact-form-anchor');
                      if (fm) fm.scrollIntoView({ behavior: 'smooth' });
                    }, 200);
                  }}
                  className="w-full text-center py-3 border-2 border-primary-blue dark:border-sky-blue text-primary-blue dark:text-sky-blue text-xs font-bold uppercase tracking-wider rounded-none hover:bg-primary-blue hover:text-white dark:hover:bg-sky-blue dark:hover:bg-deep-navy transition-all cursor-pointer"
                >
                  {locale === 'en' ? 'Request Joint Accessibility Audit' : 'अडिट तथा परामर्श फारम'}
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 8: SUPPORTIVE & REGULATING BODIES (PARTNERS LOGOS) */}
      <section className="bg-light-bg dark:bg-ngo-dark-bg/25 py-12 md:py-16 text-center border-b border-light-border dark:border-ngo-dark-border overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="text-[11px] font-bold text-text-muted dark:text-text-light-muted uppercase tracking-widest mb-4">
            {locale === 'en' ? 'Supported & Regulated By' : 'नेपाल सरकार सम्बद्ध नियमन तथा सहयोग साझेदारहरू'}
          </div>

          {/* Infinite scrolling block wrapper */}
          <div className="relative w-full overflow-hidden py-3 bg-white dark:bg-ngo-dark-surface/30 border border-light-border dark:border-ngo-dark-border/65">
            <div className="animate-marquee whitespace-nowrap flex items-center gap-12 select-none" tabIndex={0}>
              {/* First Set of Partners */}
              {partners.map((p, idx) => (
                <a
                  key={`p-set1-${p.id}-${idx}`}
                  href={p.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2 shrink-0 hover:text-primary-blue dark:hover:text-sky-blue transition-colors focus:outline-none focus:underline"
                >
                  <div className="w-8 h-8 rounded-full bg-primary-blue/10 dark:bg-sky-blue/10 flex items-center justify-center font-bold text-xs font-mono text-primary-blue dark:text-sky-blue border border-primary-blue/20">
                    {p.name.substring(0, 1)}
                  </div>
                  <span className="text-xs font-semibold font-display text-text-dark dark:text-text-light">
                    {p.name}
                  </span>
                </a>
              ))}
              {/* Additional highly credible partners */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 shrink-0">
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/45 flex items-center justify-center font-bold text-xs text-emerald-700 dark:text-emerald-400 border border-emerald-300">
                  U
                </div>
                <span className="text-xs font-semibold font-display text-text-dark dark:text-text-light">
                  UNICEF Nepal
                </span>
              </div>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 shrink-0">
                <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-950/45 flex items-center justify-center font-bold text-xs text-amber-700 dark:text-amber-400 border border-amber-300">
                  M
                </div>
                <span className="text-xs font-semibold font-display text-text-dark dark:text-text-light">
                  Ministry of Women, Children & Senior Citizens
                </span>
              </div>

              {/* Second Set of Partners (Duplicated to form the infinite seamless loop) */}
              {partners.map((p, idx) => (
                <a
                  key={`p-set2-${p.id}-${idx}`}
                  href={p.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2 shrink-0 hover:text-primary-blue dark:hover:text-sky-blue transition-colors focus:outline-none focus:underline"
                >
                  <div className="w-8 h-8 rounded-full bg-primary-blue/10 dark:bg-sky-blue/10 flex items-center justify-center font-bold text-xs font-mono text-primary-blue dark:text-sky-blue border border-primary-blue/20">
                    {p.name.substring(0, 1)}
                  </div>
                  <span className="text-xs font-semibold font-display text-text-dark dark:text-text-light">
                    {p.name}
                  </span>
                </a>
              ))}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 shrink-0">
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/45 flex items-center justify-center font-bold text-xs text-emerald-700 dark:text-emerald-400 border border-emerald-300">
                  U
                </div>
                <span className="text-xs font-semibold font-display text-text-dark dark:text-text-light">
                  UNICEF Nepal
                </span>
              </div>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 shrink-0">
                <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-955/45 flex items-center justify-center font-bold text-xs text-amber-700 dark:text-amber-400 border border-amber-300">
                  M
                </div>
                <span className="text-xs font-semibold font-display text-text-dark dark:text-text-light">
                  Ministry of Women, Children & Senior Citizens
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLIANCE CREDENTIAL MODAL DIAGRAM (UN/UNICEF child-organization grade) */}
      {isCredsOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-navy/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop escape close click */}
          <div className="absolute inset-0 cursor-default" onClick={() => setIsCredsOpen(false)} />
          
          <div className="relative w-full max-w-2xl bg-light-surface dark:bg-ngo-dark-surface border border-light-border dark:border-ngo-dark-border text-text-dark dark:text-text-light p-6 md:p-8 rounded-none shadow-2xl overflow-y-auto max-h-[90vh] glass-strong text-left z-10 origin-center animate-[emil-scale-in_180ms_cubic-bezier(0.23,1,0.32,1)_forwards]">
            
            {/* Header */}
            <div className="flex items-start justify-between border-b border-light-border dark:border-ngo-dark-border pb-4 mb-6">
              <div>
                <h2 className="text-xl md:text-2xl font-serif font-bold text-deep-navy dark:text-text-light flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-emerald-600" />
                  {textDict.verifyTitle}
                </h2>
                <p className="text-xs text-text-muted dark:text-text-light-muted mt-1 leading-relaxed">
                  {textDict.verifySubtitle}
                </p>
              </div>
              <button
                onClick={() => setIsCredsOpen(false)}
                className="p-1 px-2 border border-light-border dark:border-ngo-dark-border text-xs font-mono font-bold hover:bg-light-bg dark:hover:bg-deep-navy text-text-muted dark:text-text-light-muted cursor-pointer shrink-0 btn-interactive"
              >
                ESC
              </button>
            </div>

            {/* Grid metrics list */}
            <div className="space-y-4">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-light-bg dark:bg-deep-navy/40 border border-light-border dark:border-ngo-dark-border">
                  <span className="text-[10px] font-mono uppercase text-primary-blue dark:text-sky-blue font-bold tracking-wide">
                    {textDict.registrationID}
                  </span>
                  <p className="text-base font-bold text-deep-navy dark:text-text-light mt-1">
                    Reg No. 440/067/068
                  </p>
                  <span className="inline-flex items-center gap-1 text-[9px] font-mono text-emerald-600 font-bold bg-emerald-50 dark:bg-ngo-dark-surface px-1.5 py-0.5 mt-2 border border-emerald-100 dark:border-ngo-dark-border/60">
                    <Check className="w-3 h-3" /> {textDict.verifyStatus}
                  </span>
                </div>

                <div className="p-4 bg-light-bg dark:bg-deep-navy/40 border border-light-border dark:border-ngo-dark-border">
                  <span className="text-[10px] font-mono uppercase text-primary-blue dark:text-sky-blue font-bold tracking-wide">
                    {textDict.swcAffiliation}
                  </span>
                  <p className="text-base font-bold text-deep-navy dark:text-text-light mt-1">
                    SWC Affiliation #30204
                  </p>
                  <span className="inline-flex items-center gap-1 text-[9px] font-mono text-emerald-600 font-bold bg-emerald-50 dark:bg-ngo-dark-surface px-1.5 py-0.5 mt-2 border border-emerald-100 dark:border-ngo-dark-border/60">
                    <Check className="w-3 h-3" /> {textDict.verifyStatus}
                  </span>
                </div>

                <div className="p-4 bg-light-bg dark:bg-deep-navy/40 border border-light-border dark:border-ngo-dark-border">
                  <span className="text-[10px] font-mono uppercase text-primary-blue dark:text-sky-blue font-bold tracking-wide">
                    {textDict.latestTaxAudit}
                  </span>
                  <p className="text-base font-bold text-deep-navy dark:text-text-light mt-1 text-emerald-600 dark:text-emerald-400">
                    Tax Clearance Approved
                  </p>
                  <span className="text-[10px] text-text-muted mt-1 block">Audit Firm: K.C. & Co (Registered Auditor - ICAN #7224)</span>
                </div>

                <div className="p-4 bg-light-bg dark:bg-deep-navy/40 border border-light-border dark:border-ngo-dark-border">
                  <span className="text-[10px] font-mono uppercase text-primary-blue dark:text-sky-blue font-bold tracking-wide">
                    {textDict.complianceRating}
                  </span>
                  <p className="text-base font-bold text-deep-navy dark:text-text-light mt-1">
                    91.5% Direct-to-Program Efficiency
                  </p>
                  <span className="text-[10px] text-text-muted mt-1 block">Governance Score: Tier-1 (Highly Compliant Rating)</span>
                </div>
              </div>

              {/* UN SDG Alignments column */}
              <div className="p-4 border border-light-border dark:border-ngo-dark-border bg-light-bg dark:bg-deep-navy/10">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-primary-blue dark:text-sky-blue mb-2">
                  {textDict.activeUNSDGs}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="p-2 border border-light-border dark:border-ngo-dark-border bg-light-surface dark:bg-ngo-dark-surface">
                    <span className="block text-xs font-mono font-extrabold text-[#D97706]">SDG 4</span>
                    <span className="text-[10px] text-text-muted block mt-0.5">{locale === 'en' ? 'Quality Bilingual Education' : 'गुणस्तरीय प्राथमिक सांकेतिक शिक्षा'}</span>
                  </div>
                  <div className="p-2 border border-light-border dark:border-ngo-dark-border bg-light-surface dark:bg-ngo-dark-surface">
                    <span className="block text-xs font-mono font-extrabold text-[#D97706]">SDG 8</span>
                    <span className="text-[10px] text-text-muted block mt-0.5">{locale === 'en' ? 'Adaptive Youth Livelihoods' : 'विशेष सीपमूलक स्वरोजगार तालिम'}</span>
                  </div>
                  <div className="p-2 border border-light-border dark:border-ngo-dark-border bg-light-surface dark:bg-ngo-dark-surface">
                    <span className="block text-xs font-mono font-extrabold text-[#D97706]">SDG 10</span>
                    <span className="text-[10px] text-text-muted block mt-0.5">{locale === 'en' ? 'Reduced Inequalities' : 'पूर्ण संवैधानिक अधिकार र समानता'}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom panel actions */}
            <div className="flex justify-end gap-3 border-t border-light-border dark:border-ngo-dark-border pt-5 mt-6">
              <button
                onClick={() => setIsCredsOpen(false)}
                className="w-full sm:w-auto px-6 py-2.5 bg-primary-blue text-white dark:bg-sky-blue dark:text-deep-navy text-xs font-bold uppercase tracking-wider rounded-none text-center hover:bg-deep-navy cursor-pointer"
                type="button"
              >
                {textDict.closeDossier}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
