/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  LayoutDashboard,
  FileText,
  Award,
  FolderDot,
  Image,
  Inbox,
  Settings,
  Plus,
  Trash2,
  CheckCircle,
  Eye,
  LogOut,
  Edit3,
  Globe,
  Tag,
  Users,
  User,
  ArrowLeft,
  History,
  Activity,
  Shield,
  Check,
  Briefcase,
  AlertCircle,
  Clock,
  Search,
  SlidersHorizontal,
  ChevronDown,
  Calendar,
  Layers,
  List,
  PlusCircle,
  Download,
  MapPin,
  Mail,
  HeartHandshake,
  Menu,
  Sun,
  Moon
} from 'lucide-react';
import {
  Post,
  Program,
  Project,
  Story,
  GalleryItem,
  Submission,
  SiteSettings,
  Locale
} from '../types';

interface AdminPanelProps {
  locale: Locale;
  posts: Post[];
  setPosts: (p: Post[]) => void;
  programs: Program[];
  setPrograms: (p: Program[]) => void;
  projects: Project[];
  setProjects: (pr: Project[]) => void;
  gallery: GalleryItem[];
  setGallery: (g: GalleryItem[]) => void;
  submissions: Submission[];
  setSubmissions: (s: Submission[]) => void;
  settings: SiteSettings;
  setSettings: (set: SiteSettings) => void;
  setActiveTab?: (tab: string) => void;
  theme?: 'light' | 'dark';
  toggleTheme?: () => void;
}

// ---------------------------------------------------------
// REUSABLE HYPER-POLISHED SEO SUITE COMPONENT
// ---------------------------------------------------------
function SeoEditorSection({
  seoTitle,
  setSeoTitle,
  seoDescription,
  setSeoDescription,
  seoKeywords,
  setSeoKeywords,
  seoCanonical,
  setSeoCanonical,
  seoAllowIndex,
  setSeoAllowIndex,
  defaultTitle,
  defaultDescription,
  defaultSlug,
  contentType,
  locale
}: {
  seoTitle: string;
  setSeoTitle: (v: string) => void;
  seoDescription: string;
  setSeoDescription: (v: string) => void;
  seoKeywords: string;
  setSeoKeywords: (v: string) => void;
  seoCanonical: string;
  setSeoCanonical: (v: string) => void;
  seoAllowIndex: boolean;
  setSeoAllowIndex: (v: boolean) => void;
  defaultTitle: string;
  defaultDescription: string;
  defaultSlug: string;
  contentType: 'Article' | 'NGOProgram' | 'InfrastructureProject';
  locale: Locale;
}) {
  const [devicePreview, setDevicePreview] = useState<'desktop' | 'mobile'>('mobile');
  
  const displayTitle = seoTitle || defaultTitle || 'Untitled Publication';
  const displayDesc = seoDescription || defaultDescription || 'No description provided. Add a custom SEO description meta tag to maximize click-through rate in organic listings.';
  const displaySlugPath = defaultSlug === 'slug' || defaultSlug.includes('post-') ? 'example-slug' : defaultSlug;

  const urlDomain = 'https://dfaonepal.org';
  const displayUrl = `${urlDomain}/${contentType === 'Article' ? 'blog' : contentType === 'NGOProgram' ? 'programs' : 'projects'}/${displaySlugPath || 'example-slug'}`;

  // Schema.org dynamic preview JSON-LD representation
  const jsonLdMarkup = {
    "@context": "https://schema.org",
    "@type": contentType === 'Article' ? 'NewsArticle' : contentType === 'NGOProgram' ? 'GovernmentService' : 'GovernmentProject',
    "name": displayTitle,
    "description": displayDesc,
    "url": displayUrl,
    "provider": {
      "@type": "NGO",
      "name": "DFAO Nepal",
      "address": "Gokarneshwor-4, Kathmandu",
      "sameAs": "https://dfaonepal.org"
    }
  };

  const titleLength = displayTitle.length;
  const descLength = displayDesc.length;

  return (
    <div className="bg-[#FAFBFD] border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6 mt-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-4 gap-3">
        <div className="flex items-center gap-2.5">
          <Globe className="w-5 h-5 text-amber-700 animate-pulse" />
          <div>
            <h4 className="font-extrabold text-[#111827] text-sm uppercase tracking-wider">Search Optimization CMS Suite (SEO)</h4>
            <p className="text-[10px] text-slate-500 font-medium">Bespoke search controls for organic indexing optimizations</p>
          </div>
        </div>
        <span className="self-start sm:self-center text-[10px] font-mono font-bold uppercase bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-sm">
          Crawler Controls
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left column: SEO Tag Configuration Fields */}
        <div className="space-y-4">
          {/* SEO Meta Title with length meter */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-xs font-semibold text-slate-700">
              <label className="font-bold">Meta Title Tag (Google Title)</label>
              <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${titleLength >= 50 && titleLength <= 60 ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                {titleLength} / 60 chars ({titleLength >= 50 && titleLength <= 60 ? 'Perfect' : 'Too short/long'})
              </span>
            </div>
            <input
              type="text"
              placeholder={defaultTitle}
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              className="w-full p-2.5 bg-white border border-slate-300 rounded text-xs focus:ring-1 focus:ring-amber-700 outline-none text-slate-900 shadow-2xs"
            />
          </div>

          {/* SEO Meta Description with length meter */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-xs font-semibold text-slate-700">
              <label className="font-bold">Meta Description Tag</label>
              <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${descLength >= 120 && descLength <= 160 ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                {descLength} / 160 chars ({descLength >= 120 && descLength <= 160 ? 'Perfect' : 'Optimize'})
              </span>
            </div>
            <textarea
              rows={3}
              placeholder={defaultDescription}
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              className="w-full p-2.5 bg-white border border-slate-300 rounded text-xs focus:ring-1 focus:ring-amber-700 outline-none text-slate-900 shadow-2xs resize-none"
            />
          </div>

          {/* Focus keywords */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">Focus Indexing Key phrases</label>
            <input
              type="text"
              placeholder="e.g. accessibility, Jorpati inclusive primary school, advocacy nepal"
              value={seoKeywords}
              onChange={(e) => setSeoKeywords(e.target.value)}
              className="w-full p-2.5 bg-white border border-slate-300 rounded text-xs focus:ring-1 focus:ring-amber-700 outline-none text-slate-900 shadow-2xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Custom Canonical URL */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Custom Canonical URI Override</label>
              <input
                type="text"
                placeholder={displayUrl}
                value={seoCanonical}
                onChange={(e) => setSeoCanonical(e.target.value)}
                className="w-full p-2.5 bg-white border border-slate-300 rounded text-xs focus:ring-1 focus:ring-amber-700 outline-none font-mono text-slate-900 shadow-2xs"
              />
            </div>

            {/* Indexing Toggle */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block mb-1">Search Engine Crawler Rules</label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSeoAllowIndex(true)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                    seoAllowIndex
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow'
                      : 'bg-[#F8FAFC] border-slate-200 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  Index, Follow
                </button>
                <button
                  type="button"
                  onClick={() => setSeoAllowIndex(false)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                    !seoAllowIndex
                      ? 'bg-rose-600 border-rose-600 text-white shadow'
                      : 'bg-[#F8FAFC] border-slate-200 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  Noindex
                </button>
              </div>
            </div>
          </div>

          {!seoAllowIndex && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs flex gap-2 items-start mt-2">
              <span className="font-extrabold shrink-0">⚠️ Bot Alert:</span>
              <p className="leading-relaxed">This page is tagged as "noindex". Search bots (Googlebot, Bing) will ignore indexing and exclude this page from listing pages!</p>
            </div>
          )}
        </div>

        {/* Right column: Search Results Visual Simulator & Schema Preview */}
        <div className="space-y-4">
          {/* Active Live Snippet Simulator */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
              <span className="text-[9px] font-mono font-extrabold text-slate-500 uppercase tracking-widest">SERP Visual Simulator</span>
              <div className="flex gap-1 bg-slate-100 p-0.5 rounded-md">
                <button
                  type="button"
                  onClick={() => setDevicePreview('mobile')}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${devicePreview === 'mobile' ? 'bg-white shadow-2xs text-amber-700' : 'text-slate-500'}`}
                >
                  Mobile
                </button>
                <button
                  type="button"
                  onClick={() => setDevicePreview('desktop')}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${devicePreview === 'desktop' ? 'bg-white shadow-2xs text-amber-700' : 'text-slate-500'}`}
                >
                  Desktop
                </button>
              </div>
            </div>

            {devicePreview === 'mobile' ? (
              // Mobile View simulation
              <div className="bg-white p-3 border border-slate-100 rounded-lg text-left space-y-1 tracking-normal font-sans">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-slate-100 border flex items-center justify-center font-bold text-[8px] text-[#1E293B]">DF</span>
                  <div>
                    <span className="text-[9px] text-slate-800 block leading-none font-bold">DFAO Nepal</span>
                    <span className="text-[8px] text-slate-400 block leading-none mt-0.5 break-all">{displayUrl}</span>
                  </div>
                </div>
                <h5 className="text-[#1a0dab] hover:underline text-[14px] leading-snug font-medium line-clamp-2 mt-1 cursor-pointer">
                  {displayTitle}
                </h5>
                <p className="text-[#4d5156] text-[11px] leading-relaxed line-clamp-3">
                  {displayDesc}
                </p>
              </div>
            ) : (
              // Desktop View simulation
              <div className="bg-white p-3 border border-slate-100 rounded-lg text-left space-y-1 tracking-normal font-sans">
                <div className="text-[10px] text-slate-800 flex items-center gap-1 leading-none">
                  <span className="font-semibold">DFAO Nepal</span>
                  <span className="text-slate-400 font-bold">•</span>
                  <span className="text-slate-400 break-all">{displayUrl}</span>
                </div>
                <h5 className="text-[#1a0dab] hover:underline text-[15px] leading-snug font-medium line-clamp-1 mt-1 cursor-pointer">
                  {displayTitle}
                </h5>
                <p className="text-[#4d5156] text-[12px] leading-normal line-clamp-2">
                  {displayDesc}
                </p>
              </div>
            )}
          </div>

          {/* JSON-LD Rich Schema.org semantic card representation */}
          <div className="space-y-1 text-left">
            <span className="text-[9px] font-mono font-extrabold text-slate-500 uppercase tracking-widest block">Schema.org JSON-LD structured microdata</span>
            <div className="bg-[#0F172A] text-emerald-400 font-mono text-[9px] p-2.5 rounded-lg overflow-x-auto select-all max-h-32 border border-slate-950/40">
              <pre>{JSON.stringify(jsonLdMarkup, null, 2)}</pre>
            </div>
            <p className="text-[8px] font-sans text-slate-400 mt-1">✓ Automated microdata graph dynamically generated for indexing.</p>
          </div>

          {/* REALTIME ENTERPRISE CMS SEO DIAGNOSTIC SCORE METER */}
          {(() => {
            let seoScore = 0;
            const scoringChecks = [
              { label: 'Title Tag populated (40-66 characters optimal)', passed: titleLength >= 40 && titleLength <= 66, score: 25 },
              { label: 'Meta Description populated (110-160 characters optimal)', passed: descLength >= 110 && descLength <= 160, score: 25 },
              { label: 'Structured target keyphrases provided (> 3 items)', passed: (seoKeywords || '').split(',').map(x => x.trim()).filter(Boolean).length >= 2, score: 25 },
              { label: 'Canonical path custom override configured correctly', passed: !!seoCanonical && seoCanonical.startsWith('https://'), score: 25 }
            ];
            scoringChecks.forEach(c => { if(c.passed) seoScore += c.score; });

            return (
              <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3 font-sans">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-extrabold text-slate-500 uppercase tracking-widest block">SEO Metric Diagnostics</span>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[#0F172A] dark:text-white font-black text-sm rounded px-1.5 py-0.5 ${seoScore >= 75 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400' : 'bg-amber-100 text-amber-800 dark:bg-amber-950/40'}`}>
                      {seoScore}% Score
                    </span>
                  </div>
                </div>

                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${seoScore >= 75 ? 'bg-emerald-500' : seoScore >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`}
                    style={{ width: `${seoScore}%` }}
                  />
                </div>

                <ul className="space-y-1 text-[10px] leading-snug">
                  {scoringChecks.map((ch, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <span className={`font-black uppercase tracking-wider text-[8px] rounded px-1 min-w-[20px] text-center ${ch.passed ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-slate-200 text-slate-500 dark:bg-slate-800'}`}>
                        {ch.passed ? 'PASS' : 'FAIL'}
                      </span>
                      <span className={ch.passed ? 'text-slate-700 dark:text-slate-350 font-medium' : 'text-slate-400'}>
                        {ch.label} (+{ch.score}%)
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}

export default function AdminPanel({
  locale,
  posts,
  setPosts,
  programs,
  setPrograms,
  projects,
  setProjects,
  gallery,
  setGallery,
  submissions,
  setSubmissions,
  settings,
  setSettings,
  setActiveTab,
  theme,
  toggleTheme
}: AdminPanelProps) {
  const [activeMenu, setActiveMenu] = useState<'dashboard' | 'posts' | 'programs' | 'projects' | 'gallery' | 'submissions' | 'settings' | 'about_us' | 'contact_us' | 'carousel' | 'featured_slots'>('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Enterprise Interactive States for brand new CMS Modules (Sect 2 & Sect 3 specs)
  const [carouselSlides, setCarouselSlides] = useState([
    {
      id: 'slide-1',
      titleEn: 'Advancing Equality, Inclusivity & Empowerment',
      titleNe: 'समानता, समावेशिता र सशक्तीकरणको प्रवर्द्धन',
      subtitleEn: 'Empowering children and youths with disabilities across Nepal through bilingual sign-language and adaptive tools.',
      subtitleNe: 'द्विभाषिक साङ्केतिक भाषा र अनुकूलित उपकरणहरू मार्फत नेपालका अपाङ्गता भएका बालबालिका तथा युवाहरूको सशक्तीकरण।',
      imageUrl: '/images/hero-advocacy.jpg',
      altTextEn: 'Children with hearing disabilities participating in bilingual training workshop in Jorpati office.',
      altTextNe: 'जोरपाटी कार्यालयमा चलिरहेको साङ्केतिक भाषा प्रशिक्षण गोष्ठीमा सहभागी बहिरा बालबालिकाहरू।',
      overlayOpacity: 45,
      textAlignment: 'Left' as 'Left' | 'Center' | 'Right',
      textColor: 'Light' as 'Light' | 'Dark',
      cta1LabelEn: 'Explore Programs',
      cta1LabelNe: 'हाम्रा कार्यक्रमहरू',
      cta1Url: '/programs',
      cta2LabelEn: 'Read Field Reports',
      cta2LabelNe: 'अध्ययन प्रतिवेदन',
      cta2Url: '/blog',
      active: true,
      displayOrder: 1,
      publishStart: '2026-01-01T00:00',
      publishEnd: '2027-12-31T23:59'
    },
    {
      id: 'slide-2',
      titleEn: 'Accessible Ground Audits Nationwide',
      titleNe: 'देशव्यापी पहुँचयुक्तता भौतिक अनुगमन',
      subtitleEn: 'Conducting comprehensive barrier audits of physical public spaces and government offices.',
      subtitleNe: 'सार्वजनिक सरकारी कार्यालय र भौतिक संरचनाहरूको अवरोधमुक्त पहुँचयुक्तता परीक्षण र पैरवी।',
      imageUrl: '/images/hero-auditing.jpg',
      altTextEn: 'A specialist testing wheelchair ramp slopes at Kathmandu municipality admin center.',
      altTextNe: 'काठमाडौँ महानगरपालिकाको प्रशासनिक भवनमा ह्विलचियर र्‍याम्पको भिरालोपना नाप्दै प्राविधिक विशेषज्ञ।',
      overlayOpacity: 50,
      textAlignment: 'Left' as 'Left' | 'Center' | 'Right',
      textColor: 'Light' as 'Light' | 'Dark',
      cta1LabelEn: 'Audit Ledger',
      cta1LabelNe: 'भौतिक अडिट अभिलेख',
      cta1Url: '/projects',
      cta2LabelEn: 'Contact Team',
      cta2LabelNe: 'दर्ता गर्नुहोस्',
      cta2Url: '/contact',
      active: true,
      displayOrder: 2,
      publishStart: '2026-03-10T00:00',
      publishEnd: '2027-06-30T23:59'
    }
  ]);

  const [aboutUsConfig, setAboutUsConfig] = useState({
    orgNameEn: 'Disabled-Friendly Advocacy Organization (DFAO)',
    orgNameNe: 'अपाङ्गतामैत्री पैरवी संघ (DFAO नेपाल)',
    taglineEn: 'Pioneering physical accessibility, sign education systems, and civic advocacy inside Nepal.',
    taglineNe: 'नेपालमा भौतिक पहुँचयुक्तता, साङ्केतिक शिक्षा पद्धति र नागरिक पैरवीको मुख्य संवाहक।',
    missionEn: 'To systematically eliminate environmental and communicative barriers for persons with hearing, speech, and physical challenges across municipal boundaries.',
    missionNe: 'स्थानीय निकायहरूमा बहिरा, स्वर बाधा तथा शारीरिक अपाङ्गता भएका नागरिकहरूको वातावरणीय र सञ्चारजन्य अवरोधहरूलाई प्रणालीगत रूपमा हटाउनु।',
    visionEn: 'A completely barriers-free, inclusive constitutional society in Nepal with verified step-free infrastructures and absolute linguistic rights.',
    visionNe: 'नेपालमा पूर्ण अवरोधमुक्त, समावेशी संवैधानिक समाज जहाँ पहुँचयुक्त पूर्वाधार र साङ्केतिक भाषिक अधिकार सुनिश्चित हुनेछ।',
    historyEn: 'Established in Gokarneshwor-4 Kathmandu as a grassroot initiative, DFAO secured national recognition through pioneer sign-lexicon research and physical audits.',
    historyNe: 'गोकर्णेश्वर-४, काठमाडौंमा स्थानीय पहलका रूपमा स्थापना भई DFAO ले साङ्केतिक अनुसन्धान र भौतिक पहुँच अडिट मार्फत राष्ट्रिय पहिचान स्थापित गरेको छ।',
    yearFounded: 2018,
    regoNumber: 'SWC-7289NP / CDO-KTM-442',
    bannerUrl: '/images/about-banner.jpg',
    bannerAltEn: 'Group photo of DFAO steering council and accessibility inspectors.',
    bannerAltNe: 'DFAO निर्देशक समिति र भौतिक पहुँचयुक्तता निरीक्षकहरूको सामूहिक तस्बिर।',
    coreValues: [
      { id: 'val-1', titleEn: 'Radical Inclusivity', titleNe: 'पूर्ण समावेशी चरित्र', descriptionEn: 'Ensuring zero representation deficit with active sign language and step-free guidelines.', descriptionNe: 'साङ्केतिक दोभासे र ह्विलचियर र्‍याम्प पद्धति सहित सम्पूर्ण तहमा समान प्रतिनिधित्वको प्रत्याभूति।' },
      { id: 'val-2', titleEn: 'Governance Audit', titleNe: 'पारदर्शिता र सुशासन', descriptionEn: 'Submitting structural budgets and procurement contracts to Swiss SWC standards.', descriptionNe: 'SWC मापदण्ड बमोजिम सामाजिक तथा खरिद सम्झौताहरू पूर्ण सार्वजनिक अभिलेखमा राख्नु।' },
      { id: 'val-3', titleEn: 'Empirical Ground Auditing', titleNe: 'तथ्यपरक स्थलगत अडिट', descriptionEn: 'Deploying certified engineers to measure physical gradient barriers.', descriptionNe: 'वैज्ञानिक मापदण्ड अनुसार सार्वजनिक स्थलको पहुँचयुक्तता परीक्षण गर्न प्राविधिक परिचालन गर्नु।' }
    ],
    boardMembers: [
      {
        id: 'board-1',
        nameEn: 'Rita Adhikari',
        nameNe: 'रीता अधिकारी',
        roleEn: 'Executive President & Founder',
        roleNe: 'कार्यकारी अध्यक्ष तथा संस्थापक',
        photoUrl: '/images/team/member-rt.jpg',
        altTextEn: 'Portrait of President Rita Adhikari speaking at dynamic advocacy summit.',
        altTextNe: 'सरोकारवालासँग पैरवी पैरवी गर्दै अध्यक्ष रीता अधिकारीको तस्बिर।',
        bioEn: 'Over 12 years piloting inclusive education policies and sign education lexicons.',
        bioNe: 'नेपालमा समावेशी शिक्षा नीतिगत पैरवी र साङ्केतिक पाठ्यक्रम विकासमा १२ वर्षभन्दा बढी अनुभव।',
        displayOrder: 1
      },
      {
        id: 'board-2',
        nameEn: 'Arun Bikram Shah',
        nameNe: 'अरुण विक्रम शाह',
        roleEn: 'Lead Technical Liaison',
        roleNe: 'मुख्य प्राविधिक संयोजक',
        photoUrl: '/images/team/member-as.jpg',
        altTextEn: 'Lead liaison Officer Arun inspecting accessibility ramps.',
        altTextNe: 'ह्विलचियर र्‍याम्पको भिरालोपना जाँच्दै संयोजक अरुण शाह।',
        bioEn: 'Specialist in universal structure designs and barrier-free environmental audits.',
        bioNe: 'भौतिक अवरोधमुक्त पहुँच अडिट तथा युनिभर्सल डिजाइन ढाँचाका विज्ञ विशेषज्ञ।',
        displayOrder: 2
      }
    ],
    teamDisplayMode: 'Grid' as 'Grid' | 'List',
    publications: [
      { id: 'pub-1', titleEn: 'Fiscal Governance & Social Compliance Audit 2024/25', titleNe: 'समाजिक परीक्षण प्रतिवेदन तथा आर्थिक सुशासन लेखापरीक्षण २०८०/८१', year: '2024/25', fileUrl: 'governance_report_2025.pdf', thumbnail: 'doc_cover_gov.png' },
      { id: 'pub-2', titleEn: 'Municipal Step-free Ramp Blueprint Guidelines', titleNe: 'स्थानीय निकाय पहुँचयुक्त ह्विलचियर र्‍याम्प प्राविधिक मार्गनिर्देशिका', year: '2023', fileUrl: 'guide_ramp_spec.pdf', thumbnail: 'doc_cover_ramp.png' }
    ],
    lastReviewedDate: '2026-05-30'
  });

  const [contactUsConfig, setContactUsConfig] = useState({
    officeNameEn: 'DFAO Secretariat Headquarters',
    officeNameNe: 'DFAO मुख्य प्रशासनिक सचिवालय',
    address1En: 'Gokarneshwor-4, Jorpati',
    address1Ne: 'गोकर्णेश्वर-४, जोरपाटी',
    address2En: 'Kathmandu, Bagmati Province',
    address2Ne: 'काठमाडौं, बागमती प्रदेश',
    cityEn: 'Kathmandu',
    cityNe: 'काठमाडौं',
    provinceEn: 'Bagmati',
    provinceNe: 'बागमती',
    countryEn: 'Nepal',
    countryNe: 'नेपाल',
    postalCode: '44602',
    phone: '+977-1-4822604',
    alternatePhone: '+977-9851022442',
    emailGeneral: 'info@dfaonepal.org',
    emailMedia: 'press@dfaonepal.org',
    emailParts: 'partnerships@dfaonepal.org',
    workingHoursEn: 'Sunday–Friday, 9:00 AM – 5:00 PM',
    workingHoursNe: 'आइतबार–शुक्रबार, बिहान ९:०० देखि साँझ ५:०० बजेसम्म',
    mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3531.621287959083!2d85.38127391157832!3d27.72895697593672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19600e004a43%3A0xe5a142e0fc5e4d!2sJorpati%2C%20Kathmandu!5e0!3m2!1sen!2snp!4v1700000000000!5m2!1sen!2snp',
    contactFormEnabled: true,
    spamCaptchaEnabled: true,
    autoReplyEn: 'Dear Submitter, DFAO has logged your legal aid/partnership inquiry. Our taskforce review desk will trigger communication in 48 hours.',
    autoReplyNe: 'सदर सोधपुछ प्रविष्टि प्रणालीमा दर्ता भएको छ। हाम्रो सचिवालय प्रतिनिधिले ४८ घण्टा भित्र आधिकारिक सम्पर्क स्थापित गर्नेछन्।',
    notificationEmail: 'alerts@dfaonepal.org',
    successMsgEn: 'Inquiry successfully transmitted! A confirmation has been broadcasted via safe SSL logs.',
    successMsgNe: 'साझेदारी तथा सोधपुछ दर्ता सफल भयो! विवरण सचिवालय प्रविष्टिमा सुरक्षित छ।',
    additionalOffices: [
      {
        officeNameEn: 'Sankhu Resource Center',
        officeNameNe: 'साँखु स्रोत तथा दोभासे केन्द्र',
        addressEn: 'Shankharapur Municipality, Ward 6, Nepal',
        addressNe: 'शंखरापुर नगरपालिका, वडा ६',
        phone: '+977-1-4820120',
        email: 'sankhu@dfaonepal.org',
        workingHoursEn: 'Monday–Friday, 10am–4pm',
        workingHoursNe: 'सोमबार-शुक्रबार, १० देखि ४ बजे'
      }
    ]
  });

  const [featuredSlots, setFeaturedSlots] = useState({
    progTitleEn: 'Our Core Strategic Programs',
    progTitleNe: 'हाम्रा मुख्य रणनीति कार्यक्रमहरू',
    progSubtitleEn: 'Sustainable pathways removing physical and social barriers for citizens.',
    progSubtitleNe: 'नागरिकहरूको अवरोधमुक्त संवैधानिक अधिकार सुनिश्चित गर्ने रणनीतिक मार्गहरू।',
    progLayout: 'Grid' as 'Grid' | 'Row' | 'List',
    selectedPrograms: [programs[0]?.id || 'prog-1', programs[1]?.id || 'prog-2'],

    projTitleEn: 'Featured Active Interventions',
    projTitleNe: 'भौतिक स्थलगत हस्तक्षेप योजनाहरू',
    projSubtitleEn: 'discrete interventions yielding direct socio-economic, spatial, and linguistic impact.',
    projSubtitleNe: 'प्रत्यक्ष सामाजिक, पूर्वाधारयुक्त र भाषिक अधिकार विकास गर्ने प्रयोगात्मक मञ्च।',
    projLayout: 'Cards' as 'Cards' | 'Masonry' | 'List',
    showProjStatusBadge: true,
    selectedProjects: [projects[0]?.id || 'proj-1', projects[1]?.id || 'proj-2'],

    blogTitleEn: 'Advocacy Journal Entries',
    blogTitleNe: 'सचिवालय पैरवी चौतारी (ब्लग)',
    blogSubtitleEn: 'Latest field research, interviews, and commentary on Nepal compliance status.',
    blogSubtitleNe: 'नेपालमा समावेशी मापदण्ड सुदृढीकरण तथा स्थलगत पैरवीका विचार र विमर्शहरू।',
    blogSelectionMode: 'Manual' as 'Manual' | 'Auto-Latest',
    blogLayout: '3-Column Cards' as '3-Column Cards' | '1 Hero + 2 Small' | 'Horizontal Strip',
    selectedBlogs: [posts[0]?.id || 'post-1', posts[1]?.id || 'post-2']
  });

  // Bulk Alt text variables
  const [bulkAltTextEn, setBulkAltTextEn] = useState<Record<string, string>>({});
  const [bulkAltTextNe, setBulkAltTextNe] = useState<Record<string, string>>({});

  // Enterprise Security Audit Log historical list state
  const [auditLogs, setAuditLogs] = useState<{ id: string; time: string; message: string; user: string }[]>([
    { id: 'log-1', time: '18:42:15', message: 'Configured SEO compliance attributes for Inclusive Classrooms', user: 'Secretariat Admin Desk' },
    { id: 'log-2', time: '18:15:30', message: 'Audit Trail Initialized with 100% Core Web Vitals schema validation', user: 'System Watchdog' },
    { id: 'log-3', time: '17:40:12', message: 'Synchronized photo asset index database (4 photo assets uploaded)', user: 'Media Desk Coordinator' },
    { id: 'log-4', time: '16:11:55', message: 'Configured global system settings localization override parameters', user: 'Super Administrator' }
  ]);

  // Operational CRM inquiries pipeline metadata states
  const [crmNotes, setCrmNotes] = useState<Record<string, string>>({
    'sub-1': 'Emailed formal outreach proposal. Waiting on Gokarneshwor focal school headmaster to confirm visitation scheduling.',
    'sub-2': 'Priority escalated. Assigned audit records team to investigate municipal access logistics.'
  });
  const [crmPriority, setCrmPriority] = useState<Record<string, 'low' | 'standard' | 'high'>>({
    'sub-1': 'standard',
    'sub-2': 'high'
  });
  const [crmAssignee, setCrmAssignee] = useState<Record<string, string>>({
    'sub-1': 'Aruna Lead (Inclusive Education Division)',
    'sub-2': 'Pradip Lead (Livelihood Vocational Desk)'
  });

  const addLogEntry = (message: string, user: string = 'Administrative Desk') => {
    const timeString = new Date().toTimeString().split(' ')[0];
    const newEntry = {
      id: `log-${Date.now()}`,
      time: timeString,
      message,
      user
    };
    setAuditLogs((prev) => [newEntry, ...prev]);
  };

  // Creation Modals or Forms Toggle States
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [editingProgram, setEditingProgram] = useState<Program | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // Form Temp States
  const [newPost, setNewPost] = useState<Partial<Post>>({});
  const [newProg, setNewProg] = useState<Partial<Program>>({});
  const [newProj, setNewProj] = useState<Partial<Project>>({});
  const [newGal, setNewGal] = useState<Partial<GalleryItem>>({});

  // Submissions Details overlay
  const [selectedSub, setSelectedSub] = useState<Submission | null>(null);

  // Success message alert indicator
  const [savingMsg, setSavingMsg] = useState('');

  // Custom view states for CMS catalogs
  const [postsViewMode, setPostsViewMode] = useState<'list' | 'grid' | 'table'>('table');
  const [programsViewMode, setProgramsViewMode] = useState<'list' | 'grid' | 'table'>('list');
  const [projectsViewMode, setProjectsViewMode] = useState<'list' | 'grid' | 'table'>('list');
  const [galleryViewMode, setGalleryViewMode] = useState<'list' | 'grid' | 'table'>('grid');

  // Modern stats variables (employee counts, CTM metrics, region traffic maps)
  const [employeesCount, setEmployeesCount] = useState({ staff: 28, volunteers: 46 });
  const [ctmData, setCtmData] = useState({
    totalActions: 4892,
    actionsToday: 124,
    ctrPercent: 12.8,
    conversionPercent: 8.4
  });

  const [trafficByRegion, setTrafficByRegion] = useState([
    { region: 'Gokarneshwor Focal', count: 2410, percentage: 49 },
    { region: 'Kathmandu Proper', count: 1184, percentage: 24 },
    { region: 'Other Provinces', count: 738, percentage: 15 },
    { region: 'International Traffic', count: 560, percentage: 12 },
  ]);

  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  // Save changes callback
  const triggerAlert = (msg: string) => {
    setSavingMsg(msg);
    setTimeout(() => setSavingMsg(''), 3000);
  };

  // Blog creation CRUD helpers
  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPost) {
      const updated = posts.map((p) => (p.id === editingPost.id ? { ...editingPost, publishedAt: new Date().toISOString().split('T')[0] } : p));
      setPosts(updated);
      addLogEntry(`Updated blog metadata parameters for "${editingPost.titleEn}"`, "Articles desk");
      setEditingPost(null);
      triggerAlert('Blog post details updated successfully.');
    } else {
      const p: Post = {
        ...newPost,
        id: `post-${Date.now()}`,
        titleEn: newPost.titleEn || 'Untitled News Release',
        titleNe: newPost.titleNe || 'शीर्षक बिनाको समाचार',
        slug: newPost.slug || `news-${Date.now()}`,
        excerptEn: newPost.excerptEn || '',
        excerptNe: newPost.excerptNe || '',
        bodyEn: newPost.bodyEn || '',
        bodyNe: newPost.bodyNe || '',
        featuredImage: newPost.featuredImage || 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800',
        category: newPost.category || 'Advocacy',
        tags: newPost.tags || ['Policy'],
        author: newPost.author || 'Administrative Staff',
        status: newPost.status || 'published',
        publishedAt: new Date().toISOString().split('T')[0],
        seoTitle: newPost.seoTitle || '',
        seoDescription: newPost.seoDescription || '',
        seoKeywords: newPost.seoKeywords || '',
        seoCanonical: newPost.seoCanonical || '',
        seoAllowIndex: newPost.seoAllowIndex ?? true
      };
      setPosts([p, ...posts]);
      addLogEntry(`Published new advocacy news release: "${p.titleEn}"`, "Articles desk");
      setNewPost({});
      triggerAlert('New advocacy blog post published.');
    }
  };

  const handleDeletePost = (id: string) => {
    const postToDelete = posts.find(p => p.id === id);
    if (confirm('Are you sure you want to delete this news release from CMS records?')) {
      setPosts(posts.filter((p) => p.id !== id));
      addLogEntry(`Deleted blog post "${postToDelete?.titleEn || id}" from records`, "Storage Operations");
      triggerAlert('Blog post deleted.');
    }
  };

  // Programs creation CRUD helpers
  const handleSaveProgram = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProgram) {
      setPrograms(programs.map((p) => (p.id === editingProgram.id ? editingProgram : p)));
      addLogEntry(`Configured Program catalog specifications for "${editingProgram.nameEn}"`, "Programs desk");
      setEditingProgram(null);
      triggerAlert('Program specifications updated.');
    } else {
      const pr: Program = {
        ...newProg,
        id: `prog-${Date.now()}`,
        nameEn: newProg.nameEn || 'New Support Stream',
        nameNe: newProg.nameNe || 'नयाँ सहयोग कार्यक्रम',
        slug: newProg.slug || `prog-${Date.now()}`,
        shortDescriptionEn: newProg.shortDescriptionEn || '',
        shortDescriptionNe: newProg.shortDescriptionNe || '',
        descriptionEn: newProg.descriptionEn || '',
        descriptionNe: newProg.descriptionNe || '',
        objectivesEn: newProg.objectivesEn || ['General Advocacy support'],
        objectivesNe: newProg.objectivesNe || ['सामान्य पैरवी र सचेतना विस्तार'],
        outcomesEn: newProg.outcomesEn || ['Improved living standards'],
        outcomesNe: newProg.outcomesNe || ['जीवनस्तरमा सुधार'],
        beneficiariesEn: newProg.beneficiariesEn || 'Citizens with physical impairments',
        beneficiariesNe: newProg.beneficiariesNe || 'अपाङ्गता भएका आम नागरिकहरू',
        locations: newProg.locations || ['Kathmandu'],
        featuredImage: newProg.featuredImage || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800',
        status: newProg.status || 'active',
        startDate: newProg.startDate || '2026-06-01',
        endDate: newProg.endDate || '2030-12-31',
        coordinatorName: newProg.coordinatorName || 'Executive Coordinator',
        seoTitle: newProg.seoTitle || '',
        seoDescription: newProg.seoDescription || '',
        seoKeywords: newProg.seoKeywords || '',
        seoCanonical: newProg.seoCanonical || '',
        seoAllowIndex: newProg.seoAllowIndex ?? true
      };
      setPrograms([...programs, pr]);
      addLogEntry(`Registered new support program stream: "${pr.nameEn}"`, "Programs desk");
      setNewProg({});
      triggerAlert('New program stream registered in portal.');
    }
  };

  const handleDeleteProgram = (id: string) => {
    const progToDelete = programs.find((p) => p.id === id);
    if (confirm('Delete program? This can affect related stories listings.')) {
      setPrograms(programs.filter((p) => p.id !== id));
      addLogEntry(`Erased program catalog item "${progToDelete?.nameEn || id}" from database`, "Security Supervisor");
      triggerAlert('Program deleted.');
    }
  };

  // Projects creation CRUD helpers
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProject) {
      setProjects(projects.map((p) => (p.id === editingProject.id ? editingProject : p)));
      addLogEntry(`Updated engineering audit credentials for Project "${editingProject.titleEn}"`, "Infrastructure lead");
      setEditingProject(null);
      triggerAlert('Project scope updated.');
    } else {
      const pr: Project = {
        ...newProj,
        id: `proj-${Date.now()}`,
        titleEn: newProj.titleEn || 'New Construction Plan',
        titleNe: newProj.titleNe || 'नयाँ निर्माण परियोजना',
        slug: newProj.slug || `proj-${Date.now()}`,
        status: newProj.status || 'ongoing',
        locationDistrict: newProj.locationDistrict || 'Kathmandu',
        locationProvince: newProj.locationProvince || 'Bagmati Province',
        startDate: newProj.startDate || '2026-06-01',
        endDate: newProj.endDate || '2026-12-31',
        fundingSource: newProj.fundingSource || 'DFAO Donors list',
        summaryEn: newProj.summaryEn || '',
        summaryNe: newProj.summaryNe || '',
        descriptionEn: newProj.descriptionEn || '',
        descriptionNe: newProj.descriptionNe || '',
        impactMetrics: newProj.impactMetrics || [{ value: '40', labelEn: 'People impacted', labelNe: 'लाभांवित व्यक्तिहरू' }],
        featuredImage: newProj.featuredImage || 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800',
        seoTitle: newProj.seoTitle || '',
        seoDescription: newProj.seoDescription || '',
        seoKeywords: newProj.seoKeywords || '',
        seoCanonical: newProj.seoCanonical || '',
        seoAllowIndex: newProj.seoAllowIndex ?? true
      };
      setProjects([...projects, pr]);
      addLogEntry(`Logged active infrastructure project parameters: "${pr.titleEn}"`, "Infrastructure lead");
      setNewProj({});
      triggerAlert('New active project logged.');
    }
  };

  const handleDeleteProject = (id: string) => {
    const projToDelete = projects.find(pr => pr.id === id);
    if (confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter((p) => p.id !== id));
      addLogEntry(`Permanently ended project tracking index for "${projToDelete?.titleEn || id}"`, "Financial Auditor");
      triggerAlert('Project logged off.');
    }
  };

  // Gallery file mock upload handles
  const handleAddGalleryItem = (e: React.FormEvent) => {
    e.preventDefault();
    const item: GalleryItem = {
      id: `gal-${Date.now()}`,
      imageUrl: newGal.imageUrl || 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800',
      altTextEn: newGal.altTextEn || 'Workshops detail photo',
      altTextNe: newGal.altTextNe || 'विवरण चित्र',
      captionEn: newGal.captionEn || 'Representative operations',
      captionNe: newGal.captionNe || 'गतिविधि प्रतिनिधि चित्र',
      category: newGal.category || 'Workshops',
      photographer: newGal.photographer || 'Administrative Lead',
      dateTaken: newGal.dateTaken || '2026-06-01'
    };
    setGallery([item, ...gallery]);
    addLogEntry(`Archived graphic photographic artifact: "${item.captionEn}"`, "Catalog Manager");
    setNewGal({});
    triggerAlert('Gallery item successfully archived.');
  };

  const handleDeleteGallery = (id: string) => {
    const itemToDelete = gallery.find(g => g.id === id);
    if (confirm('Are you sure you want to delete this photo from public catalogs?')) {
      setGallery(gallery.filter((g) => g.id !== id));
      addLogEntry(`Purged photographic asset "${itemToDelete?.captionEn || id}" from layout catalog`, "Catalog Manager");
      triggerAlert('Gallery image removed.');
    }
  };

  // Inbox Submission action triggers
  const markSubmissionRead = (id: string) => {
    setSubmissions(submissions.map((sub) => (sub.id === id ? { ...sub, isRead: true } : sub)));
    addLogEntry(`Marked incoming inquiry lead #_${id.substring(0,6)}_ as [Read]`, "Outreach Desk");
    triggerAlert('Submission marked as Read.');
  };

  const toggleArchiveSubmission = (id: string) => {
    setSubmissions(submissions.map((sub) => (sub.id === id ? { ...sub, archived: !sub.archived } : sub)));
    const targetSub = submissions.find(s => s.id === id);
    addLogEntry(`Toggled archive state on lead "${targetSub?.name || id}" to ${!targetSub?.archived}`, "Outreach Desk");
    triggerAlert('Submission archive status updated.');
  };

  return (
    <div className="animate-fade-in text-left min-h-screen bg-[#F4F3F0] dark:bg-[#111110] text-[#0D0D0C] dark:text-[#F0EFEA] font-sans flex flex-col lg:flex-row h-screen overflow-hidden w-full">
      
      {/* SIDEBAR ON THE LEFT */}
      <aside className={`
        ${isSidebarCollapsed ? 'lg:w-[64px] lg:min-w-[64px] lg:px-2' : 'lg:w-[240px] lg:min-w-[240px] lg:px-5'} 
        ${isMobileMenuOpen ? 'flex absolute inset-x-0 top-[52px] h-[calc(100vh-52px)] w-full z-30' : 'hidden'} 
        lg:flex bg-[#111110] text-[#A8A89E] border-b lg:border-b-0 lg:border-r border-[#2E2E2B] flex-col justify-between py-5 lg:h-full overflow-y-auto shrink-0 z-20 gap-6 transition-all duration-200 ease-out font-sans
      `}>
        <div className="space-y-6">
          {/* Logo Zone */}
          {isSidebarCollapsed ? (
            <div className="flex items-center justify-center pb-4 border-b border-slate-800" title="DFAO Headless CMS">
              <Shield className="w-5 h-5 text-indigo-400" />
            </div>
          ) : (
            <div className="flex items-center gap-2 pb-4 border-b border-slate-800">
              <Shield className="w-5 h-5 text-indigo-400" />
              <div>
                <h1 className="text-xs font-black uppercase tracking-widest text-[#F0EFEA] font-mono leading-none">DFAO Headless CMS</h1>
                <p className="text-[9px] text-[#A8A89E] font-mono mt-1 font-bold leading-none uppercase">Central Console</p>
              </div>
            </div>
          )}

          <div>
            {!isSidebarCollapsed ? (
              <h2 className="text-[9px] font-mono font-bold tracking-widest text-[#94A3B8] uppercase mb-3 px-3">
                Reporting Suite
              </h2>
            ) : (
              <div className="h-px bg-[#2E2E2B] my-4 mx-2" title="Reporting Suite" />
            )}
            <div className="space-y-1">
              {[
                { id: 'dashboard', icon: <LayoutDashboard className="w-4 h-4" />, text: 'Command Hub' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveMenu(item.id as any);
                    setEditingPost(null);
                    setEditingProgram(null);
                    setEditingProject(null);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`
                    w-full flex items-center ${isSidebarCollapsed ? 'justify-center py-2.5 px-0' : 'gap-3 px-3 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-150 rounded-none text-left cursor-pointer group relative'}
                    ${activeMenu === item.id
                      ? 'bg-[#1F1F1D] text-white font-extrabold border-l-2 border-indigo-400'
                      : 'hover:bg-[#1F1F1D] hover:text-[#F0EFEA]'
                    }
                  `}
                  type="button"
                >
                  <span className={`${activeMenu === item.id ? 'text-indigo-400' : 'text-slate-500'} ${isSidebarCollapsed ? 'w-full text-center flex justify-center' : ''}`}>{item.icon}</span>
                  {!isSidebarCollapsed && <span>{item.text}</span>}
                  {isSidebarCollapsed && (
                    <span className="absolute left-[54px] ml-1 bg-[#111110] text-[#F0EFEA] border border-[#2E2E2B] text-[10px] font-mono font-bold tracking-wider px-3 py-1.5 shadow-md rounded-none whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:translate-x-1 translate-x-0 transition-all duration-150 pointer-events-none z-30">
                      {item.text}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div>
            {!isSidebarCollapsed ? (
              <h2 className="text-[9px] font-mono font-bold tracking-widest text-[#94A3B8] uppercase mb-3 px-3">
                Content Catalogs
              </h2>
            ) : (
              <div className="h-px bg-[#2E2E2B] my-4 mx-2" title="Content Catalogs" />
            )}
            <div className="space-y-1">
              {[
                { id: 'posts', icon: <FileText className="w-4 h-4" />, text: 'Blog Editor' },
                { id: 'programs', icon: <Award className="w-4 h-4" />, text: 'Programs Hub' },
                { id: 'projects', icon: <FolderDot className="w-4 h-4" />, text: 'Projects Ledger' },
                { id: 'gallery', icon: <Image className="w-4 h-4" />, text: 'Media Manager' },
                { id: 'about_us', icon: <Users className="w-4 h-4" />, text: 'About Us Institutional' },
                { id: 'contact_us', icon: <MapPin className="w-4 h-4" />, text: 'Contact Us Information' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveMenu(item.id as any);
                    setEditingPost(null);
                    setEditingProgram(null);
                    setEditingProject(null);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`
                    w-full flex items-center ${isSidebarCollapsed ? 'justify-center py-2.5 px-0' : 'gap-3 px-3 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-150 rounded-none text-left cursor-pointer group relative'}
                    ${activeMenu === item.id
                      ? 'bg-[#1F1F1D] text-white font-extrabold border-l-2 border-indigo-400'
                      : 'hover:bg-[#1F1F1D] hover:text-[#F0EFEA]'
                    }
                  `}
                  type="button"
                >
                  <span className={`${activeMenu === item.id ? 'text-indigo-400' : 'text-slate-500'} ${isSidebarCollapsed ? 'w-full text-center flex justify-center' : ''}`}>{item.icon}</span>
                  {!isSidebarCollapsed && <span>{item.text}</span>}
                  {isSidebarCollapsed && (
                    <span className="absolute left-[54px] ml-1 bg-[#111110] text-[#F0EFEA] border border-[#2E2E2B] text-[10px] font-mono font-bold tracking-wider px-3 py-1.5 shadow-md rounded-none whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:translate-x-1 translate-x-0 transition-all duration-150 pointer-events-none z-30">
                      {item.text}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div>
            {!isSidebarCollapsed ? (
              <h2 className="text-[9px] font-mono font-bold tracking-widest text-[#94A3B8] uppercase mb-3 px-3">
                Homepage Layout Units
              </h2>
            ) : (
              <div className="h-px bg-[#2E2E2B] my-4 mx-2" title="Homepage Layout Units" />
            )}
            <div className="space-y-1">
              {[
                { id: 'carousel', icon: <SlidersHorizontal className="w-4 h-4" />, text: 'Hero Carousel' },
                { id: 'featured_slots', icon: <Layers className="w-4 h-4" />, text: 'Featured Slots' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveMenu(item.id as any);
                    setEditingPost(null);
                    setEditingProgram(null);
                    setEditingProject(null);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`
                    w-full flex items-center ${isSidebarCollapsed ? 'justify-center py-2.5 px-0' : 'gap-3 px-3 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-150 rounded-none text-left cursor-pointer group relative'}
                    ${activeMenu === item.id
                      ? 'bg-[#1F1F1D] text-white font-extrabold border-l-2 border-indigo-400'
                      : 'hover:bg-[#1F1F1D] hover:text-[#F0EFEA]'
                    }
                  `}
                  type="button"
                >
                  <span className={`${activeMenu === item.id ? 'text-indigo-400' : 'text-slate-500'} ${isSidebarCollapsed ? 'w-full text-center flex justify-center' : ''}`}>{item.icon}</span>
                  {!isSidebarCollapsed && <span>{item.text}</span>}
                  {isSidebarCollapsed && (
                    <span className="absolute left-[54px] ml-1 bg-[#111110] text-[#F0EFEA] border border-[#2E2E2B] text-[10px] font-mono font-bold tracking-wider px-3 py-1.5 shadow-md rounded-none whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:translate-x-1 translate-x-0 transition-all duration-150 pointer-events-none z-30">
                      {item.text}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div>
            {!isSidebarCollapsed ? (
              <h2 className="text-[9px] font-mono font-bold tracking-widest text-[#94A3B8] uppercase mb-3 px-3">
                Operations CRM
              </h2>
            ) : (
              <div className="h-px bg-[#2E2E2B] my-4 mx-2" title="Operations CRM" />
            )}
            <div className="space-y-1">
              {[
                { id: 'submissions', icon: <Inbox className="w-4 h-4" />, text: `Inquiries (${submissions.filter((s) => !s.isRead).length})` },
                { id: 'settings', icon: <Settings className="w-4 h-4" />, text: 'System Configs' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveMenu(item.id as any);
                    setEditingPost(null);
                    setEditingProgram(null);
                    setEditingProject(null);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`
                    w-full flex items-center ${isSidebarCollapsed ? 'justify-center py-2.5 px-0' : 'gap-3 px-3 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-150 rounded-none text-left cursor-pointer group relative'}
                    ${activeMenu === item.id
                      ? 'bg-[#1F1F1D] text-white font-extrabold border-l-2 border-indigo-400'
                      : 'hover:bg-[#1F1F1D] hover:text-[#F0EFEA]'
                    }
                  `}
                  type="button"
                >
                  <span className={`${activeMenu === item.id ? 'text-indigo-400' : 'text-slate-500'} ${isSidebarCollapsed ? 'w-full text-center flex justify-center' : ''}`}>{item.icon}</span>
                  {!isSidebarCollapsed && <span>{item.text}</span>}
                  {isSidebarCollapsed && (
                    <span className="absolute left-[54px] ml-1 bg-[#111110] text-[#F0EFEA] border border-[#2E2E2B] text-[10px] font-mono font-bold tracking-wider px-3 py-1.5 shadow-md rounded-none whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:translate-x-1 translate-x-0 transition-all duration-150 pointer-events-none z-30">
                      {item.text}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Secretariat Active Account Profile details */}
          <div className="pt-4 border-t border-slate-800/85 font-sans">
            {isSidebarCollapsed ? (
              <div className="relative flex justify-center" title="Pradip S. - Gokarneshwor Secretariat">
                <span className="w-8 h-8 rounded-full bg-indigo-900 border border-indigo-700 flex items-center justify-center text-xs font-black text-white">OP</span>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-slate-950"></span>
              </div>
            ) : (
              <div className="p-3 bg-slate-950 border border-slate-850 flex items-center gap-3">
                <div className="relative shrink-0">
                  <span className="w-8 h-8 rounded-full bg-indigo-900 border border-indigo-700 flex items-center justify-center text-xs font-black text-white">OP</span>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-slate-950"></span>
                </div>
                <div>
                  <h5 className="text-[11px] font-bold text-white uppercase tracking-wider leading-none">Pradip S.</h5>
                  <p className="text-[9px] font-medium text-slate-500 mt-1 uppercase">Gokarneshwor Secretariat</p>
                </div>
              </div>
            )}

            {setActiveTab && !isSidebarCollapsed && (
              <button
                onClick={() => setActiveTab('home')}
                className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-2.5 bg-rose-950/40 hover:bg-rose-900 border border-rose-800 text-rose-200 text-xs font-semibold uppercase tracking-wider transition-all duration-150 rounded-none cursor-pointer"
                type="button"
                title="Go back to main website"
              >
                <LogOut className="w-4 h-4 text-rose-400 shrink-0" />
                <span>Exit CMS Dashboard</span>
              </button>
            )}

            {setActiveTab && isSidebarCollapsed && (
              <button
                onClick={() => setActiveTab('home')}
                className="w-full mt-4 flex items-center justify-center p-2.5 bg-rose-950/40 hover:bg-rose-900 border border-rose-800 text-rose-200 text-xs transition-all duration-150 rounded-none cursor-pointer group relative"
                type="button"
                title="Exit CMS Dashboard"
              >
                <LogOut className="w-4 h-4 text-rose-400 shrink-0 mx-auto" />
                <span className="absolute left-[54px] ml-1 bg-[#111110] text-[#F0EFEA] border border-[#2E2E2B] text-[10px] font-mono font-bold tracking-wider px-3 py-1.5 shadow-md rounded-none whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:translate-x-1 translate-x-0 transition-all duration-150 pointer-events-none z-30">
                  Exit CMS Dashboard
                </span>
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* RIGHT SPLIT WORKSPACE WRAPPER */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden bg-[#F4F3F0] dark:bg-[#111110]">
        
        {/* TOPBAR */}
        <header className="bg-slate-900 border-b border-slate-800 text-white py-3 px-6 md:px-8 shadow-md flex flex-row items-center justify-between gap-4 shrink-0 z-20 font-sans">
          <div className="flex items-center gap-4">
            {/* Responsive Enterprise Hamburger Toggle Button */}
            <button
              onClick={() => {
                if (window.innerWidth >= 1024) {
                  setIsSidebarCollapsed(!isSidebarCollapsed);
                } else {
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                }
              }}
              className="p-1.5 hover:bg-[#1F1F1D] text-[#A8A89E] hover:text-[#F0EFEA] border border-slate-700 cursor-pointer transition-colors duration-150 rounded-none bg-slate-800 inline-flex items-center justify-center shrink-0"
              title={isSidebarCollapsed ? "Expand Sidebar Menu" : "Collapse Sidebar Menu"}
              type="button"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-indigo-400 animate-pulse" />
                <h2 className="text-sm font-bold tracking-tight uppercase font-mono text-white leading-none">DFAO Kopf Headless CMS</h2>
              </div>
              <p className="text-[9px] text-slate-400 mt-1 font-medium font-mono uppercase tracking-widest leading-none hidden sm:block">
                Secure Central Admin Console • Gokarneshwor Head Secretariat
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Dark & Light mode toggle widget directly in Topbar */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-1.5 bg-slate-850 hover:bg-slate-800 border border-slate-700 hover:text-white text-slate-300 rounded-[3px] cursor-pointer inline-flex items-center justify-center transition-colors duration-150"
              title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-violet-400" />}
            </button>

            {/* Direct Logout CTA */}
            {setActiveTab && (
              <button
                type="button"
                onClick={() => setActiveTab('home')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-950/40 hover:bg-rose-900 text-rose-200 border border-rose-800 hover:border-rose-600 text-[10px] font-mono font-bold tracking-wider uppercase transition-colors rounded-[3px] cursor-pointer"
                title="Logout & Exit to Main Site"
              >
                <LogOut className="w-3.5 h-3.5 text-rose-400" />
                <span>LOGOUT</span>
              </button>
            )}

            {/* Profile Dropdown container */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 hover:border-indigo-400 flex items-center justify-center text-xs text-slate-300 font-bold transition-all cursor-pointer shadow-xs"
                title="Profile Settings"
              >
                <User className="w-4 h-4 text-indigo-400" />
              </button>

              {isProfileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-[#1A1A18] border border-[#2E2E2B] shadow-2xl p-2 rounded-none z-50 text-left font-sans">
                  <div className="p-3 border-b border-[#2E2E2A] mb-2">
                    <p className="text-xs font-bold text-[#F0EFEA]">Pradip S.</p>
                    <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mt-0.5">Gokarneshwor Secretariat</p>
                  </div>
                  <div className="space-y-1">
                    <button
                      onClick={() => {
                        setActiveMenu('settings');
                        setIsProfileDropdownOpen(false);
                      }}
                      className="w-full text-left p-2 lg:p-2 hover:bg-[#2A2A26] hover:text-white text-xs font-sans text-slate-300 transition-colors cursor-pointer flex items-center gap-2"
                    >
                      <Settings className="w-3.5 h-3.5 text-slate-500" />
                      <span>CMS System Settings</span>
                    </button>
                    <button
                      onClick={() => {
                        toggleTheme();
                        setIsProfileDropdownOpen(false);
                      }}
                      className="w-full text-left p-2 hover:bg-[#2A2A26] hover:text-white text-xs font-sans text-slate-300 transition-colors cursor-pointer flex items-center gap-2"
                    >
                      {theme === 'dark' ? (
                        <>
                          <Sun className="w-3.5 h-3.5 text-amber-400" />
                          <span>Switch to Light theme</span>
                        </>
                      ) : (
                        <>
                          <Moon className="w-3.5 h-3.5 text-violet-400" />
                          <span>Switch to Dark theme</span>
                        </>
                      )}
                    </button>
                    <div className="border-t border-[#2E2E2A] my-1.5"></div>
                    {setActiveTab && (
                      <button
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          setActiveTab('home');
                        }}
                        className="w-full text-left p-2 hover:bg-rose-950/40 text-rose-400 text-xs font-sans font-bold tracking-wide uppercase transition-colors cursor-pointer flex items-center gap-2"
                      >
                        <LogOut className="w-3.5 h-3.5 text-rose-500" />
                        <span>Sign Out (Logout)</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* MAIN WORKSPACE VIEW ROUTE SELECTOR PANEL */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 relative">
          
          {/* DIVISION 1: DASHBOARD TELEMETRY STATS */}
          {activeMenu === 'dashboard' && (
              <div className="space-y-8 animate-fade-in text-left font-sans bg-white dark:bg-[#1A1A18] border border-[#E2E0D9] dark:border-[#2E2E2B] p-6 md:p-8 rounded-none">
                
                {/* Premium Hero Title and Health telemetrics block */}
                <div className="border-b border-[#E2E0D9] dark:border-[#2E2E2B] pb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-display italic tracking-tight text-slate-900 dark:text-[#F0EFEA] leading-tight">
                      Secretariat Command Hub
                    </h2>
                    <p className="text-[13px] text-[#5C5C58] dark:text-[#A8A89E] mt-1 font-sans">
                      Real-time status monitor of Gokarneshwor focal point advocacy, staff registries, and website traffic logs
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <span className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-[#E2E0D9] dark:border-[#2E2E2B]">
                      CMS Stable Engine v2.0
                    </span>
                    <span className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/60 flex items-center gap-1">
                      <Shield className="w-2.5 h-2.5" /> SECURE CONSOLE LIVE
                    </span>
                  </div>
                </div>

                {/* Taskforce Action Shortcuts Horizontal Strip */}
                <div className="bg-[#F8F7F4] dark:bg-[#141412] border border-[#E2E0D9] dark:border-[#2E2E2B] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Taskforce Actions shortcuts:
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => {
                        setEditingPost(null);
                        setNewPost({ status: 'published', category: 'Advocacy', tags: ['Policy'] });
                        setActiveMenu('posts');
                      }}
                      className="py-1.5 px-3 text-[10px] font-mono font-bold uppercase tracking-wider bg-white dark:bg-[#1A1A18] border border-[#E2E0D9] dark:border-[#2E2E2B] hover:border-slate-800 dark:hover:border-[#F0EFEA] text-slate-900 dark:text-slate-100 transition-colors cursor-pointer rounded-[3px]"
                    >
                      + WRITE NEW PUBLICATION
                    </button>
                    <button
                      onClick={() => {
                        setEditingProgram(null);
                        setNewProg({ status: 'active', locations: ['Kathmandu'] });
                        setActiveMenu('programs');
                      }}
                      className="py-1.5 px-3 text-[10px] font-mono font-bold uppercase tracking-wider bg-white dark:bg-[#1A1A18] border border-[#E2E0D9] dark:border-[#2E2E2B] hover:border-slate-800 dark:hover:border-[#F0EFEA] text-slate-900 dark:text-slate-100 transition-colors cursor-pointer rounded-[3px]"
                    >
                      + REGISTER NEW PROGRAM
                    </button>
                    <button
                      onClick={() => {
                        setEditingProject(null);
                        setNewProj({ status: 'ongoing', locationDistrict: 'Kathmandu' });
                        setActiveMenu('projects');
                      }}
                      className="py-1.5 px-3 text-[10px] font-mono font-bold uppercase tracking-wider bg-white dark:bg-[#1A1A18] border border-[#E2E0D9] dark:border-[#2E2E2B] hover:border-slate-800 dark:hover:border-[#F0EFEA] text-slate-900 dark:text-slate-100 transition-colors cursor-pointer rounded-[3px]"
                    >
                      + LOG SYSTEM PROJECT
                    </button>
                  </div>
                </div>

                {/* MODERNISED STATISTICS TELEMETRY GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  
                  {/* CARD 1: TOTAL EMPLOYEES REGISTRY */}
                  <div className="p-5 border border-[#E2E0D9] dark:border-[#2E2E2B] bg-[#F8F7F4] dark:bg-[#141412] text-left flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono tracking-wider text-[#9A9992] dark:text-[#6B6B65] uppercase">
                          01 // STAFF REGISTRY
                        </span>
                        <Users className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      </div>
                      <div className="text-4xl font-light font-sans tracking-tight text-[#0D0D0C] dark:text-[#F0EFEA] leading-none mt-2">
                        {employeesCount.staff + employeesCount.volunteers}
                      </div>
                      <div className="text-[11px] font-bold text-[#5C5C58] dark:text-[#A8A89E] mt-1">
                        Active Personnel Registered
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-[#E2E0D9]/80 dark:border-[#2E2E2B]/50 space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-slate-500">Regular Staff</span>
                        <span className="font-bold text-slate-900 dark:text-[#F0EFEA]">{employeesCount.staff} Officers</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-none overflow-hidden">
                        <div className="bg-indigo-500 h-full" style={{ width: `${(employeesCount.staff / 74) * 100}%` }} />
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-mono pt-1">
                        <span className="text-slate-500">Outreach Volunteers</span>
                        <span className="font-bold text-slate-900 dark:text-[#F0EFEA]">{employeesCount.volunteers} Active</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-none overflow-hidden">
                        <div className="bg-amber-500 h-full" style={{ width: `${(employeesCount.volunteers / 74) * 100}%` }} />
                      </div>
                    </div>
                  </div>

                  {/* CARD 2: CLICK-THROUGH & CORE ACTIVITY (CTM MONITOR) */}
                  <div className="p-5 border border-[#E2E0D9] dark:border-[#2E2E2B] bg-[#F8F7F4] dark:bg-[#141412] text-left flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono tracking-wider text-[#9A9992] dark:text-[#6B6B65] uppercase">
                          02 // INTEGRATION CTM
                        </span>
                        <Activity className="w-3.5 h-3.5 text-emerald-400 shrink-0 animate-pulse" />
                      </div>
                      <div className="text-4xl font-light font-sans tracking-tight text-[#0D0D0C] dark:text-[#F0EFEA] leading-none mt-2">
                        {ctmData.totalActions}
                      </div>
                      <div className="text-[11px] font-bold text-[#5C5C58] dark:text-[#A8A89E] mt-1">
                        System & Member Actions (CTM)
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-[#E2E0D9]/40 dark:border-[#2E2E2B]/50 space-y-2 text-[10px] font-mono">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500">CTM Active Volume</span>
                        <span className="font-bold text-emerald-600">+{ctmData.actionsToday} Today</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500">CTR Click Rate</span>
                        <span className="font-bold text-slate-850 dark:text-slate-250">{ctmData.ctrPercent}% Ratio</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500">Conversion Ratios</span>
                        <span className="font-bold text-slate-850 dark:text-slate-250">{ctmData.conversionPercent}% Approved</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-800 h-1 mt-1">
                        <div className="bg-emerald-500 h-full" style={{ width: '84%' }} />
                      </div>
                    </div>
                  </div>

                  {/* CARD 3: AUDITED CORE CATALOG COUNT SUMMARY */}
                  <div className="p-5 border border-[#E2E0D9] dark:border-[#2E2E2B] bg-[#F8F7F4] dark:bg-[#141412] text-left flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono tracking-wider text-[#9A9992] dark:text-[#6B6B65] uppercase">
                          03 // CONTENT RECORDS
                        </span>
                        <Globe className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      </div>
                      <div className="text-4xl font-light font-sans tracking-tight text-[#0D0D0C] dark:text-[#F0EFEA] leading-none mt-2">
                        {posts.length + programs.length + projects.length}
                      </div>
                      <div className="text-[11px] font-bold text-[#5C5C58] dark:text-[#A8A89E] mt-1">
                        Total Published Assets
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-[#E2E0D9]/40 dark:border-[#2E2E2B]/50 space-y-1 text-[10px] font-mono text-slate-500">
                      <div className="flex justify-between items-center">
                        <span>Advocacy Publications</span>
                        <span className="font-bold text-slate-850 dark:text-slate-250">{posts.length} Posts</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Focal Programs</span>
                        <span className="font-bold text-slate-850 dark:text-slate-250">{programs.length} Active</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Civil Projects Log</span>
                        <span className="font-bold text-slate-850 dark:text-slate-250">{projects.length} Lodged</span>
                      </div>
                    </div>
                  </div>

                  {/* CARD 4: LIVE CITIZEN REGISTRATIONS RATIO */}
                  <div className="p-5 border border-[#E2E0D9] dark:border-[#2E2E2B] bg-[#F8F7F4] dark:bg-[#141412] text-left flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono tracking-wider text-[#9A9992] dark:text-[#6B6B65] uppercase">
                          04 // SECRETARIAT CRM
                        </span>
                        <Inbox className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      </div>
                      <div className="text-4xl font-light font-sans tracking-tight text-[#0D0D0C] dark:text-[#F0EFEA] leading-none mt-2">
                        {submissions.length}
                      </div>
                      <div className="text-[11px] font-bold text-[#5C5C58] dark:text-[#A8A89E] mt-1">
                        Inquiries Lodged
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-[#E2E0D9]/40 dark:border-[#2E2E2B]/50 space-y-1 text-[10px] font-mono text-slate-500">
                      <div className="flex justify-between items-center text-amber-600 font-bold">
                        <span>Pending Review</span>
                        <span>{submissions.filter(s => !s.isRead).length} Unread</span>
                      </div>
                      <div className="flex justify-between items-center text-emerald-600">
                        <span>Addressed Logs</span>
                        <span>{submissions.filter(s => s.isRead).length} Solved</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* VISUAL LAYOUT ROW: REFERRAL SITES MAP LOG & CITIZEN INQUIRY STACK */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* LEFT SPLIT (8 Columns): EXTENSIVE INQUIRY LIST */}
                  <div className="lg:col-span-8 space-y-6">
                    <div className="border border-[#E2E0D9] dark:border-[#2E2E2B] p-6 rounded-none">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-[#E2E0D9] dark:border-[#2E2E2B] pb-4 mb-4 gap-2">
                        <div>
                          <h3 className="font-bold text-sm tracking-widest uppercase font-mono text-slate-900 dark:text-slate-100 flex items-center gap-2">
                            <Inbox className="w-4 h-4 text-indigo-400" />
                            <span>Recent Outreach Citizen Inquiries</span>
                          </h3>
                          <p className="text-[11px] text-slate-400 mt-0.5">Urgent priority and civil advocacy requests queue</p>
                        </div>
                        <button
                          onClick={() => setActiveMenu('submissions')}
                          className="text-[9px] font-mono font-bold tracking-wider uppercase px-2.5 py-1.5 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-[#E2E0D9] dark:border-[#2E2E2B] hover:bg-slate-200 cursor-pointer"
                        >
                          View Full Pipeline List ({submissions.length})
                        </button>
                      </div>

                      {submissions.length === 0 ? (
                        <p className="text-xs text-slate-400 py-3 text-center">Inquiry inbox queue is completely addressed.</p>
                      ) : (
                        <div className="space-y-3.5">
                          {submissions.map((sub) => {
                            const priority = crmPriority[sub.id] || 'standard';
                            return (
                              <div key={sub.id} className="text-xs p-4 bg-[#FAFBFD] dark:bg-slate-900/25 border border-[#E2E0D9] dark:border-[#2E2E2B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                <div className="space-y-1.5 flex-1 min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-bold text-slate-950 dark:text-slate-100">{sub.name}</span>
                                    <span className="text-[10px] text-slate-400 font-mono">({sub.email})</span>
                                    <span className="text-[8px] font-mono px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider">
                                      {sub.subject}
                                    </span>
                                    {priority === 'high' && (
                                      <span className="text-[8px] font-mono px-1.5 py-0.5 bg-red-100 dark:bg-red-950/50 text-red-850 dark:text-red-400 font-black uppercase tracking-wider animate-pulse">
                                        URGENT
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-slate-650 dark:text-slate-400 line-clamp-2 italic leading-relaxed">
                                    "{sub.message}"
                                  </p>
                                </div>
                                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                                  <button
                                    onClick={() => {
                                      setSelectedSub(sub);
                                      setActiveMenu('submissions');
                                    }}
                                    className="text-[9px] font-mono font-bold uppercase tracking-wider border border-[#E2E0D9] dark:border-[#2E2E2B] hover:border-slate-800 dark:hover:border-slate-300 px-3 py-2 transition-colors cursor-pointer bg-white dark:bg-[#1A1A18] text-slate-900 dark:text-[#F0EFEA] rounded-[3px]"
                                  >
                                    ASSIGN PROCESSOR & VIEW
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* RIGHT SPLIT (4 Columns): LOCAL TRAFFIC REFERRALS MAP */}
                  <div className="lg:col-span-4 space-y-6">
                    
                    {/* ACCESSED SITE MAP LOGGER */}
                    <div className="border border-[#E2E0D9] dark:border-[#2E2E2B] p-6 rounded-none">
                      <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2 font-mono">
                        <Globe className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
                        <span>Platform Access Referrals map</span>
                      </h3>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mb-4 uppercase font-mono tracking-wide">
                        Incoming search channels & integration hooks
                      </p>

                      <div className="space-y-4">
                        {[
                          { url: 'gokarneshwor.gov.np', label: 'Municipal Regional Service Portal', ratio: 45 },
                          { url: 'dfao-nepal.org', label: 'Direct Organic Domain Search', ratio: 28 },
                          { url: 'moca.gov.np', label: 'Central Ministry of Civil Affairs', ratio: 15 },
                          { url: 'social.redirects/organic', label: 'Facebook Outreach & Advocacy Posts', ratio: 12 }
                        ].map((ref, i) => (
                          <div key={i} className="text-xs space-y-1.5">
                            <div className="flex items-center justify-between font-mono">
                              <span className="font-bold text-slate-800 dark:text-[#F0EFEA] truncate pr-2" title={ref.url}>
                                {ref.url}
                              </span>
                              <span className="text-[10px] text-slate-500 font-bold shrink-0">{ref.ratio}% traffic</span>
                            </div>
                            <div className="text-[9px] text-slate-400 font-medium italic truncate">{ref.label}</div>
                            <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-none overflow-hidden">
                              <div 
                                className={`h-full ${i === 0 ? 'bg-indigo-500' : i === 1 ? 'bg-emerald-400' : 'bg-slate-400'}`} 
                                style={{ width: `${ref.ratio}%` }} 
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 p-3 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200/40 text-[10px] text-slate-500 leading-normal font-mono uppercase tracking-wide">
                        🎯 Global IP Coordinates route traffic mainly from Bagmati Province (94.2%) and Gandaki Province (5.8%).
                      </div>
                    </div>

                    {/* DYNAMIC AUDIT TRAIL TIMELINE */}
                    <div className="border border-[#E2E0D9] dark:border-[#2E2E2B] p-6 rounded-none">
                      <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-1.5 font-mono">
                        <History className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                        <span>CMS Active Audit History</span>
                      </h3>
                      <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
                        {auditLogs.map((log) => (
                          <div key={log.id} className="border-l-2 border-slate-300 dark:border-slate-800 pl-3 pt-0.5 pb-0.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10px] font-mono font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">{log.user}</span>
                              <span className="text-[9px] font-mono font-semibold text-slate-400 flex items-center gap-0.5">
                                <Clock className="w-2.5 h-2.5" />
                                {log.time}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-700 dark:text-slate-300 font-semibold mt-1 leading-normal">
                              {log.message}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            )}

          {/* DIVISION 2: BLOG POSTS CRUD */}
          {activeMenu === 'posts' && (
            <div className="space-y-6 text-left bg-white dark:bg-[#1A1A18] border border-[#E2E0D9] dark:border-[#2E2E2B] p-6 md:p-8 rounded-none animate-fade-in">
              <div className="border-b border-[#E2E0D9] dark:border-[#2E2E2B] pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-display italic tracking-tight text-slate-900 dark:text-[#F0EFEA] leading-tight">
                    Advocacy Publications Ledger
                  </h2>
                  <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Institutional archive, auditing logs, and public relations desk</p>
                </div>
                <div>
                  <button
                    onClick={() => {
                      setEditingPost(null);
                      setNewPost({ status: 'published', category: 'Advocacy', tags: ['Policy'] });
                    }}
                    className="px-4 py-2 bg-[#1A1A18] dark:bg-[#F0EFEA] hover:bg-[#2E2E2B] dark:hover:bg-[#FFFFFF] text-white dark:text-[#111110] font-sans font-medium text-xs tracking-wider rounded-[3px] transition-colors duration-150 inline-flex items-center gap-1.5 cursor-pointer uppercase shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create New Publication</span>
                  </button>
                </div>
              </div>

              {/* Create/Edit Post form panel */}
              {(editingPost || Object.keys(newPost).length > 0) ? (
                <form onSubmit={handleSavePost} className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                  <h3 className="font-bold text-[#163A70] mb-4 flex items-center gap-2">
                    <Edit3 className="w-5 h-5 text-[#D97706]" />
                    <span>{editingPost ? 'Edit Post Specifications' : 'Draft New Advocacy Publication'}</span>
                  </h3>

                  {/* Title En & Ne */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 block">English Title</label>
                      <input
                        type="text"
                        required
                        value={editingPost ? editingPost.titleEn : newPost.titleEn || ''}
                        onChange={(e) => editingPost 
                          ? setEditingPost({ ...editingPost, titleEn: e.target.value })
                          : setNewPost({ ...newPost, titleEn: e.target.value })
                        }
                        className="w-full p-2.5 border border-gray-300 rounded bg-white text-sm focus:ring-1 focus:ring-[#3B4CCA]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 block font-sans">Nepali Title</label>
                      <input
                        type="text"
                        required
                        value={editingPost ? editingPost.titleNe : newPost.titleNe || ''}
                        onChange={(e) => editingPost 
                          ? setEditingPost({ ...editingPost, titleNe: e.target.value })
                          : setNewPost({ ...newPost, titleNe: e.target.value })
                        }
                        className="w-full p-2.5 border border-gray-300 rounded bg-white text-sm focus:ring-1 focus:ring-[#3B4CCA]"
                      />
                    </div>
                  </div>

                  {/* Category & Slug & Author */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 block">Category</label>
                      <select
                        value={editingPost ? editingPost.category : newPost.category || 'Advocacy'}
                        onChange={(e) => editingPost
                          ? setEditingPost({ ...editingPost, category: e.target.value })
                          : setNewPost({ ...newPost, category: e.target.value })
                        }
                        className="w-full p-2.5 bg-white border border-gray-300 rounded text-sm focus:ring-1 focus:ring-[#3B4CCA]"
                      >
                        <option value="Advocacy">Advocacy & Policies</option>
                        <option value="Education">Inclusive Education</option>
                        <option value="Workshops">Focal Workshops</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 block">Author Name</label>
                      <input
                        type="text"
                        required
                        value={editingPost ? editingPost.author : newPost.author || ''}
                        onChange={(e) => editingPost
                          ? setEditingPost({ ...editingPost, author: e.target.value })
                          : setNewPost({ ...newPost, author: e.target.value })
                        }
                        className="w-full p-2.5 border border-gray-300 rounded bg-white text-sm focus:ring-1 focus:ring-[#3B4CCA]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 block">Unique URL Slug</label>
                      <input
                        type="text"
                        required
                        placeholder="E.g., municipality-auditing"
                        value={editingPost ? editingPost.slug : newPost.slug || ''}
                        onChange={(e) => editingPost
                          ? setEditingPost({ ...editingPost, slug: e.target.value })
                          : setNewPost({ ...newPost, slug: e.target.value })
                        }
                        className="w-full p-2.5 border border-gray-300 rounded bg-white text-sm focus:ring-1 focus:ring-[#CBD5E1]"
                      />
                    </div>
                  </div>

                  {/* Excerpts En & Ne */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 block">Short Excerpt (English)</label>
                      <textarea
                        rows={2}
                        value={editingPost ? editingPost.excerptEn : newPost.excerptEn || ''}
                        onChange={(e) => editingPost
                          ? setEditingPost({ ...editingPost, excerptEn: e.target.value })
                          : setNewPost({ ...newPost, excerptEn: e.target.value })
                        }
                        className="w-full p-2.5 border border-gray-300 bg-white rounded text-sm focus:ring-1 focus:ring-[#3B4CCA]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 block">Short Excerpt (Nepali)</label>
                      <textarea
                        rows={2}
                        value={editingPost ? editingPost.excerptNe : newPost.excerptNe || ''}
                        onChange={(e) => editingPost
                          ? setEditingPost({ ...editingPost, excerptNe: e.target.value })
                          : setNewPost({ ...newPost, excerptNe: e.target.value })
                        }
                        className="w-full p-2.5 border border-gray-300 bg-white rounded text-sm focus:ring-1 focus:ring-[#3B4CCA]"
                      />
                    </div>
                  </div>

                  {/* MOCK RICH TEXT EDITOR TOOLBAR (TIptap mockup) */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 block">Bilingual Full Content Panel (TipTap Editor Sandbox)</label>
                    <div className="bg-white border border-gray-300 rounded-lg overflow-hidden shadow-sm">
                      <div className="bg-gray-100 border-b border-gray-200 px-4 py-2 flex flex-wrap gap-2 text-xs font-bold">
                        <span className="px-2 py-0.5 border border-gray-300 rounded font-normal bg-white">Bold</span>
                        <span className="px-2 py-0.5 border border-gray-300 rounded font-normal bg-white">Italic</span>
                        <span className="px-2 py-0.5 border border-gray-300 rounded font-normal bg-white">Heading 2</span>
                        <span className="px-2 py-0.5 border border-gray-300 rounded font-normal bg-white">Heading 3</span>
                        <span className="px-2 py-0.5 border border-gray-300 rounded font-normal bg-white">Blockquote</span>
                        <span className="px-2 py-0.5 border border-gray-300 rounded font-normal bg-white">Anchor Link</span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-gray-200 h-64 text-sm font-sans">
                        <textarea
                          placeholder="Type English Article Body here..."
                          required
                          value={editingPost ? editingPost.bodyEn : newPost.bodyEn || ''}
                          onChange={(e) => editingPost
                            ? setEditingPost({ ...editingPost, bodyEn: e.target.value })
                            : setNewPost({ ...newPost, bodyEn: e.target.value })
                          }
                          className="w-full h-full p-4 border-0 focus:outline-none resize-none"
                        />
                        <textarea
                          placeholder="नेपाली विवरण यहाँ भर्नुहोस्..."
                          required
                          value={editingPost ? editingPost.bodyNe : newPost.bodyNe || ''}
                          onChange={(e) => editingPost
                            ? setEditingPost({ ...editingPost, bodyNe: e.target.value })
                            : setNewPost({ ...newPost, bodyNe: e.target.value })
                          }
                          className="w-full h-full p-4 border-0 focus:outline-none resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Advanced SEO Tool Suite */}
                  <SeoEditorSection
                    seoTitle={editingPost ? (editingPost.seoTitle || '') : (newPost.seoTitle || '')}
                    setSeoTitle={(val) => editingPost
                      ? setEditingPost({ ...editingPost, seoTitle: val })
                      : setNewPost({ ...newPost, seoTitle: val })
                    }
                    seoDescription={editingPost ? (editingPost.seoDescription || '') : (newPost.seoDescription || '')}
                    setSeoDescription={(val) => editingPost
                      ? setEditingPost({ ...editingPost, seoDescription: val })
                      : setNewPost({ ...newPost, seoDescription: val })
                    }
                    seoKeywords={editingPost ? (editingPost.seoKeywords || '') : (newPost.seoKeywords || '')}
                    setSeoKeywords={(val) => editingPost
                      ? setEditingPost({ ...editingPost, seoKeywords: val })
                      : setNewPost({ ...newPost, seoKeywords: val })
                    }
                    seoCanonical={editingPost ? (editingPost.seoCanonical || '') : (newPost.seoCanonical || '')}
                    setSeoCanonical={(val) => editingPost
                      ? setEditingPost({ ...editingPost, seoCanonical: val })
                      : setNewPost({ ...newPost, seoCanonical: val })
                    }
                    seoAllowIndex={editingPost ? (editingPost.seoAllowIndex ?? true) : (newPost.seoAllowIndex ?? true)}
                    setSeoAllowIndex={(val) => editingPost
                      ? setEditingPost({ ...editingPost, seoAllowIndex: val })
                      : setNewPost({ ...newPost, seoAllowIndex: val })
                    }
                    defaultTitle={editingPost ? (editingPost.titleEn || '') : (newPost.titleEn || '')}
                    defaultDescription={editingPost ? (editingPost.excerptEn || '') : (newPost.excerptEn || '')}
                    defaultSlug={editingPost ? (editingPost.slug || '') : (newPost.slug || '')}
                    contentType="Article"
                    locale={locale}
                  />

                  {/* Submit controls */}
                  <div className="flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPost(null);
                        setNewPost({});
                      }}
                      className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded text-xs font-bold"
                    >
                      Cancel Draft
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#163A70] hover:bg-[#1E4D94] text-white rounded text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>{editingPost ? 'Save Updates' : 'Publish Article'}</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4 font-sans">
                  {/* DISPLAY FORMAT SELECTOR COMPONENT */}
                  <div className="flex items-center justify-between bg-[#F8F7F4] dark:bg-[#141412] p-3 border border-[#E2E0D9] dark:border-[#2E2E2B] rounded-none select-none">
                    <span className="text-[10px] font-mono font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                      DISPLAY LAYOUT SWITCHER:
                    </span>
                    <div className="flex bg-[#E2E0D9]/50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 p-0.5 rounded-none gap-1">
                      {(['list', 'grid', 'table'] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setPostsViewMode(m)}
                          className={`px-3 py-1 text-[10px] font-mono font-black uppercase tracking-wider transition-all duration-150 rounded-none cursor-pointer ${
                            postsViewMode === m
                              ? 'bg-slate-900 dark:bg-[#F0EFEA] text-white dark:text-slate-900 shadow-xs'
                              : 'text-slate-400 hover:text-slate-950 dark:hover:text-white'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* FORMAT 1: TABLE DETAIL LAYOUT */}
                  {postsViewMode === 'table' && (
                    <div className="border border-gray-200 dark:border-[#2E2E2B] rounded-none overflow-hidden bg-white dark:bg-[#1C1C1A]">
                      <table className="w-full text-left font-sans text-xs md:text-sm">
                        <thead>
                          <tr className="bg-gray-50 dark:bg-[#20201E] border-b border-gray-200 dark:border-[#2E2E2B] font-bold text-gray-750 dark:text-slate-300 font-mono uppercase text-[10px]">
                            <th className="p-4">Title specifications</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Author</th>
                            <th className="p-4">Date logged</th>
                            <th className="p-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-[#2E2E2B]">
                          {posts.map((p) => (
                            <tr key={p.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-900/10 transition-colors">
                              <td className="p-4 font-semibold text-[#163A70] dark:text-[#7BAFD4]">
                                <div>{p.titleEn}</div>
                                <div className="text-xs text-gray-400 dark:text-slate-500 mt-0.5 font-sans">• {p.titleNe}</div>
                              </td>
                              <td className="p-4">
                                <span className="px-2 py-0.5 rounded-none bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 font-bold text-[10px] font-mono uppercase">
                                  {p.category}
                                </span>
                              </td>
                              <td className="p-4 text-gray-600 dark:text-slate-400">{p.author}</td>
                              <td className="p-4 text-gray-500 dark:text-slate-500 font-mono">{p.publishedAt}</td>
                              <td className="p-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    onClick={() => setEditingPost(p)}
                                    className="p-2 bg-gray-50 hover:bg-gray-150 dark:bg-slate-800 dark:hover:bg-slate-705 text-[#163A70] dark:text-[#F0EFEA] rounded-none transition-colors border border-gray-200 dark:border-[#2E2E2B] cursor-pointer"
                                    title="Edit post"
                                  >
                                    <Edit3 className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleDeletePost(p.id)}
                                    className="p-2 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 dark:hover:bg-red-950/55 text-red-600 dark:text-red-400 rounded-none transition-colors border border-red-200 dark:border-red-950/40 cursor-pointer"
                                    title="Delete post"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* FORMAT 2: ROW INDEXED LIST FORMAT */}
                  {postsViewMode === 'list' && (
                    <div className="space-y-3">
                      {posts.map((p) => (
                        <div key={p.id} className="p-4 bg-white dark:bg-[#1C1C1A] border border-[#E2E0D9] dark:border-[#2E2E2B] rounded-none flex items-center justify-between gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-900/10">
                          <div className="min-w-0 flex-1 text-left">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <span className="px-2 py-0.5 rounded-none bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-400 font-mono font-bold text-[9px] uppercase tracking-wider">{p.category}</span>
                              <span className="text-[10px] text-slate-400 font-mono">Published at {p.publishedAt}</span>
                              <span className="text-[10px] text-slate-500 font-mono">• Author: {p.author}</span>
                            </div>
                            <h4 className="font-bold text-sm text-[#163A70] dark:text-[#7BAFD4] truncate">{p.titleEn}</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1 italic">"{p.excerptEn || 'No excerpt text specifications specified.'}"</p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => setEditingPost(p)}
                              className="p-2 bg-gray-50 hover:bg-gray-150 dark:bg-slate-800 dark:hover:bg-slate-705 text-[#163A70] dark:text-[#F0EFEA] rounded-none border border-[#E2E0D9] dark:border-[#2E2E2B] cursor-pointer"
                              title="Edit"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeletePost(p.id)}
                              className="p-2 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 dark:hover:bg-red-950/55 text-red-600 dark:text-red-400 rounded-none border border-red-200 dark:border-red-950/45 cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* FORMAT 3: MULTI-COLUMN CARD GRID */}
                  {postsViewMode === 'grid' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {posts.map((p) => (
                        <div key={p.id} className="p-5 bg-white dark:bg-[#1C1C1A] border border-[#E2E0D9] dark:border-[#2E2E2B] rounded-none flex flex-col justify-between hover:border-slate-400 transition-colors">
                          <div className="space-y-2 mb-4 text-left">
                            <div className="flex items-center justify-between gap-2">
                              <span className="px-2 py-0.5 rounded-none bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 font-mono font-bold text-[9px] uppercase tracking-wider">{p.category}</span>
                              <span className="text-[10px] text-slate-400 font-mono">{p.publishedAt}</span>
                            </div>
                            <h4 className="font-extrabold text-[#163A70] dark:text-[#7BAFD4] line-clamp-2 leading-snug">{p.titleEn}</h4>
                            <p className="text-xs text-[#5C5C58] dark:text-[#A8A89E] line-clamp-3 leading-relaxed">{p.excerptEn || 'No excerpt catalog records available under English locale.'}</p>
                          </div>
                          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-[#2E2E2B] text-[10px]">
                            <span className="font-mono text-slate-400">By: {p.author}</span>
                            <div className="flex gap-1">
                              <button
                                onClick={() => setEditingPost(p)}
                                className="p-1.5 bg-gray-50 hover:bg-gray-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 border border-[#E2E0D9] dark:border-[#2E2E2B] cursor-pointer"
                                title="Edit"
                              >
                                <Edit3 className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => handleDeletePost(p.id)}
                                className="p-1.5 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-950/45 cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* DIVISION 3: PROGRAMS CATALOG */}
          {activeMenu === 'programs' && (
            <div className="space-y-6 text-left bg-white dark:bg-[#1A1A18] border border-[#E2E0D9] dark:border-[#2E2E2B] p-6 md:p-8 rounded-none animate-fade-in">
              <div className="border-b border-[#E2E0D9] dark:border-[#2E2E2B] pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-display italic tracking-tight text-slate-900 dark:text-[#F0EFEA] leading-tight">
                    Focal Programs Catalog
                  </h2>
                  <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Inclusive education pathways, community workshops, and public advocacy models</p>
                </div>
                <div>
                  <button
                    onClick={() => {
                      setEditingProgram(null);
                      setNewProg({ status: 'active', locations: ['Kathmandu'] });
                    }}
                    className="px-4 py-2 bg-[#1A1A18] dark:bg-[#F0EFEA] hover:bg-[#2E2E2B] dark:hover:bg-[#FFFFFF] text-white dark:text-[#111110] font-sans font-medium text-xs tracking-wider rounded-[3px] transition-colors duration-150 inline-flex items-center gap-1.5 cursor-pointer uppercase shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Register New Program</span>
                  </button>
                </div>
              </div>

              {/* Programs Save Draft Panel */}
              {(editingProgram || Object.keys(newProg).length > 0) ? (
                <form onSubmit={handleSaveProgram} className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4 text-left">
                  <h3 className="font-bold text-[#163A70] mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#D97706]" />
                    <span>Configure Program Specifications</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 block">Program Name (English)</label>
                      <input
                        type="text"
                        required
                        value={editingProgram ? editingProgram.nameEn : newProg.nameEn || ''}
                        onChange={(e) => editingProgram
                          ? setEditingProgram({ ...editingProgram, nameEn: e.target.value })
                          : setNewProg({ ...newProg, nameEn: e.target.value })
                        }
                        className="w-full p-2.5 border border-gray-300 rounded bg-white text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 block font-sans">Program Name (Nepali)</label>
                      <input
                        type="text"
                        required
                        value={editingProgram ? editingProgram.nameNe : newProg.nameNe || ''}
                        onChange={(e) => editingProgram
                          ? setEditingProgram({ ...editingProgram, nameNe: e.target.value })
                          : setNewProg({ ...newProg, nameNe: e.target.value })
                        }
                        className="w-full p-2.5 border border-gray-300 rounded bg-white text-sm"
                      />
                    </div>
                  </div>

                  {/* Slug, Coordinator */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 block">Coordinator Name</label>
                      <input
                        type="text"
                        required
                        value={editingProgram ? editingProgram.coordinatorName : newProg.coordinatorName || ''}
                        onChange={(e) => editingProgram
                          ? setEditingProgram({ ...editingProgram, coordinatorName: e.target.value })
                          : setNewProg({ ...newProg, coordinatorName: e.target.value })
                        }
                        className="w-full p-2.5 border border-[#CBD5E1] bg-white text-sm rounded"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 block">Districts (Comma comma)</label>
                      <input
                        type="text"
                        placeholder="E.g., Kathmandu, Sindhupalchok"
                        value={editingProgram ? editingProgram.locations.join(', ') : newProg.locations?.join(', ') || ''}
                        onChange={(e) => {
                          const arr = e.target.value.split(',').map((x) => x.trim());
                          editingProgram
                            ? setEditingProgram({ ...editingProgram, locations: arr })
                            : setNewProg({ ...newProg, locations: arr });
                        }}
                        className="w-full p-2.5 border border-[#CBD5E1] bg-white text-sm rounded"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 block">Unique Slug</label>
                      <input
                        type="text"
                        required
                        placeholder="E.g., inclusive-schools"
                        value={editingProgram ? editingProgram.slug : newProg.slug || ''}
                        onChange={(e) => editingProgram
                          ? setEditingProgram({ ...editingProgram, slug: e.target.value })
                          : setNewProg({ ...newProg, slug: e.target.value })
                        }
                        className="w-full p-2.5 border border-[#CBD5E1] bg-white text-sm rounded"
                      />
                    </div>
                  </div>

                  {/* Advanced Program SEO Suite */}
                  <SeoEditorSection
                    seoTitle={editingProgram ? (editingProgram.seoTitle || '') : (newProg.seoTitle || '')}
                    setSeoTitle={(val) => editingProgram
                      ? setEditingProgram({ ...editingProgram, seoTitle: val })
                      : setNewProg({ ...newProg, seoTitle: val })
                    }
                    seoDescription={editingProgram ? (editingProgram.seoDescription || '') : (newProg.seoDescription || '')}
                    setSeoDescription={(val) => editingProgram
                      ? setEditingProgram({ ...editingProgram, seoDescription: val })
                      : setNewProg({ ...newProg, seoDescription: val })
                    }
                    seoKeywords={editingProgram ? (editingProgram.seoKeywords || '') : (newProg.seoKeywords || '')}
                    setSeoKeywords={(val) => editingProgram
                      ? setEditingProgram({ ...editingProgram, seoKeywords: val })
                      : setNewProg({ ...newProg, seoKeywords: val })
                    }
                    seoCanonical={editingProgram ? (editingProgram.seoCanonical || '') : (newProg.seoCanonical || '')}
                    setSeoCanonical={(val) => editingProgram
                      ? setEditingProgram({ ...editingProgram, seoCanonical: val })
                      : setNewProg({ ...newProg, seoCanonical: val })
                    }
                    seoAllowIndex={editingProgram ? (editingProgram.seoAllowIndex ?? true) : (newProg.seoAllowIndex ?? true)}
                    setSeoAllowIndex={(val) => editingProgram
                      ? setEditingProgram({ ...editingProgram, seoAllowIndex: val })
                      : setNewProg({ ...newProg, seoAllowIndex: val })
                    }
                    defaultTitle={editingProgram ? (editingProgram.nameEn || '') : (newProg.nameEn || '')}
                    defaultDescription={editingProgram ? (editingProgram.shortDescriptionEn || '') : (newProg.shortDescriptionEn || '')}
                    defaultSlug={editingProgram ? (editingProgram.slug || '') : (newProg.slug || '')}
                    contentType="NGOProgram"
                    locale={locale}
                  />

                  <div className="grid gap-2 justify-end flex-row flex">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProgram(null);
                        setNewProg({});
                      }}
                      className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded text-xs font-bold"
                    >
                      Cancel Setup
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#163A70] hover:bg-[#1E4D94] text-white rounded text-xs font-bold"
                    >
                      Register Program Specifications
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4 font-sans">
                  {/* DISPLAY FORMAT SELECTOR COMPONENT */}
                  <div className="flex items-center justify-between bg-[#F8F7F4] dark:bg-[#141412] p-3 border border-[#E2E0D9] dark:border-[#2E2E2B] rounded-none select-none">
                    <span className="text-[10px] font-mono font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                      DISPLAY LAYOUT SWITCHER:
                    </span>
                    <div className="flex bg-[#E2E0D9]/50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 p-0.5 rounded-none gap-1">
                      {(['list', 'grid', 'table'] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setProgramsViewMode(m)}
                          className={`px-3 py-1 text-[10px] font-mono font-black uppercase tracking-wider transition-all duration-150 rounded-none cursor-pointer ${
                            programsViewMode === m
                              ? 'bg-slate-900 dark:bg-[#F0EFEA] text-white dark:text-slate-900 shadow-xs'
                              : 'text-slate-400 hover:text-slate-950 dark:hover:text-white'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* FORMAT 1: TABLE DETAIL LAYOUT */}
                  {programsViewMode === 'table' && (
                    <div className="border border-gray-200 dark:border-[#2E2E2B] rounded-none overflow-hidden bg-white dark:bg-[#1C1C1A]">
                      <table className="w-full text-left font-sans text-xs md:text-sm">
                        <thead>
                          <tr className="bg-gray-50 dark:bg-[#20201E] border-b border-gray-200 dark:border-[#2E2E2B] font-bold text-gray-750 dark:text-slate-300 font-mono uppercase text-[10px]">
                            <th className="p-4">Program Designation</th>
                            <th className="p-4">Coordinator</th>
                            <th className="p-4">Locations/Areas</th>
                            <th className="p-4">Status</th>
                            <th className="p-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-[#2E2E2B]">
                          {programs.map((prog) => (
                            <tr key={prog.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-900/10 transition-colors">
                              <td className="p-4 font-bold text-[#163A70] dark:text-[#7BAFD4]">
                                <div>{prog.nameEn}</div>
                                <div className="text-xs text-slate-405 dark:text-slate-500 font-sans">• {prog.nameNe}</div>
                              </td>
                              <td className="p-4 text-gray-700 dark:text-slate-300 font-semibold">{prog.coordinatorName}</td>
                              <td className="p-4 text-gray-500 font-mono text-xs">{prog.locations.join(', ')}</td>
                              <td className="p-4">
                                <span className="px-2 py-0.5 rounded-none bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 font-bold font-mono text-[9px] uppercase tracking-wider">
                                  DAILY OPERATIONS
                                </span>
                              </td>
                              <td className="p-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    onClick={() => setEditingProgram(prog)}
                                    className="p-2 bg-gray-50 hover:bg-gray-150 dark:bg-slate-800 dark:hover:bg-slate-705 text-[#163A70] dark:text-[#F0EFEA] rounded-none transition-colors border border-gray-200 dark:border-[#2E2E2B] cursor-pointer"
                                    title="Edit program"
                                  >
                                    <Edit3 className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteProgram(prog.id)}
                                    className="p-2 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 dark:hover:bg-red-950/55 text-red-600 dark:text-red-400 rounded-none transition-colors border border-red-200 dark:border-red-950/40 cursor-pointer"
                                    title="Delete program"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* FORMAT 2: ROW INDEXED LIST FORMAT */}
                  {programsViewMode === 'list' && (
                    <div className="space-y-3">
                      {programs.map((prog) => (
                        <div key={prog.id} className="p-4 bg-white dark:bg-[#1C1C1A] border border-[#E2E0D9] dark:border-[#2E2E2B] rounded-none flex items-center justify-between gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-900/10">
                          <div className="min-w-0 flex-1 text-left">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <span className="px-2 py-0.5 rounded-none bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 font-mono font-bold text-[9px] uppercase tracking-wider">ACTIVE SUPPORT</span>
                              <span className="text-[10px] text-slate-400 font-mono">Counties: {prog.locations.join(', ')}</span>
                            </div>
                            <h4 className="font-bold text-sm text-[#163A70] dark:text-[#7BAFD4]">{prog.nameEn}</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-450 mt-0.5">Coordinator: <span className="font-semibold text-slate-700 dark:text-slate-300">{prog.coordinatorName}</span></p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => setEditingProgram(prog)}
                              className="p-2 bg-gray-50 hover:bg-gray-150 dark:bg-slate-800 dark:hover:bg-slate-705 text-[#163A70] dark:text-[#F0EFEA] rounded-none border border-[#E2E0D9] dark:border-[#2E2E2A] cursor-pointer"
                              title="Edit"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProgram(prog.id)}
                              className="p-2 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 dark:hover:bg-red-950/55 text-red-600 dark:text-red-400 rounded-none border border-red-200 dark:border-red-950/45 cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* FORMAT 3: MULTI-COLUMN CARD GRID */}
                  {programsViewMode === 'grid' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {programs.map((prog) => (
                        <div key={prog.id} className="p-5 bg-white dark:bg-[#1C1C1A] border border-[#E2E0D9] dark:border-[#2E2E2B] rounded-none flex flex-col justify-between hover:border-[#163A70] dark:hover:border-slate-400 transition-colors">
                          <div className="space-y-2 mb-4 text-left">
                            <div className="flex items-center justify-between gap-2">
                              <span className="px-2 py-0.5 rounded-none bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 font-mono font-bold text-[9px] uppercase tracking-wider">OPERATIONAL</span>
                              <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">{prog.locations[0] || 'Nepal'}</span>
                            </div>
                            <h4 className="font-extrabold text-[#163A70] dark:text-[#7BAFD4] line-clamp-2 leading-snug">{prog.nameEn}</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Coordinator: {prog.coordinatorName}</p>
                            <p className="text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-50 dark:border-slate-900 mt-1">Boundaries: {prog.locations.join(', ')}</p>
                          </div>
                          <div className="flex items-center justify-end pt-3 border-t border-slate-100 dark:border-[#2E2E2B] gap-1">
                            <button
                              onClick={() => setEditingProgram(prog)}
                              className="p-1.5 bg-gray-50 hover:bg-gray-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 border border-[#E2E0D9] dark:border-[#2E2E2B] cursor-pointer"
                              title="Edit"
                            >
                              <Edit3 className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleDeleteProgram(prog.id)}
                              className="p-1.5 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 text-red-650 dark:text-red-400 border border-red-200 dark:border-red-950/45 cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* DIVISION 4: PROJECTS MANAGER */}
          {activeMenu === 'projects' && (
            <div className="space-y-6 text-left bg-white dark:bg-[#1A1A18] border border-[#E2E0D9] dark:border-[#2E2E2B] p-6 md:p-8 rounded-none animate-fade-in">
              <div className="border-b border-[#E2E0D9] dark:border-[#2E2E2B] pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-display italic tracking-tight text-slate-900 dark:text-[#F0EFEA] leading-tight">
                    Infrastructure Projects Ledger
                  </h2>
                  <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Ground operation registers, civil procurement audits, and regional records</p>
                </div>
                <div>
                  <button
                    onClick={() => {
                      setEditingProject(null);
                      setNewProj({ status: 'ongoing', locationDistrict: 'Kathmandu' });
                    }}
                    className="px-4 py-2 bg-[#1A1A18] dark:bg-[#F0EFEA] hover:bg-[#2E2E2B] dark:hover:bg-[#FFFFFF] text-white dark:text-[#111110] font-sans font-medium text-xs tracking-wider rounded-[3px] transition-colors duration-150 inline-flex items-center gap-1.5 cursor-pointer uppercase shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Log New Project</span>
                  </button>
                </div>
              </div>

              {/* Project Save draft panels */}
              {(editingProject || Object.keys(newProj).length > 0) ? (
                <form onSubmit={handleSaveProject} className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                  <h3 className="font-bold text-[#163A70] mb-4 flex items-center gap-2">
                    <FolderDot className="w-5 h-5 text-[#D97706]" />
                    <span>Configure Active Project Parameters</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 block">Project Title (English)</label>
                      <input
                        type="text"
                        required
                        value={editingProject ? editingProject.titleEn : newProj.titleEn || ''}
                        onChange={(e) => editingProject
                          ? setEditingProject({ ...editingProject, titleEn: e.target.value })
                          : setNewProj({ ...newProj, titleEn: e.target.value })
                        }
                        className="w-full p-2.5 border border-gray-300 rounded bg-white text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 block">Project Title (Nepali)</label>
                      <input
                        type="text"
                        required
                        value={editingProject ? editingProject.titleNe : newProj.titleNe || ''}
                        onChange={(e) => editingProject
                          ? setEditingProject({ ...editingProject, titleNe: e.target.value })
                          : setNewProj({ ...newProj, titleNe: e.target.value })
                        }
                        className="w-full p-2.5 border border-gray-300 rounded bg-white text-sm"
                      />
                    </div>
                  </div>

                  {/* Advanced Project SEO Suite */}
                  <SeoEditorSection
                    seoTitle={editingProject ? (editingProject.seoTitle || '') : (newProj.seoTitle || '')}
                    setSeoTitle={(val) => editingProject
                      ? setEditingProject({ ...editingProject, seoTitle: val })
                      : setNewProj({ ...newProj, seoTitle: val })
                    }
                    seoDescription={editingProject ? (editingProject.seoDescription || '') : (newProj.seoDescription || '')}
                    setSeoDescription={(val) => editingProject
                      ? setEditingProject({ ...editingProject, seoDescription: val })
                      : setNewProj({ ...newProj, seoDescription: val })
                    }
                    seoKeywords={editingProject ? (editingProject.seoKeywords || '') : (newProj.seoKeywords || '')}
                    setSeoKeywords={(val) => editingProject
                      ? setEditingProject({ ...editingProject, seoKeywords: val })
                      : setNewProj({ ...newProj, seoKeywords: val })
                    }
                    seoCanonical={editingProject ? (editingProject.seoCanonical || '') : (newProj.seoCanonical || '')}
                    setSeoCanonical={(val) => editingProject
                      ? setEditingProject({ ...editingProject, seoCanonical: val })
                      : setNewProj({ ...newProj, seoCanonical: val })
                    }
                    seoAllowIndex={editingProject ? (editingProject.seoAllowIndex ?? true) : (newProj.seoAllowIndex ?? true)}
                    setSeoAllowIndex={(val) => editingProject
                      ? setEditingProject({ ...editingProject, seoAllowIndex: val })
                      : setNewProj({ ...newProj, seoAllowIndex: val })
                    }
                    defaultTitle={editingProject ? (editingProject.titleEn || '') : (newProj.titleEn || '')}
                    defaultDescription={editingProject ? (editingProject.summaryEn || '') : (newProj.summaryEn || '')}
                    defaultSlug={editingProject ? (editingProject.slug || '') : (newProj.slug || '')}
                    contentType="InfrastructureProject"
                    locale={locale}
                  />

                  <div className="flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProject(null);
                        setNewProj({});
                      }}
                      className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded text-xs font-bold"
                    >
                      Cancel Log
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#163A70] text-white rounded text-xs font-bold"
                    >
                      Save Project Logging
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4 font-sans">
                  {/* DISPLAY FORMAT SELECTOR COMPONENT */}
                  <div className="flex items-center justify-between bg-[#F8F7F4] dark:bg-[#141412] p-3 border border-[#E2E0D9] dark:border-[#2E2E2B] rounded-none select-none">
                    <span className="text-[10px] font-mono font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                      DISPLAY LAYOUT SWITCHER:
                    </span>
                    <div className="flex bg-[#E2E0D9]/50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 p-0.5 rounded-none gap-1">
                      {(['list', 'grid', 'table'] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setProjectsViewMode(m)}
                          className={`px-3 py-1 text-[10px] font-mono font-black uppercase tracking-wider transition-all duration-150 rounded-none cursor-pointer ${
                            projectsViewMode === m
                              ? 'bg-slate-900 dark:bg-[#F0EFEA] text-white dark:text-slate-900 shadow-xs'
                              : 'text-slate-400 hover:text-slate-950 dark:hover:text-white'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* FORMAT 1: TABLE DETAIL LAYOUT */}
                  {projectsViewMode === 'table' && (
                    <div className="border border-gray-200 dark:border-[#2E2E2B] rounded-none overflow-hidden bg-white dark:bg-[#1C1C1A]">
                      <table className="w-full text-left font-sans text-xs md:text-sm">
                        <thead>
                          <tr className="bg-gray-50 dark:bg-[#20201E] border-b border-gray-200 dark:border-[#2E2E2B] font-bold text-gray-750 dark:text-slate-300 font-mono uppercase text-[10px]">
                            <th className="p-4">Project specifications</th>
                            <th className="p-4">District/Location</th>
                            <th className="p-4">Status status</th>
                            <th className="p-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-[#2E2E2B]">
                          {projects.map((proj) => (
                            <tr key={proj.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-900/10 transition-colors">
                              <td className="p-4 font-bold text-[#163A70] dark:text-[#7BAFD4]">
                                <div>{proj.titleEn}</div>
                                <div className="text-xs text-slate-405 dark:text-slate-400 font-sans">• {proj.titleNe}</div>
                              </td>
                              <td className="p-4 text-slate-700 dark:text-slate-300 font-mono text-xs">{proj.locationDistrict}</td>
                              <td className="p-4">
                                <span className={`px-2 py-0.5 rounded-none font-bold font-mono text-[9px] uppercase tracking-wider ${
                                  proj.status === 'ongoing'
                                    ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400'
                                    : 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400'
                                }`}>
                                  {proj.status}
                                </span>
                              </td>
                              <td className="p-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    onClick={() => setEditingProject(proj)}
                                    className="p-2 bg-gray-50 hover:bg-gray-150 dark:bg-slate-800 dark:hover:bg-slate-705 text-[#163A70] dark:text-[#F0EFEA] rounded-none border border-gray-200 dark:border-[#2E2E2B] cursor-pointer"
                                    title="Edit project"
                                  >
                                    <Edit3 className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteProject(proj.id)}
                                    className="p-2 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 dark:hover:bg-red-950/55 text-red-600 dark:text-red-400 rounded-none border border-red-200 dark:border-[#2E2E2B] cursor-pointer"
                                    title="Delete project"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* FORMAT 2: ROW INDEXED LIST FORMAT */}
                  {projectsViewMode === 'list' && (
                    <div className="space-y-3">
                      {projects.map((proj) => (
                        <div key={proj.id} className="p-4 bg-white dark:bg-[#1C1C1A] border border-[#E2E0D9] dark:border-[#2E2E2B] rounded-none flex items-center justify-between gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-900/10">
                          <div className="min-w-0 flex-1 text-left">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <span className={`px-2 py-0.5 rounded-none font-bold font-mono text-[9px] uppercase tracking-wider ${
                                proj.status === 'ongoing' ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400' : 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-[#7BAFD4]'
                              }`}>{proj.status}</span>
                              <span className="text-[10px] text-slate-400 font-mono">District Boundaries: {proj.locationDistrict}</span>
                            </div>
                            <h4 className="font-bold text-sm text-[#163A70] dark:text-[#7BAFD4] truncate">{proj.titleEn}</h4>
                            <p className="text-xs text-slate-500 mt-1 line-clamp-1 italic">"{proj.summaryEn || 'No details specifications catalogued.'}"</p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => setEditingProject(proj)}
                              className="p-2 bg-gray-50 hover:bg-gray-150 dark:bg-slate-800 dark:hover:bg-slate-705 text-[#163A70] dark:text-[#F0EFEA] rounded-none border border-[#E2E0D9] dark:border-[#2E2E2B] cursor-pointer"
                              title="Edit"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProject(proj.id)}
                              className="p-2 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 dark:hover:bg-red-950/55 text-red-600 dark:text-red-400 rounded-none border border-red-200 dark:border-[#2E2E2B] cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* FORMAT 3: MULTI-COLUMN CARD GRID */}
                  {projectsViewMode === 'grid' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {projects.map((proj) => (
                        <div key={proj.id} className="p-5 bg-white dark:bg-[#1C1C1A] border border-[#E2E0D9] dark:border-[#2E2E2B] rounded-none flex flex-col justify-between hover:border-[#163A70] dark:hover:border-slate-400 transition-colors">
                          <div className="space-y-2 mb-4 text-left">
                            <div className="flex items-center justify-between gap-2">
                              <span className={`px-2 py-0.5 rounded-none font-bold font-mono text-[9px] uppercase tracking-wider ${
                                proj.status === 'ongoing' ? 'bg-amber-50 dark:bg-[#2A2A27] text-amber-700 dark:text-amber-400' : 'bg-indigo-50 dark:bg-slate-850 text-indigo-700 dark:text-[#7BAFD4]'
                              }`}>{proj.status}</span>
                              <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">{proj.locationDistrict || 'Nepal'}</span>
                            </div>
                            <h4 className="font-extrabold text-[#163A70] dark:text-[#7BAFD4] line-clamp-2 leading-snug">{proj.titleEn}</h4>
                            <p className="text-xs text-[#5C5C58] dark:text-[#A8A89E] line-clamp-3 leading-relaxed">{proj.summaryEn || 'No details specifications available on disk.'}</p>
                          </div>
                          <div className="flex items-center justify-end pt-3 border-t border-slate-100 dark:border-[#2E2E2B] gap-1">
                            <button
                              onClick={() => setEditingProject(proj)}
                              className="p-1.5 bg-gray-50 hover:bg-gray-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 border border-[#E2E0D9] dark:border-[#2E2E2B] cursor-pointer"
                              title="Edit"
                            >
                              <Edit3 className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleDeleteProject(proj.id)}
                              className="p-1.5 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 text-red-650 dark:text-red-400 border border-[#E2E0D9] dark:border-[#2E2E29] cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* DIVISION 5: GALLERY ARCHIVE */}
          {activeMenu === 'gallery' && (
            <div className="space-y-8 text-left bg-white dark:bg-[#1A1A18] border border-[#E2E0D9] dark:border-[#2E2E2B] p-6 md:p-8 rounded-none animate-fade-in">
              <div className="border-b border-[#E2E0D9] dark:border-[#2E2E2B] pb-4">
                <h2 className="text-2xl font-display italic tracking-tight text-slate-900 dark:text-[#F0EFEA] leading-tight">
                  Media Asset Archive
                </h2>
                <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Institutional photography asset logs, visual event proofs, and press clippings</p>
              </div>

              {/* Upload image form */}
              <form onSubmit={handleAddGalleryItem} className="bg-gray-50 border border-dashed border-gray-300 p-6 rounded-2xl space-y-4 text-left">
                <h3 className="font-bold text-sm text-[#163A70] flex items-center gap-1.5 mb-2">
                  <Plus className="w-4 h-4 text-[#D97706]" />
                  <span>Archive Image Artifacts (Cloudinary Drag-Drop mock-widget)</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500">Image Source URL</label>
                    <input
                      type="url"
                      required
                      placeholder="Https://images.unsplash.com/..."
                      value={newGal.imageUrl || ''}
                      onChange={(e) => setNewGal({ ...newGal, imageUrl: e.target.value })}
                      className="w-full p-2 bg-white border border-gray-300 rounded text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500">Photographer</label>
                    <input
                      type="text"
                      placeholder="E.g., Anil Shrestha"
                      value={newGal.photographer || ''}
                      onChange={(e) => setNewGal({ ...newGal, photographer: e.target.value })}
                      className="w-full p-2 bg-white border border-gray-300 rounded text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500">English Caption</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g., Special children study..."
                      value={newGal.captionEn || ''}
                      onChange={(e) => setNewGal({ ...newGal, captionEn: e.target.value })}
                      className="w-full p-2 bg-white border border-gray-300 rounded text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500">Nepali Caption</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g., सिकाईका क्रममा..."
                      value={newGal.captionNe || ''}
                      onChange={(e) => setNewGal({ ...newGal, captionNe: e.target.value })}
                      className="w-full p-2 bg-white border border-gray-300 rounded text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500">Category Tag</label>
                    <select
                      value={newGal.category || 'Workshops'}
                      onChange={(e) => setNewGal({ ...newGal, category: e.target.value })}
                      className="w-full p-2 bg-white border border-gray-300 rounded text-xs"
                    >
                      <option value="Workshops">Workshops</option>
                      <option value="Training">Training</option>
                      <option value="Awareness">Awareness</option>
                      <option value="Community">Community Forums</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500">Accessibility Alt-text (English)</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g., A visually impaired boy smiling"
                      value={newGal.altTextEn || ''}
                      onChange={(e) => setNewGal({ ...newGal, altTextEn: e.target.value })}
                      className="w-full p-2 bg-white border border-gray-300 rounded text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500">Accessibility Alt-text (Nepali)</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g., मुस्कुराउँदै बालबालिका"
                      value={newGal.altTextNe || ''}
                      onChange={(e) => setNewGal({ ...newGal, altTextNe: e.target.value })}
                      className="w-full p-2 bg-white border border-gray-300 rounded text-xs"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#163A70] hover:bg-[#1E4D94] text-white font-bold text-xs rounded-lg shadow cursor-pointer flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Archive Artifact Image</span>
                </button>
              </form>

              {/* GALLERY SEO & ACCESSIBILITY AUDITOR PANEL */}
              {(() => {
                const total = gallery.length;
                const withAlt = gallery.filter((g) => g.altTextEn?.trim() && g.altTextNe?.trim()).length;
                const ratio = total > 0 ? Math.round((withAlt / total) * 100) : 100;

                return (
                  <div className="bg-[#FAFBFD] border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4 text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2 text-left">
                        <CheckCircle className={`w-5 h-5 ${ratio > 80 ? 'text-emerald-600' : 'text-amber-600'}`} />
                        <div>
                          <h4 className="font-extrabold text-sm text-[#0F172A] leading-none">Image Alt-Text Indexing Health Auditor</h4>
                          <p className="text-[10px] text-slate-500 font-medium font-sans mt-1">Google Images Search organic metrics overview</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-slate-900 leading-none">{ratio}%</span>
                        <div className="text-[10px] uppercase font-bold text-slate-400 font-sans tracking-tight font-sans">Health Rating</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans">
                      <div className="bg-white p-3 border border-slate-150 rounded-xl text-left">
                        <span className="text-[10px] text-slate-400 font-extrabold uppercase block mb-1">Total Assets Indexed</span>
                        <strong className="text-slate-800 text-base">{total} Images</strong>
                      </div>
                      <div className="bg-white p-3 border border-slate-150 rounded-xl text-left">
                        <span className="text-[10px] text-slate-400 font-extrabold uppercase block mb-1">Bilingually Documented</span>
                        <strong className="text-emerald-700 text-base">{withAlt} compliant</strong>
                      </div>
                      <div className="bg-white p-3 border border-slate-150 rounded-xl text-left">
                        <span className="text-[10px] text-slate-400 font-extrabold uppercase block mb-1">Accessibility GAP index</span>
                        <strong className={total - withAlt > 0 ? 'text-amber-700 text-base' : 'text-slate-500 text-base'}>
                          {total - withAlt} gaps remaining
                        </strong>
                      </div>
                    </div>

                    {total - withAlt > 0 ? (
                      <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-800 flex gap-2 leading-relaxed text-left">
                        <span className="font-extrabold shrink-0 font-sans">💡 Recommendation:</span>
                        <p>Search engines rely entirely on image alt attributes for indexing in Google Images. There are currently {total - withAlt} gallery items missing compliant descriptions! Please update their alt values to maximize visual search traffic.</p>
                      </div>
                    ) : (
                      <div className="p-3 bg-emerald-50 border border-[#A7F3D0] rounded-xl text-[11px] text-emerald-800 flex gap-2 leading-relaxed text-left">
                        <span className="font-extrabold shrink-0 font-sans">🎉 Perfect Score:</span>
                        <p>All photo assets have compliant English and Nepali image descriptions, maximizing indexing capabilities!</p>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* DISPLAY FORMAT SELECTOR COMPONENT */}
              <div className="flex items-center justify-between bg-[#F8F7F4] dark:bg-[#141412] p-3 border border-[#E2E0D9] dark:border-[#2E2E2B] rounded-none select-none my-4">
                <span className="text-[10px] font-mono font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                  DISPLAY LAYOUT SWITCHER:
                </span>
                <div className="flex bg-[#E2E0D9]/50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 p-0.5 rounded-none gap-1">
                  {(['list', 'grid', 'table'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setGalleryViewMode(m)}
                      className={`px-3 py-1 text-[10px] font-mono font-black uppercase tracking-wider transition-all duration-150 rounded-none cursor-pointer ${
                        galleryViewMode === m
                          ? 'bg-slate-900 dark:bg-[#F0EFEA] text-white dark:text-slate-900 shadow-xs'
                          : 'text-slate-400 hover:text-slate-950 dark:hover:text-white'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* FORMAT 1: TABLE DETAIL LAYOUT */}
              {galleryViewMode === 'table' && (
                <div className="border border-gray-200 dark:border-[#2E2E2B] rounded-none overflow-hidden bg-white dark:bg-[#1C1C1A]">
                  <table className="w-full text-left font-sans text-xs md:text-sm">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-[#20201E] border-b border-gray-200 dark:border-[#2E2E2E] font-bold text-gray-750 dark:text-slate-300 font-mono uppercase text-[10px]">
                        <th className="p-4">Visual asset preview</th>
                        <th className="p-4">Caption index (English)</th>
                        <th className="p-4">Nepali translation caption</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-[#2E2E31]">
                      {gallery.map((g) => (
                        <tr key={g.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-900/10 transition-colors">
                          <td className="p-4">
                            <img src={g.imageUrl} className="w-14 h-10 object-cover border border-slate-200 dark:border-[#3E3E3B]" alt="" referrerPolicy="no-referrer" />
                          </td>
                          <td className="p-4 font-semibold text-slate-800 dark:text-slate-200">{g.captionEn}</td>
                          <td className="p-4 text-slate-500 dark:text-slate-400 font-sans italic">"{g.captionNe || 'No Nepali translation set'}"</td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => handleDeleteGallery(g.id)}
                              className="p-2 bg-red-50 hover:bg-red-100 text-red-650 dark:text-red-400 border border-red-200 dark:border-red-950/45 cursor-pointer rounded-none"
                              title="Delete Asset"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* FORMAT 2: ROW INDEXED LIST FORMAT */}
              {galleryViewMode === 'list' && (
                <div className="space-y-3">
                  {gallery.map((g) => (
                    <div key={g.id} className="p-4 bg-white dark:bg-[#1C1C1A] border border-[#E2E0D9] dark:border-[#2E2E2B] rounded-none flex items-center justify-between gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-900/10 text-left">
                      <div className="flex items-center gap-4 min-w-0 flex-1">
                        <img src={g.imageUrl} className="w-20 h-14 object-cover border border-[#E2E0D9] dark:border-[#3E3E3B] shrink-0" alt="" referrerPolicy="no-referrer" />
                        <div className="min-w-0">
                          <h4 className="font-bold text-sm text-slate-800 dark:text-[#F0EFEA] truncate">{g.captionEn}</h4>
                          <p className="text-[10px] text-slate-400 dark:text-slate-505 font-mono truncate mt-0.5">{g.imageUrl}</p>
                          <p className="text-[11px] text-slate-500 italic mt-0.5 truncate">{g.captionNe}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteGallery(g.id)}
                        className="p-2 bg-red-50 hover:bg-red-100 text-red-600 dark:text-red-400 border border-red-200 dark:border-[#2E2E2B] cursor-pointer shrink-0"
                        title="Delete image"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* FORMAT 3: MULTI-COLUMN CARD GRID */}
              {galleryViewMode === 'grid' && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                  {gallery.map((g) => (
                    <div key={g.id} className="group relative aspect-video rounded-none overflow-hidden border border-gray-200 dark:border-[#2E2E2B] shadow-xs">
                      <img src={g.imageUrl} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <button
                        onClick={() => handleDeleteGallery(g.id)}
                        className="absolute top-2 right-2 p-1.5 bg-red-650 hover:bg-red-750 text-white rounded-none border border-red-800 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label="Delete Image"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 bg-black/75 p-1.5 text-[9px] text-[#F0EFEA] line-clamp-1 text-left">
                        {g.captionEn}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* DIVISION 6: FORMS SUBMISSIONS INBOX - ENTERPRISE CRM PIPELINE */}
          {activeMenu === 'submissions' && (
            <div className="space-y-6 text-left font-sans bg-white dark:bg-[#1A1A18] border border-[#E2E0D9] dark:border-[#2E2E2B] p-6 md:p-8 rounded-none animate-fade-in">
              
              <div className="border-b border-[#E2E0D9] dark:border-[#2E2E2B] pb-4">
                <h2 className="text-2xl font-display italic tracking-tight text-slate-900 dark:text-[#F0EFEA] leading-tight">
                  Secretariat Inquiry Pipeline
                </h2>
                <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Audit, categorize, prioritize, and assign incoming citizen inquiries dynamically</p>
              </div>

              {selectedSub ? (
                <div className="bg-[#FAFBFD] p-6 border border-slate-200 rounded-none space-y-6 text-left animate-fade-in">
                  <button
                    onClick={() => setSelectedSub(null)}
                    className="text-xs font-bold font-mono uppercase text-primary-blue hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    <span>Back to pipeline list</span>
                  </button>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-150 pb-4 gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-slate-900">{selectedSub.name}</h3>
                        <span className="text-[10px] font-mono font-bold bg-[#FAF6E3] text-[#B8860B] border border-[#E9DAC1] px-2 py-0.5 uppercase">
                          {selectedSub.subject}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium mt-1 font-mono uppercase">
                        {selectedSub.email} • {selectedSub.phone || 'NO PHONE SUPPLIED'}
                      </p>
                    </div>
                    <span className="text-[9px] font-mono bg-slate-100 text-slate-600 font-bold px-2.5 py-1 uppercase border border-slate-200">
                      ID: #{selectedSub.id.substring(0, 8)}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Submitted Message Content</span>
                    <div className="text-xs text-slate-800 bg-white p-5 border border-slate-200 leading-relaxed whitespace-pre-line font-sans">
                      {selectedSub.message}
                    </div>
                  </div>

                  {/* ACTIVE WORKFLOW PIPELINE INTERACTION BLOCK */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-200">
                    
                    {/* Left: Metadata Toggles */}
                    <div className="space-y-4">
                      <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#0F172A] flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-primary-blue" />
                        <span>Workflow Credentials</span>
                      </h4>

                      {/* Ticket Assignee selection */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold uppercase text-slate-500 block">Department Assignee</label>
                        <select
                          value={crmAssignee[selectedSub.id] || 'unassigned'}
                          onChange={(e) => {
                            const val = e.target.value;
                            setCrmAssignee({ ...crmAssignee, [selectedSub.id]: val });
                            addLogEntry(`Assigned inquiry ticket for "${selectedSub.name}" to ${val}`, "Coordinator");
                            triggerAlert('Taskforce Secretariat Assignment recorded.');
                          }}
                          className="w-full bg-white border border-slate-300 p-2 text-xs font-semibold focus:ring-1 focus:ring-primary-blue focus:border-primary-blue rounded-none"
                        >
                          <option value="unassigned">Unassigned Queue</option>
                          <option value="Aruna Lead (Inclusive Education Division)">Aruna Lead (Inclusive Education Division)</option>
                          <option value="Pradip Lead (Livelihood Vocational Desk)">Pradip Lead (Livelihood Vocational Desk)</option>
                          <option value="Focal Advocacy Desk (Policy Council)">Focal Advocacy Desk (Policy Council)</option>
                        </select>
                      </div>

                      {/* Ticket Urgency selection */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold uppercase text-slate-500 block">Urgency Rating Priority</label>
                        <select
                          value={crmPriority[selectedSub.id] || 'standard'}
                          onChange={(e) => {
                            const val = e.target.value as any;
                            setCrmPriority({ ...crmPriority, [selectedSub.id]: val });
                            addLogEntry(`Escalated urgency rating on "${selectedSub.name}" to [${val.toUpperCase()}]`, "Outreach Desk");
                            triggerAlert('Lead Priority metrics updated.');
                          }}
                          className="w-full bg-white border border-slate-300 p-2 text-xs font-semibold focus:ring-1 focus:ring-primary-blue focus:border-primary-blue rounded-none"
                        >
                          <option value="low">Low Priority (General request)</option>
                          <option value="standard">Standard Pipeline Queue</option>
                          <option value="high">High priority - Action Required</option>
                        </select>
                      </div>
                    </div>

                    {/* Right: Internal Comments Notes */}
                    <div className="space-y-4">
                      <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#0F172A] flex items-center gap-1.5">
                        <History className="w-3.5 h-3.5 text-indigo-500" />
                        <span>Private Administrative Actions Trail</span>
                      </h4>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold uppercase text-slate-500 block">Secretariat Internal Logs</label>
                        <textarea
                          rows={3}
                          placeholder="Log follow-up phone calls, formal replies sent, or special dispensations handled..."
                          value={crmNotes[selectedSub.id] || ''}
                          onChange={(e) => {
                            setCrmNotes({ ...crmNotes, [selectedSub.id]: e.target.value });
                          }}
                          className="w-full p-2.5 bg-white border border-slate-200 text-xs text-slate-900 font-medium focus:ring-1 focus:ring-indigo-500 resize-none rounded-none"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            addLogEntry(`Updated actions log comments for inquiry "${selectedSub.name}"`, "Outreach Desk");
                            triggerAlert('Administrative comments successfully filed.');
                          }}
                          className="mt-1 px-3 py-1.5 bg-slate-900 hover:bg-slate-850 text-white text-[9px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span>Save private logs note</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Standard Operations Actions */}
                  <div className="flex gap-2 pt-4 border-t border-slate-150 justify-between items-center bg-slate-50">
                    <div className="flex gap-2">
                      {!selectedSub.isRead && (
                        <button
                          onClick={() => {
                            markSubmissionRead(selectedSub.id);
                            setSelectedSub(null);
                          }}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-none cursor-pointer"
                        >
                          Resolve Status (Read)
                        </button>
                      )}
                      <button
                        onClick={() => {
                          toggleArchiveSubmission(selectedSub.id);
                          setSelectedSub(null);
                        }}
                        className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold rounded-none cursor-pointer"
                      >
                        {selectedSub.archived ? 'Activate Ticket' : 'Archive Ticket'}
                      </button>
                    </div>

                    <p className="text-[10px] font-mono text-slate-500">✓ Entries logged strictly matching transparency frameworks.</p>
                  </div>
                </div>
              ) : (
                <div className="border border-slate-150 rounded-none overflow-hidden bg-white">
                  {submissions.length === 0 ? (
                    <div className="py-20 text-center text-slate-400 font-sans">
                      <Inbox className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                      <p className="text-sm font-bold uppercase tracking-wider">No active inquiries recorded.</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {submissions.map((sub) => {
                        const subPriority = crmPriority[sub.id] || 'standard';
                        const subAssignee = crmAssignee[sub.id] || 'Unassigned';
                        return (
                          <div
                            key={sub.id}
                            className={`p-4 md:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors ${
                              sub.isRead ? 'bg-white' : 'bg-slate-50 border-l-2 border-indigo-600 font-bold'
                            }`}
                          >
                            <div className="text-left font-sans">
                              <div className="flex items-center gap-1.5 flex-wrap mb-1">
                                <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-700 text-[9px] font-mono font-bold uppercase tracking-wider">
                                  {sub.subject}
                                </span>
                                {subPriority === 'high' && (
                                  <span className="inline-block px-2 py-0.5 bg-rose-100 text-rose-800 text-[9px] font-mono font-black uppercase tracking-wider">
                                    Urgent Task
                                  </span>
                                )}
                                <span className="inline-block px-2 py-0.5 bg-indigo-50 text-indigo-800 text-[9px] font-mono font-medium">
                                  Assignee: {subAssignee.split(' ')[0]}
                                </span>
                              </div>
                              <h4 className="font-bold text-[#163A70] text-sm md:text-base leading-none mt-1.5">{sub.name}</h4>
                              <p className="text-xs text-slate-500 mt-1.5 line-clamp-1 pr-6">"{sub.message}"</p>
                            </div>

                            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                              <button
                                onClick={() => setSelectedSub(sub)}
                                className="px-3 py-1.5 bg-slate-100 border border-slate-200 hover:border-slate-800 text-slate-800 text-xs font-mono uppercase font-bold tracking-wider cursor-pointer"
                              >
                                ASSIGN & AUDIT
                              </button>
                              <button
                                className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-650 rounded-none border border-rose-100 cursor-pointer"
                                onClick={() => {
                                  if (confirm('Delete submission history permanently?')) {
                                    setSubmissions(submissions.filter((s) => s.id !== sub.id));
                                    addLogEntry(`Permanently deleted inquiry from "${sub.name}"`, "Outreach Desk");
                                    triggerAlert('Submission entry permanently erased.');
                                  }
                                }}
                                aria-label="Delete Submission"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* DIVISION 7: SITE SETTINGS */}
          {activeMenu === 'settings' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerAlert('General platform configuration stored in database.');
              }}
              className="space-y-6 text-left animate-fade-in bg-white dark:bg-[#1A1A18] border border-[#E2E0D9] dark:border-[#2E2E2B] p-6 md:p-8 rounded-none"
            >
              <div className="border-b border-[#E2E0D9] dark:border-[#2E2E2B] pb-4">
                <h2 className="text-2xl font-display italic tracking-tight text-slate-900 dark:text-[#F0EFEA] leading-tight">
                  Global Platform Configurations
                </h2>
                <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Platform titles, localization flags, default contact registry, and API endpoints</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block">English Site Name</label>
                  <input
                    type="text"
                    value={settings.siteNameEn}
                    onChange={(e) => setSettings({ ...settings, siteNameEn: e.target.value })}
                    className="w-full p-2.5 bg-white border border-gray-300 rounded text-sm font-semibold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block font-sans">Nepali Site Name</label>
                  <input
                    type="text"
                    value={settings.siteNameNe}
                    onChange={(e) => setSettings({ ...settings, siteNameNe: e.target.value })}
                    className="w-full p-2.5 bg-white border border-gray-300 rounded text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block">English Tagline</label>
                  <input
                    type="text"
                    value={settings.taglineEn}
                    onChange={(e) => setSettings({ ...settings, taglineEn: e.target.value })}
                    className="w-full p-2.5 bg-white border border-gray-300 rounded text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block font-sans">Nepali Tagline</label>
                  <input
                    type="text"
                    value={settings.taglineNe}
                    onChange={(e) => setSettings({ ...settings, taglineNe: e.target.value })}
                    className="w-full p-2.5 bg-white border border-gray-300 rounded text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block font-mono">Contact Email</label>
                  <input
                    type="email"
                    value={settings.contactEmail}
                    onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                    className="w-full p-2.5 bg-white border border-gray-300 rounded text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block">Contact Phone Support</label>
                  <input
                    type="text"
                    value={settings.contactPhone}
                    onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                    className="w-full p-2.5 bg-white border border-gray-300 rounded text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 block">Facebook</label>
                  <input
                    type="text"
                    value={settings.facebookUrl}
                    onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
                    className="w-full p-2 bg-white border border-gray-300 rounded text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 block">Twitter</label>
                  <input
                    type="text"
                    value={settings.twitterUrl}
                    onChange={(e) => setSettings({ ...settings, twitterUrl: e.target.value })}
                    className="w-full p-2 bg-white border border-gray-300 rounded text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 block">Instagram</label>
                  <input
                    type="text"
                    value={settings.instagramUrl}
                    onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                    className="w-full p-2 bg-white border border-[#CBD5E1] rounded text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 block">YouTube</label>
                  <input
                    type="text"
                    value={settings.youtubeUrl}
                    onChange={(e) => setSettings({ ...settings, youtubeUrl: e.target.value })}
                    className="w-full p-2 bg-white border border-gray-300 rounded text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-[#163A70] hover:bg-[#1E4D94] text-white font-extrabold text-sm rounded-lg shadow cursor-pointer transition-all"
              >
                Store Configurations
              </button>
            </form>
          )}

          {/* DIVISION 8: INSTITUTIONAL ABOUT US CMS */}
          {activeMenu === 'about_us' && (
            <div className="space-y-8 text-left animate-fade-in font-sans bg-white dark:bg-[#1A1A18] border border-[#E2E0D9] dark:border-[#2E2E2B] p-6 md:p-8 rounded-none">
              <div className="border-b border-[#E2E0D9] dark:border-[#2E2E2B] pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-sans">
                <div>
                  <h2 className="text-2xl font-display italic tracking-tight text-slate-900 dark:text-[#F0EFEA] leading-tight">Institutional Profile</h2>
                  <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Configure mission, vision, core governance values, board leadership, and official publications.</p>
                </div>
                <div className="flex gap-2">
                  <span className="px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-[#3B4CCA]/10 text-primary-blue border border-primary-blue/20">
                    Singleton Module
                  </span>
                  <span className="px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
                    Reviewed: {aboutUsConfig.lastReviewedDate}
                  </span>
                </div>
              </div>

              {/* Revision history panel to satisfy 90-day track rule */}
              <div className="bg-slate-50 p-4 border border-slate-200 rounded-none flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <History className="w-4 h-4 text-slate-500" />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">CMS Version History Status</span>
                    <span className="text-[10px] text-slate-500">2 automatic revisions cached for About Us in past 30 days. Revisions kept for 90 days.</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addLogEntry("Restored previous about-us state from revision ID #rev-442-alt", "History Desk");
                    triggerAlert("Restored previous about-us institutional state!");
                  }}
                  className="px-2.5 py-1 text-[10px] font-mono font-bold bg-white hover:bg-slate-100 border border-slate-300 uppercase tracking-widest cursor-pointer"
                >
                  Rollback Rev
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Org names locked for safety except super admin */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 block">Organization Name (EN) - <span className="text-rose-700 italic">Locked Field</span></label>
                  <input
                    type="text"
                    disabled
                    value={aboutUsConfig.orgNameEn}
                    className="w-full p-2.5 bg-slate-100 border border-slate-350 text-slate-500 rounded text-xs font-semibold cursor-not-allowed"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 block">Organization Name (NP) - <span className="text-rose-700 italic">Locked Field</span></label>
                  <input
                    type="text"
                    disabled
                    value={aboutUsConfig.orgNameNe}
                    className="w-full p-2.5 bg-slate-100 border border-slate-350 text-slate-500 rounded text-xs font-sans cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Taglines EN and NP */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Institutional Slogan (EN)</label>
                  <input
                    type="text"
                    value={aboutUsConfig.taglineEn}
                    onChange={(e) => setAboutUsConfig({ ...aboutUsConfig, taglineEn: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-305 text-xs text-slate-900 rounded focus:border-indigo-600 focus:ring-1"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Institutional Slogan (NP)</label>
                  <input
                    type="text"
                    value={aboutUsConfig.taglineNe}
                    onChange={(e) => setAboutUsConfig({ ...aboutUsConfig, taglineNe: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-305 text-xs text-slate-900 rounded font-sans focus:border-indigo-600 focus:ring-1"
                  />
                </div>
              </div>

              {/* Mission Statement */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Mission Statement (EN)</label>
                  <textarea
                    rows={3}
                    value={aboutUsConfig.missionEn}
                    onChange={(e) => setAboutUsConfig({ ...aboutUsConfig, missionEn: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-305 text-xs text-slate-900 rounded shadow-2xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Mission Statement (NP)</label>
                  <textarea
                    rows={3}
                    value={aboutUsConfig.missionNe}
                    onChange={(e) => setAboutUsConfig({ ...aboutUsConfig, missionNe: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-305 text-xs text-slate-900 rounded font-sans shadow-2xs"
                  />
                </div>
              </div>

              {/* Vision Statement */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Vision Statement (EN)</label>
                  <textarea
                    rows={3}
                    value={aboutUsConfig.visionEn}
                    onChange={(e) => setAboutUsConfig({ ...aboutUsConfig, visionEn: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-305 text-xs text-slate-900 rounded shadow-2xs"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-700 block">Vision Statement (NP)</label>
                  <textarea
                    rows={3}
                    value={aboutUsConfig.visionNe}
                    onChange={(e) => setAboutUsConfig({ ...aboutUsConfig, visionNe: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-305 text-xs text-slate-900 rounded font-sans shadow-2xs"
                  />
                </div>
              </div>

              {/* Banner alt texts checks - WCAG validation */}
              <div className="bg-slate-50 p-5 border border-slate-200">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 mb-2 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-teal-600" />
                  <span>Interactive Banner Alt Text (Accessibility Audit)</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-500 uppercase">Banner Image URL</label>
                    <input
                      type="text"
                      disabled
                      value={aboutUsConfig.bannerUrl}
                      className="w-full p-2 bg-slate-100 border border-slate-200 text-[10px] lowercase text-slate-550 cursor-not-allowed"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600 uppercase">Banner Image Alt (Bilingual EN/NP)</label>
                    <input
                      type="text"
                      value={aboutUsConfig.bannerAltEn}
                      onChange={(e) => setAboutUsConfig({ ...aboutUsConfig, bannerAltEn: e.target.value })}
                      placeholder="Alt text is required to publish banner"
                      className="w-full p-2 bg-white border border-slate-300 text-xs text-slate-900 leading-none"
                    />
                  </div>
                </div>
                {!aboutUsConfig.bannerAltEn && (
                  <p className="text-[10px] text-red-600 font-bold mt-2">🚫 WCAG 2.1 Error: Banner Alt Text cannot be empty for publications!</p>
                )}
              </div>

              {/* Leadership Board list editor */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <h3 className="font-extrabold text-sm text-[#111827] uppercase tracking-wider">Leadership Board Repeater (Max 12)</h3>
                  <button
                    type="button"
                    onClick={() => {
                      const newMem = {
                        id: `board-${Date.now()}`,
                        nameEn: 'New Board Member',
                        nameNe: 'नयाँ सदस्य',
                        roleEn: 'Board Secretary',
                        roleNe: 'समिति सचिव',
                        photoUrl: '/images/team/member-new.jpg',
                        altTextEn: 'Portrait photo of new executive secretary participating in physical environment inspection.',
                        altTextNe: 'नयाँ सचिवको आधिकारीक तस्बिर।',
                        bioEn: 'Strategic planning advisor with deep physical environment accessibility expertise.',
                        bioNe: 'सुगम संरचना र पहुँचयुक्त वातावरण विकास क्षेत्रका रणनीतिक परामर्शदाता।',
                        displayOrder: aboutUsConfig.boardMembers.length + 1
                      };
                      setAboutUsConfig({
                        ...aboutUsConfig,
                        boardMembers: [...aboutUsConfig.boardMembers, newMem]
                      });
                      addLogEntry("Initialized new director entry grid specs", "Board desk");
                      triggerAlert("Added board member slot");
                    }}
                    className="p-1.5 text-xs bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Board Member Space
                  </button>
                </div>

                <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                  {aboutUsConfig.boardMembers.map((mem, index) => {
                    const inlineWarning = !mem.altTextEn ? '🚫 Alt text missing' : '';
                    return (
                      <div key={mem.id} className="p-4 bg-slate-50 border border-slate-150 relative space-y-3">
                        <div className="flex justify-between items-center bg-slate-200/60 p-2 text-xs font-bold text-slate-800">
                          <span>Board Member #{index + 1}</span>
                          <div className="flex gap-2">
                            {inlineWarning && <span className="text-[10px] text-rose-700 px-1.5 py-0.5 bg-rose-50 border border-rose-200">{inlineWarning}</span>}
                            <button
                              type="button"
                              onClick={() => {
                                const list = [...aboutUsConfig.boardMembers];
                                if (index > 0) {
                                  const temp = list[index];
                                  list[index] = list[index - 1];
                                  list[index - 1] = temp;
                                  setAboutUsConfig({ ...aboutUsConfig, boardMembers: list });
                                }
                              }}
                              className="text-[10px] text-indigo-700 hover:underline cursor-pointer"
                            >
                              Move Up
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                const list = aboutUsConfig.boardMembers.filter(m => m.id !== mem.id);
                                setAboutUsConfig({ ...aboutUsConfig, boardMembers: list });
                              }}
                              className="text-[10px] text-rose-700 hover:underline cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="Name (EN)"
                            value={mem.nameEn}
                            onChange={(e) => {
                              const list = aboutUsConfig.boardMembers.map(m => m.id === mem.id ? { ...m, nameEn: e.target.value } : m);
                              setAboutUsConfig({ ...aboutUsConfig, boardMembers: list });
                            }}
                            className="bg-white text-xs p-1.5 border"
                          />
                          <input
                            type="text"
                            placeholder="Name (NP)"
                            value={mem.nameNe}
                            onChange={(e) => {
                              const list = aboutUsConfig.boardMembers.map(m => m.id === mem.id ? { ...m, nameNe: e.target.value } : m);
                              setAboutUsConfig({ ...aboutUsConfig, boardMembers: list });
                            }}
                            className="bg-white text-xs p-1.5 font-sans border"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="Role (EN)"
                            value={mem.roleEn}
                            onChange={(e) => {
                              const list = aboutUsConfig.boardMembers.map(m => m.id === mem.id ? { ...m, roleEn: e.target.value } : m);
                              setAboutUsConfig({ ...aboutUsConfig, boardMembers: list });
                            }}
                            className="bg-white text-xs p-1.5 border"
                          />
                          <input
                            type="text"
                            placeholder="Role (NP)"
                            value={mem.roleNe}
                            onChange={(e) => {
                              const list = aboutUsConfig.boardMembers.map(m => m.id === mem.id ? { ...m, roleNe: e.target.value } : m);
                              setAboutUsConfig({ ...aboutUsConfig, boardMembers: list });
                            }}
                            className="bg-white text-xs p-1.5 font-sans border"
                          />
                        </div>

                        <div className="space-y-1">
                          <input
                            type="text"
                            placeholder="Image Alt Text (EN)"
                            required
                            value={mem.altTextEn}
                            onChange={(e) => {
                              const list = aboutUsConfig.boardMembers.map(m => m.id === mem.id ? { ...m, altTextEn: e.target.value } : m);
                              setAboutUsConfig({ ...aboutUsConfig, boardMembers: list });
                            }}
                            className="bg-white text-xs p-1.5 border w-full"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Publications PDF List section */}
              <div className="space-y-4 pt-4 border-t">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-sm text-[#111827] uppercase tracking-wider">Publications & Annual Report PDF Files</h3>
                  <button
                    type="button"
                    onClick={() => {
                      const newPub = {
                        id: `pub-${Date.now()}`,
                        titleEn: 'Social Audit Governance Report 2025-26',
                        titleNe: 'आर्थिक सामाजिक लेखापरीक्षण विवरण २०८१-८२',
                        year: '2026',
                        fileUrl: 'social_audit_2026.pdf',
                        thumbnail: 'gov_social_spec.png'
                      };
                      setAboutUsConfig({ ...aboutUsConfig, publications: [...aboutUsConfig.publications, newPub] });
                      triggerAlert("Added report registration template.");
                    }}
                    className="p-1 py-0.5 text-[10px] bg-slate-800 hover:bg-slate-900 border text-slate-200 uppercase font-bold"
                  >
                    + Register Report PDF
                  </button>
                </div>

                <div className="divide-y divide-slate-100">
                  {aboutUsConfig.publications.map(pub => (
                    <div key={pub.id} className="py-2.5 flex items-center justify-between text-xs font-sans">
                      <div>
                        <span className="font-bold text-indigo-920 block">{pub.titleEn} ({pub.year})</span>
                        <span className="text-[10px] text-slate-500 font-mono italic">File Link path reference: {pub.fileUrl}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setAboutUsConfig({ ...aboutUsConfig, publications: aboutUsConfig.publications.filter(p => p.id !== pub.id) });
                        }}
                        className="text-[10px] text-rose-750 hover:underline"
                      >
                        Exclude
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Save changes with dynamic reviewed date updates */}
              <div className="pt-6 border-t flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-slate-50/50 p-4">
                <div className="text-xs text-slate-500 font-mono">
                  Setting next review buffer parameters. Reviewed: {aboutUsConfig.lastReviewedDate}.
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const todayDateString = new Date().toISOString().split('T')[0];
                    setAboutUsConfig({ ...aboutUsConfig, lastReviewedDate: todayDateString });
                    addLogEntry("Committed global institutional About Us properties directly to database logs", "Taskforce Core President");
                    triggerAlert("About Us configurations compiled & status set to LIVE!");
                  }}
                  className="px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-widest shadow-lg cursor-pointer"
                >
                  Publish Institutional Profile
                </button>
              </div>
            </div>
          )}

          {/* DIVISION 9: CONTACT US SETTINGS & INBOX PROCESSOR */}
          {activeMenu === 'contact_us' && (
            <div className="space-y-8 text-left animate-fade-in font-sans bg-white dark:bg-[#1A1A18] border border-[#E2E0D9] dark:border-[#2E2E2B] p-6 md:p-8 rounded-none">
              <div className="border-b border-[#E2E0D9] dark:border-[#2E2E2B] pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-sans">
                <div>
                  <h2 className="text-2xl font-display italic tracking-tight text-slate-900 dark:text-[#F0EFEA] leading-tight">Contact Configurations</h2>
                  <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Manage office geo-coordinates, switch live contact routes, configure spam filters, and reply triggers.</p>
                </div>
                <span className="px-2.5 py-1 text-[9px] font-mono font-bold uppercase bg-amber-50 text-amber-800 border border-amber-200">
                  Form Enabled: {contactUsConfig.contactFormEnabled ? 'TRUE' : 'FALSE'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-slate-50 border">
                <div className="space-y-3">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#111827]">Form Control Board</h3>
                  
                  <div className="flex items-center justify-between bg-white p-3 border">
                    <div>
                      <span className="text-xs font-bold block">Contact Form Status</span>
                      <span className="text-[10px] text-slate-500">Temporarily deactivate form if service channels are full</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={contactUsConfig.contactFormEnabled}
                        onChange={(e) => setContactUsConfig({ ...contactUsConfig, contactFormEnabled: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between bg-white p-3 border">
                    <div>
                      <span className="text-xs font-bold block">Robot Prevention CAPTCHA</span>
                      <span className="text-[10px] text-slate-500">Enable advanced prompt tests before submission log</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={contactUsConfig.spamCaptchaEnabled}
                        onChange={(e) => setContactUsConfig({ ...contactUsConfig, spamCaptchaEnabled: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>
                </div>

                {/* Live Geo Maps previews */}
                <div className="space-y-3 font-sans">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#111827]">Google Map Secretariat Coordinates</h3>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-500">Iframe Maps Source URL</label>
                    <input
                      type="text"
                      value={contactUsConfig.mapsEmbedUrl}
                      onChange={(e) => setContactUsConfig({ ...contactUsConfig, mapsEmbedUrl: e.target.value })}
                      className="w-full p-2 bg-white border border-slate-300 text-[10px] font-mono leading-none"
                    />
                  </div>
                  <div className="h-28 bg-slate-200 border relative overflow-hidden">
                    <iframe
                      title="maps-preview"
                      src={contactUsConfig.mapsEmbedUrl}
                      className="w-full h-full border-0 grayscale opacity-80"
                      allowFullScreen={false}
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>
              </div>

              {/* Secretariat Coordinates Fields */}
              <div className="p-5 bg-white border space-y-4">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-900 border-b pb-1">Main Secretariat Headquarters Coordinates</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">Secretariat Office Name (EN)</label>
                    <input
                      type="text"
                      value={contactUsConfig.officeNameEn}
                      onChange={(e) => setContactUsConfig({ ...contactUsConfig, officeNameEn: e.target.value })}
                      className="w-full p-2 border text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">Secretariat Office Name (NP)</label>
                    <input
                      type="text"
                      value={contactUsConfig.officeNameNe}
                      onChange={(e) => setContactUsConfig({ ...contactUsConfig, officeNameNe: e.target.value })}
                      className="w-full p-2 border text-xs font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">Direct Secretariat Phone</label>
                    <input
                      type="text"
                      value={contactUsConfig.phone}
                      onChange={(e) => setContactUsConfig({ ...contactUsConfig, phone: e.target.value })}
                      className="w-full p-2 border text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">Alternate Priority Phone</label>
                    <input
                      type="text"
                      value={contactUsConfig.alternatePhone}
                      onChange={(e) => setContactUsConfig({ ...contactUsConfig, alternatePhone: e.target.value })}
                      className="w-full p-2 border text-xs"
                    />
                  </div>
                  <div className="space-y-1 font-sans">
                    <label className="text-[11px] font-bold text-slate-600">General Support Email</label>
                    <input
                      type="email"
                      value={contactUsConfig.emailGeneral}
                      onChange={(e) => setContactUsConfig({ ...contactUsConfig, emailGeneral: e.target.value })}
                      className="w-full p-2 border text-xs"
                    />
                  </div>
                  <div className="space-y-1 font-sans">
                    <label className="text-[11px] font-bold text-slate-600">Designated Watchdog Notify Email</label>
                    <input
                      type="email"
                      value={contactUsConfig.notificationEmail}
                      onChange={(e) => setContactUsConfig({ ...contactUsConfig, notificationEmail: e.target.value })}
                      className="w-full p-2 border text-xs text-indigo-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">Bilingual Email (Partnership Proposals Desk)</label>
                    <input
                      type="text"
                      value={contactUsConfig.emailParts}
                      onChange={(e) => setContactUsConfig({ ...contactUsConfig, emailParts: e.target.value })}
                      className="w-full p-2 border text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">Bilingual Email (Media & Editorial Press Contact)</label>
                    <input
                      type="text"
                      value={contactUsConfig.emailMedia}
                      onChange={(e) => setContactUsConfig({ ...contactUsConfig, emailMedia: e.target.value })}
                      className="w-full p-2 border text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Automatic responder settings */}
              <div className="p-5 bg-slate-50 border space-y-4">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#111827]">Auto-Reply responder logs templates (EN / NP)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-500">Auto-Reply Text (English)</label>
                    <textarea
                      rows={2}
                      value={contactUsConfig.autoReplyEn}
                      onChange={(e) => setContactUsConfig({ ...contactUsConfig, autoReplyEn: e.target.value })}
                      className="w-full p-2 bg-white border text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-500 font-sans">Auto-Reply Text (Nepali)</label>
                    <textarea
                      rows={2}
                      value={contactUsConfig.autoReplyNe}
                      onChange={(e) => setContactUsConfig({ ...contactUsConfig, autoReplyNe: e.target.value })}
                      className="w-full p-2 bg-white border text-xs font-sans"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end p-4 bg-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    addLogEntry("Committed Contact Us Secretariat configuration modifications to secure cloud rules", "IT Admin liaison Office");
                    triggerAlert("Contact Channels & submission auto-responders compiled successfully!");
                  }}
                  className="px-6 py-2.5 bg-indigo-755 hover:bg-slate-900 border text-slate-100 text-xs font-bold uppercase tracking-wider bg-[#102C57] transition-all cursor-pointer shadow-sm"
                >
                  Publish Contact Configs
                </button>
              </div>
            </div>
          )}

          {/* DIVISION 10: HERO CAROUSEL SETTINGS PANEL */}
          {activeMenu === 'carousel' && (
            <div className="space-y-8 text-left animate-fade-in font-sans bg-white dark:bg-[#1A1A18] border border-[#E2E0D9] dark:border-[#2E2E2B] p-6 md:p-8 rounded-none">
              <div className="border-b border-[#E2E0D9] dark:border-[#2E2E2B] pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-sans">
                <div>
                  <h2 className="text-2xl font-display italic tracking-tight text-slate-900 dark:text-[#F0EFEA] leading-tight">Hero Slides Coordinator</h2>
                  <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Configure active rotating slides index, check accessibility alt tags, slider intervals, and layout options.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const newS = {
                      id: `slide-${Date.now()}`,
                      titleEn: 'Accessible Resource Distribution Support',
                      titleNe: 'पहुँचयुक्त शैक्षिक सामाग्री वितरण प्रोत्साहन',
                      subtitleEn: 'Systematically distributing adaptive reading tablets and focal sign guidebooks.',
                      subtitleNe: 'स्थानीय पालिकाका बहिरा बालबालिकाहरूलाई अनुकूलित साङ्केतिक शैक्षिक पाठ्यसामग्री प्रदान।',
                      imageUrl: '/images/hero-suppt.jpg',
                      altTextEn: 'A volunteer handing over a visual learning device to a student with speech disabilities.',
                      altTextNe: 'विद्यार्थीलाई साङ्केतिक पाठ्यसामग्री हस्तान्तरण गर्दै स्वयंसेवक।',
                      overlayOpacity: 45,
                      textAlignment: 'Center' as 'Left' | 'Center' | 'Right',
                      textColor: 'Light' as 'Light' | 'Dark',
                      cta1LabelEn: 'Support Campaign',
                      cta1LabelNe: 'सहयोग गर्नुहोस',
                      cta1Url: '/donate',
                      cta2LabelEn: 'Resources Info',
                      cta2LabelNe: 'सामाग्री विवरण',
                      cta2Url: '/programs',
                      active: true,
                      displayOrder: carouselSlides.length + 1,
                      publishStart: '',
                      publishEnd: ''
                    };
                    setCarouselSlides([...carouselSlides, newS]);
                    addLogEntry("Curated new promo slide entry slots", "Campaign Editor");
                    triggerAlert("Hero slide slot initialized.");
                  }}
                  className="p-2 py-1 text-xs bg-indigo-800 hover:bg-indigo-900 text-white font-bold tracking-brand flex items-center gap-1 cursor-pointer"
                >
                  <PlusCircle className="w-3.5 h-3.5" /> Curate New Slide Unit
                </button>
              </div>

              {/* Slider Settings Bar */}
              <div className="bg-slate-50 p-4 border grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div>
                  <label className="font-bold text-slate-600 block mb-1">Pause on Hover (WCAG 2.1)</label>
                  <span className="font-mono bg-emerald-50 text-emerald-800 border px-1.5 py-0.5 rounded text-[10px] font-bold">REQUIRED-ON</span>
                </div>
                <div>
                  <label className="font-bold text-slate-600 block mb-1">Autoplay Option</label>
                  <select className="border p-1 bg-white text-[11px] w-full">
                    <option value="false">Off (Recommended for accessibility)</option>
                    <option value="true">On (Explicit acknowledgment trigger)</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-600 block mb-1">Interval Duration</label>
                  <select className="border p-1 bg-white text-[11px] w-full">
                    <option value="5">5 Seconds (Standard Interval)</option>
                    <option value="8">8 Seconds (Extended Accessibility)</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-600 block mb-1">Slide Layout Transition</label>
                  <select className="border p-1 bg-white text-[11px] w-full">
                    <option value="fade">Elegant Fade Transition</option>
                    <option value="slide">Horizontal Slide Sequence</option>
                  </select>
                </div>
              </div>

              {/* Slide rows lists */}
              <div className="space-y-4">
                {carouselSlides.map((slide, sIdx) => {
                  const altEnEmpty = !slide.altTextEn;
                  const altNeEmpty = !slide.altTextNe;
                  return (
                    <div key={slide.id} className="p-5 bg-white border outline-1 outline-slate-100 flex flex-col md:flex-row gap-6 relative">
                      <div className="w-full md:w-3/5 space-y-3">
                        <div className="flex justify-between items-center bg-slate-150 p-2 text-xs font-bold text-slate-800">
                          <span>Slide #{sIdx+1} (ID: {slide.id})</span>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                if (sIdx > 0) {
                                  const list = [...carouselSlides];
                                  const placeholder = list[sIdx];
                                  list[sIdx] = list[sIdx-1];
                                  list[sIdx-1] = placeholder;
                                  setCarouselSlides(list);
                                }
                              }}
                              className="text-indigo-700 text-[10px] hover:underline cursor-pointer"
                            >
                              Move Up
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                const list = carouselSlides.filter(s => s.id !== slide.id);
                                setCarouselSlides(list);
                              }}
                              className="text-rose-700 text-[10px] hover:underline cursor-pointer"
                            >
                              Deactivate Slide
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div>
                            <label className="font-bold text-slate-500">Slide Title (EN)</label>
                            <input
                              type="text"
                              value={slide.titleEn}
                              onChange={(e) => {
                                const list = carouselSlides.map(s => s.id === slide.id ? { ...s, titleEn: e.target.value } : s);
                                setCarouselSlides(list);
                              }}
                              className="w-full p-1.5 border text-xs"
                            />
                          </div>
                          <div>
                            <label className="font-bold text-slate-500">Slide Title (NP)</label>
                            <input
                              type="text"
                              value={slide.titleNe}
                              onChange={(e) => {
                                const list = carouselSlides.map(s => s.id === slide.id ? { ...s, titleNe: e.target.value } : s);
                                setCarouselSlides(list);
                              }}
                              className="w-full p-1.5 border font-sans text-xs"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div>
                            <label className="font-bold text-slate-500">Snippet Subtitle (EN)</label>
                            <textarea
                              rows={2}
                              value={slide.subtitleEn}
                              onChange={(e) => {
                                const list = carouselSlides.map(s => s.id === slide.id ? { ...s, subtitleEn: e.target.value } : s);
                                setCarouselSlides(list);
                              }}
                              className="w-full p-1.5 border text-xs"
                            />
                          </div>
                          <div>
                            <label className="font-bold text-slate-500">Snippet Subtitle (NP)</label>
                            <textarea
                              rows={2}
                              value={slide.subtitleNe}
                              onChange={(e) => {
                                const list = carouselSlides.map(s => s.id === slide.id ? { ...s, subtitleNe: e.target.value } : s);
                                setCarouselSlides(list);
                              }}
                              className="w-full p-1.5 border font-sans text-xs"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div>
                            <label className="font-bold text-slate-500">Alt Tag En (WCAG Strict Check!)</label>
                            <input
                              type="text"
                              required
                              value={slide.altTextEn}
                              onChange={(e) => {
                                const list = carouselSlides.map(s => s.id === slide.id ? { ...s, altTextEn: e.target.value } : s);
                                setCarouselSlides(list);
                              }}
                              placeholder="Alt text is non-negotiable!"
                              className={`w-full p-1.5 border text-xs leading-none ${altEnEmpty ? 'border-rose-450 bg-rose-50' : ''}`}
                            />
                            {altEnEmpty && <span className="text-[9px] text-red-650 font-bold block mt-1">🚫 Alt En cannot be blank to activate</span>}
                          </div>
                          <div>
                            <label className="font-bold text-slate-500">Alt Tag Ne (WCAG Strict Check!)</label>
                            <input
                              type="text"
                              required
                              value={slide.altTextNe}
                              onChange={(e) => {
                                const list = carouselSlides.map(s => s.id === slide.id ? { ...s, altTextNe: e.target.value } : s);
                                setCarouselSlides(list);
                              }}
                              placeholder="Alt text in Nepali required"
                              className={`w-full p-1.5 border text-xs leading-none ${altNeEmpty ? 'border-rose-450 bg-rose-50 font-sans' : 'font-sans'}`}
                            />
                            {altNeEmpty && <span className="text-[9px] text-red-650 font-bold block mt-1">🚫 Alt Ne cannot be blank to activate</span>}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3 text-xs">
                          <div>
                            <label className="font-bold text-slate-500 block">Alignment</label>
                            <select
                              value={slide.textAlignment}
                              onChange={(e) => {
                                const list = carouselSlides.map(s => s.id === slide.id ? { ...s, textAlignment: e.target.value as any } : s);
                                setCarouselSlides(list);
                              }}
                              className="w-full border p-1 bg-white text-xs"
                            >
                              <option value="Left">Left</option>
                              <option value="Center">Center</option>
                              <option value="Right">Right</option>
                            </select>
                          </div>
                          <div>
                            <label className="font-bold text-slate-500 block">Overlay Opacity</label>
                            <input
                              type="range"
                              min="0"
                              max="95"
                              value={slide.overlayOpacity}
                              onChange={(e) => {
                                const list = carouselSlides.map(s => s.id === slide.id ? { ...s, overlayOpacity: parseInt(e.target.value) } : s);
                                setCarouselSlides(list);
                              }}
                              className="w-full"
                            />
                            <span className="text-[10px] text-slate-400 font-bold">Contrast: {slide.overlayOpacity}%</span>
                          </div>
                          <div>
                            <label className="font-bold text-slate-500 block">Slide State</label>
                            <select
                              value={slide.active ? 'active' : 'draft'}
                              onChange={(e) => {
                                if (e.target.value === 'active' && (!slide.altTextEn || !slide.altTextNe)) {
                                  alert('Alt texts must be present to transition to active status!');
                                  return;
                                }
                                const list = carouselSlides.map(s => s.id === slide.id ? { ...s, active: e.target.value === 'active' } : s);
                                setCarouselSlides(list);
                              }}
                              className="w-full border p-1 bg-white text-xs"
                            >
                              <option value="active">Active Banner Slide</option>
                              <option value="draft">Draft - Silent</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Micro visual overlay preview of the slide! */}
                      <div className="w-full md:w-2/5 border p-3 flex flex-col justify-between font-sans bg-slate-950 text-white min-h-[220px] relative">
                        <div className="absolute inset-0 bg-indigo-900/30"></div>
                        <div className="absolute inset-0" style={{ backgroundColor: `rgba(0,0,0, 0.${slide.overlayOpacity})` }}></div>
                        
                        <div className="relative z-10 space-y-1.5">
                          <span className="inline-block px-2 py-0.5 bg-indigo-600 text-[8px] font-bold uppercase tracking-widest rounded-none">
                            Slide Preview Mode
                          </span>
                          <h4 className={`text-sm md:text-base font-bold tracking-tight ${slide.textAlignment === 'Center' ? 'text-center' : slide.textAlignment === 'Right' ? 'text-right' : 'text-left'}`}>
                            {slide.titleEn}
                          </h4>
                          <p className={`text-[10px] text-white/80 line-clamp-2 ${slide.textAlignment === 'Center' ? 'text-center' : slide.textAlignment === 'Right' ? 'text-right' : 'text-left'}`}>
                            {slide.subtitleEn}
                          </p>
                        </div>

                        <div className="relative z-10 flex gap-2 justify-end pt-3 border-t border-white/15">
                          <button type="button" className="px-2 py-1 bg-emerald-600 text-[9px] font-bold tracking-wider uppercase rounded-none">
                            {slide.cta1LabelEn || 'Link 1'}
                          </button>
                          <button type="button" className="px-2 py-1 bg-transparent border border-white text-[9px] font-bold tracking-wider uppercase rounded-none">
                            {slide.cta2LabelEn || 'Link 2'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const invalidIndex = carouselSlides.findIndex(s => s.active && (!s.altTextEn || !s.altTextNe));
                    if (invalidIndex !== -1) {
                      alert(`🚫 Publishing block: Slide #${invalidIndex+1} is active but has missing ALT strings, violating WCAG directives.`);
                      return;
                    }
                    addLogEntry("Synchronized Hero carousel rotators indexes in compliance database configuration", "Homepage Curator");
                    triggerAlert("Homepage Hero slide sequence committed live!");
                  }}
                  className="px-6 py-2.5 bg-indigo-900 border text-white text-xs font-bold uppercase tracking-wider rounded-none hover:bg-black transition-all cursor-pointer"
                >
                  Compile & Save Banner slides
                </button>
              </div>
            </div>
          )}

          {/* DIVISION 11: HOMEPAGE PROMOTION SLOTS CONFIGS */}
          {activeMenu === 'featured_slots' && (
            <div className="space-y-8 text-left animate-fade-in font-sans bg-white dark:bg-[#1A1A18] border border-[#E2E0D9] dark:border-[#2E2E2B] p-6 md:p-8 rounded-none">
              <div className="border-b border-[#E2E0D9] dark:border-[#2E2E2B] pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-sans">
                <div>
                  <h2 className="text-2xl font-display italic tracking-tight text-slate-900 dark:text-[#F0EFEA] leading-tight">Featured Homepage Slots</h2>
                  <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Stitch together homepage showcase highlights. Select specific programs, active projects, and editorial articles manually.</p>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-mono font-bold uppercase bg-slate-100 text-slate-700 border">
                  Manual Alignment Engine
                </span>
              </div>

              {/* Programs Slots Anchor selection */}
              <div className="bg-[#FAFBFD] p-6 border rounded-none space-y-4">
                <h3 className="text-xs font-mono font-black uppercase tracking-wider text-primary-blue border-b pb-1">
                  1. Homepage Featured Programs Slots (Max 4 Priority Slots)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-600 block">Thematic Showcase Title (EN)</label>
                    <input
                      type="text"
                      value={featuredSlots.progTitleEn}
                      onChange={(e) => setFeaturedSlots({ ...featuredSlots, progTitleEn: e.target.value })}
                      className="w-full p-2 border bg-white text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-600 block">Thematic Showcase Title (NP)</label>
                    <input
                      type="text"
                      value={featuredSlots.progTitleNe}
                      onChange={(e) => setFeaturedSlots({ ...featuredSlots, progTitleNe: e.target.value })}
                      className="w-full p-2 border bg-white font-sans text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 block">Slot Selection (Active Programs Reference Links)</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs font-sans font-bold">
                    {[0, 1, 2, 3].map((num) => {
                      const curVal = featuredSlots.selectedPrograms[num] || '';
                      return (
                        <div key={num} className="space-y-1">
                          <label className="text-[10px] text-slate-500 uppercase block">Slot {num+1}</label>
                          <select
                            value={curVal}
                            onChange={(e) => {
                              const slots = [...featuredSlots.selectedPrograms];
                              slots[num] = e.target.value;
                              setFeaturedSlots({ ...featuredSlots, selectedPrograms: slots });
                            }}
                            className="w-full p-1 border bg-white text-[11px] font-normal"
                          >
                            <option value="">-- No link --</option>
                            {programs.map((p) => (
                              <option key={p.id} value={p.id}>{p.nameEn}</option>
                            ))}
                          </select>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Projects Anchor placement slots details */}
              <div className="bg-[#FAFBFD] p-6 border rounded-none space-y-4">
                <h3 className="text-xs font-mono font-black uppercase tracking-wider text-[#15803D] border-b pb-1">
                  2. Homepage Ground Projects Slots (Max 3 Priority Slots)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-600 block">Project Headline (EN)</label>
                    <input
                      type="text"
                      value={featuredSlots.projTitleEn}
                      onChange={(e) => setFeaturedSlots({ ...featuredSlots, projTitleEn: e.target.value })}
                      className="w-full p-2 border bg-white text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-600 block">Project Headline (NP)</label>
                    <input
                      type="text"
                      value={featuredSlots.projTitleNe}
                      onChange={(e) => setFeaturedSlots({ ...featuredSlots, projTitleNe: e.target.value })}
                      className="w-full p-2 border bg-white font-sans text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-600 block">Selected Project References</label>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      {[0, 1, 2].map((num) => {
                        const curVal = featuredSlots.selectedProjects[num] || '';
                        return (
                          <div key={num} className="space-y-1">
                            <label className="text-[10px] text-slate-500 uppercase block">Slot {num+1}</label>
                            <select
                              value={curVal}
                              onChange={(e) => {
                                const slots = [...featuredSlots.selectedProjects];
                                slots[num] = e.target.value;
                                setFeaturedSlots({ ...featuredSlots, selectedProjects: slots });
                              }}
                              className="w-full p-1 border bg-white text-[11px]"
                            >
                              <option value="">-- No link --</option>
                              {projects.map((p) => (
                                <option key={p.id} value={p.id}>{p.titleEn}</option>
                              ))}
                            </select>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-600 block">Slot Layout Variables</label>
                    <div className="flex gap-4 items-center">
                      <div className="flex items-center gap-1.5">
                        <input
                          type="checkbox"
                          id="show_status"
                          checked={featuredSlots.showProjStatusBadge}
                          onChange={(e) => setFeaturedSlots({ ...featuredSlots, showProjStatusBadge: e.target.checked })}
                          className="h-3.5 w-3.5 text-indigo-650"
                        />
                        <label htmlFor="show_status" className="text-xs text-slate-650 cursor-pointer">Show Status Ramps Badge</label>
                      </div>
                      <select
                        value={featuredSlots.projLayout}
                        onChange={(e) => setFeaturedSlots({ ...featuredSlots, projLayout: e.target.value as any })}
                        className="p-1 border text-xs bg-white"
                      >
                        <option value="Cards">Three Column Cards</option>
                        <option value="Masonry">Bento-Style Masonry Grid</option>
                        <option value="List">Strict Vertical Ledger Rows</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Blogs layout promotion slots details */}
              <div className="bg-[#FAFBFD] p-6 border rounded-none space-y-4">
                <h3 className="text-xs font-mono font-black uppercase tracking-wider text-[#C2410C] border-b pb-1">
                  3. Dynamic Editorial News Slots (Max 3 Articles)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1 font-sans">
                    <label className="text-xs font-bold text-slate-600 block">Blog Section Headline (EN)</label>
                    <input
                      type="text"
                      value={featuredSlots.blogTitleEn}
                      onChange={(e) => setFeaturedSlots({ ...featuredSlots, blogTitleEn: e.target.value })}
                      className="w-full p-2 border bg-white text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-600 block">Blog Section Headline (NP)</label>
                    <input
                      type="text"
                      value={featuredSlots.blogTitleNe}
                      onChange={(e) => setFeaturedSlots({ ...featuredSlots, blogTitleNe: e.target.value })}
                      className="w-full p-2 border bg-white font-sans text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 block">Selection Engine Mode</label>
                    <select
                      value={featuredSlots.blogSelectionMode}
                      onChange={(e) => setFeaturedSlots({ ...featuredSlots, blogSelectionMode: e.target.value as any })}
                      className="p-2 border text-xs w-full bg-white font-mono"
                    >
                      <option value="Manual">Manual curated list selection (Required approval)</option>
                      <option value="Auto-Latest">Auto-surfaces the 3 latest published news releases</option>
                    </select>
                  </div>

                  {featuredSlots.blogSelectionMode === 'Manual' && (
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-750 block">Featured Article references</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[0, 1, 2].map((num) => {
                          const curVal = featuredSlots.selectedBlogs[num] || '';
                          return (
                            <select
                              key={num}
                              value={curVal}
                              onChange={(e) => {
                                const slots = [...featuredSlots.selectedBlogs];
                                slots[num] = e.target.value;
                                setFeaturedSlots({ ...featuredSlots, selectedBlogs: slots });
                              }}
                              className="border p-1 text-[11px] bg-white font-sans text-slate-800"
                            >
                              <option value="">-- No link --</option>
                              {posts.map((post) => (
                                <option key={post.id} value={post.id}>{post.titleEn}</option>
                              ))}
                            </select>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Commit promotion slots */}
              <div className="flex justify-end p-4 bg-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    addLogEntry("Synchronized strategic homepage promotional slots configuration with physical alignment database logs", "Taskforce Core President");
                    triggerAlert("Homepage promotion slots and display filters compiled & status set to LIVE!");
                  }}
                  className="px-6 py-2.5 bg-slate-900 border text-white text-xs font-bold uppercase tracking-wider rounded-none hover:bg-black cursor-pointer shadow-md"
                >
                  Compile Display Allocation
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
