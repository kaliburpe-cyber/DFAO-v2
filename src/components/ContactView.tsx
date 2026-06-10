/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  Send, 
  Download,
  Shield,
  ChevronRight
} from 'lucide-react';
import { Locale, Submission } from '../types';
import { TRANSLATIONS } from '../data';

interface ContactViewProps {
  locale: Locale;
  onSubmitContact: (sub: Omit<Submission, 'id' | 'createdAt' | 'isRead' | 'archived'>) => void;
}

export default function ContactView({ locale, onSubmitContact }: ContactViewProps) {
  const t = TRANSLATIONS[locale];

  // Contact Form Fields State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiries',
    message: ''
  });

  // Validation & Success States
  const [errorName, setErrorName] = useState('');
  const [errorMail, setErrorMail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setErrorName('');
    setErrorMail('');
    setErrorMsg('');

    let valid = true;

    if (formData.name.trim().length < 2) {
      setErrorName(locale === 'en' ? 'Please enter your full name (at least 2 characters).' : 'कृपया कम्तिमा २ अक्षर सहित आफ्नो नाम भर्नुहोस्।');
      valid = false;
    }

    if (!formData.email.includes('@')) {
      setErrorMail(locale === 'en' ? 'Please enter a valid email address.' : 'कृपया मान्य इमेल ठेगाना प्रविष्ट गर्नुहोस्।');
      valid = false;
    }

    if (formData.message.trim().length < 15) {
      setErrorMsg(locale === 'en' ? 'Please enter a descriptive message (at least 15 characters).' : 'कृपया कम्तिमा १५ अक्षरको सन्देश भर्नुहोस्।');
      valid = false;
    }

    if (!valid) return;

    onSubmitContact({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message
    });

    setSuccess(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'General Inquiries',
      message: ''
    });

    // Clear success message
    setTimeout(() => {
      setSuccess(false);
    }, 6000);
  };

  return (
    <div className="relative min-h-screen text-left pt-0 pb-0 bg-light-surface dark:bg-deep-navy text-text-dark dark:text-text-light transition-colors duration-250 animate-fade-in">
      
      {/* SECTION HEADER: HIGH-TRUST JOURNALISTIC TOP AREA */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 mt-0 mb-0">
        <div className="border border-light-border dark:border-ngo-dark-border bg-light-surface dark:bg-ngo-dark-surface p-6 md:p-12 text-left relative">
          
          <nav aria-label="Breadcrumb" className="text-[10px] font-mono font-bold text-primary-blue dark:text-sky-blue uppercase tracking-widest mb-4 flex items-center gap-1.5">
            <span>{locale === 'en' ? 'Home' : 'गृहपृष्ठ'}</span> 
            <ChevronRight className="w-3 h-3 text-text-muted" /> 
            <span className="text-text-dark dark:text-text-light">{locale === 'en' ? 'Contact Us' : 'सम्पर्क'}</span>
          </nav>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight mb-5 text-deep-navy dark:text-text-light leading-tight">
            {locale === 'en' ? 'Contact Us' : 'हामीलाई सम्पर्क गर्नुहोस्'}
          </h1>

        </div>
      </div>

      {/* CORE CONTENT SHELF */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        
        {/* CONTACT VIEW DETAILS GRID */}
        <div className="space-y-16 animate-fade-in text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Intake Contact Form */}
            <div className="lg:col-span-7 border border-light-border dark:border-ngo-dark-border p-6 md:p-8 bg-light-surface dark:bg-ngo-dark-surface">
              <h2 className="text-xl md:text-2xl font-serif font-bold text-deep-navy dark:text-text-light mb-2">
                {locale === 'en' ? 'Inquiry Submission Desk' : 'आधिकारिक सोधपुछ फारम'}
              </h2>
              <p className="text-xs text-text-muted dark:text-text-light-muted mb-6">
                {locale === 'en' 
                  ? 'Submit partnerships requests, volunteer registrations, or program inquiries.' 
                  : 'साझेदारी प्रस्ताव, स्वयंसेवक आबद्धता, वा शैक्षिक सोधपुछका लागि यो आधिकारिक फारम दर्ता गर्नुहोस्।'}
              </p>

              {success && (
                <div
                  role="status"
                  aria-live="polite"
                  className="bg-emerald-50 dark:bg-ngo-dark-surface border border-emerald-200 p-4 mb-6 flex items-start gap-3 text-emerald-800 dark:text-emerald-400"
                >
                  <CheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
                  <div>
                    <p className="font-bold text-xs uppercase tracking-wider">
                      {locale === 'en' ? 'Message Logged' : 'सन्देश प्राप्त भयो!'}
                    </p>
                    <p className="text-xs text-slate-705 mt-1">
                      {locale === 'en'
                        ? 'Thank you. DFAO Nepal secretary will review the log and follow up within 48 operational hours.'
                        : 'तपाईंको सन्देश अभिलेख भएको छ। हामी ४८ घण्टाभित्र सम्पर्क गर्नेछौँ।'}
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name field */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-[10px] font-mono font-bold text-text-muted dark:text-text-light-muted uppercase tracking-widest">
                    {locale === 'en' ? 'Full Legal Name' : 'पुरा नाम'}{' '}
                    <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-light-surface dark:bg-deep-navy border border-light-border dark:border-ngo-dark-border rounded-none text-xs md:text-sm text-text-dark dark:text-text-light focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue"
                    placeholder="e.g. Binita Shrestha"
                  />
                  {errorName && (
                    <p role="alert" className="text-[11px] text-red-500 flex items-center gap-1 mt-1 font-mono uppercase">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errorName}
                    </p>
                  )}
                </div>

                {/* Contact Info Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-[10px] font-mono font-bold text-text-muted dark:text-text-light-muted uppercase tracking-widest">
                      {locale === 'en' ? 'Email Address' : 'इमेल ठेगाना'}{' '}
                      <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-light-surface dark:bg-deep-navy border border-light-border dark:border-ngo-dark-border rounded-none text-xs md:text-sm text-text-dark dark:text-text-light focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue"
                      placeholder="recipient@example.org"
                    />
                    {errorMail && (
                      <p role="alert" className="text-[11px] text-red-500 flex items-center gap-1 mt-1 font-mono uppercase">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errorMail}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="block text-[10px] font-mono font-bold text-text-muted dark:text-text-light-muted uppercase tracking-widest">
                      {locale === 'en' ? 'Phone (Optional)' : 'फोन नम्बर (ऐच्छिक)'}
                    </label>
                    <input
                      id="contact-phone"
                      type="text"
                      placeholder="+977-1-4822604"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-light-surface dark:bg-deep-navy border border-light-border dark:border-ngo-dark-border rounded-none text-xs md:text-sm text-text-dark dark:text-text-light focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue"
                    />
                  </div>

                </div>

                {/* Consultation Category Select */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="block text-[10px] font-mono font-bold text-text-muted dark:text-text-light-muted uppercase tracking-widest">
                    {locale === 'en' ? 'Subject of Inquiry' : 'सम्पर्क गर्नुको मुख्य कारण'}
                  </label>
                  <select
                    id="contact-subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-light-surface dark:bg-deep-navy border border-light-border dark:border-ngo-dark-border rounded-none text-xs md:text-sm text-text-dark dark:text-text-light focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue"
                  >
                    <option value="General Inquiries">
                      {locale === 'en' ? 'General Organization Inquiries' : 'सामान्य कार्य विवरण सोधपुछ'}
                    </option>
                    <option value="Program Registration">
                      {locale === 'en' ? 'Enroll / Beneficiary Registration' : 'कार्यक्रम प्रवेश र लाभार्थी नाम दर्ता'}
                    </option>
                    <option value="Partnership Support">
                      {locale === 'en' ? 'Establish Financial / Compliance Partnership' : 'संस्थागत समझदारी र आर्थिक सहयोग'}
                    </option>
                    <option value="Volunteering Works">
                      {locale === 'en' ? 'Volunteer Taskforces Application' : 'स्वयंसेवक निवेदन दर्ता'}
                    </option>
                    <option value="Media/Audit Support">
                      {locale === 'en' ? 'Media & Regulatory Audits requests' : 'प्रेस विज्ञप्ति तथा अन्य सोधपुछ'}
                    </option>
                  </select>
                </div>

                {/* Message body */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-[10px] font-mono font-bold text-text-muted dark:text-text-light-muted uppercase tracking-widest">
                    {locale === 'en' ? 'Detailed Message Statement' : 'सन्देश विवरण'}{' '}
                    <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-light-surface dark:bg-deep-navy border border-light-border dark:border-ngo-dark-border rounded-none text-xs md:text-sm text-text-dark dark:text-text-light focus:outline-none focus:border-primary-blue dark:focus:border-sky-blue"
                    placeholder={locale === 'en' ? 'Describe your objective concisely...' : 'तपाईंको आवश्यकता वा सहयोग विवरण यहाँ कम्तीमा १५ अक्षरमा भर्नुहोस्।'}
                  />
                  {errorMsg && (
                    <p role="alert" className="text-[11px] text-red-500 flex items-center gap-1 mt-1 font-mono uppercase">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errorMsg}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="
                    w-full py-4 bg-primary-blue hover:bg-deep-navy text-white dark:bg-sky-blue dark:text-deep-navy dark:hover:bg-white
                    text-xs uppercase tracking-wider font-bold rounded-none shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer
                  "
                >
                  <Send className="w-4 h-4" />
                  <span>{t.common.send_message}</span>
                </button>
              </form>
            </div>

            {/* Right Column: Direct coordinates and logistics */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="border border-light-border dark:border-ngo-dark-border p-6 md:p-8 bg-light-surface dark:bg-ngo-dark-surface">
                <h3 className="text-base font-serif font-bold text-deep-navy dark:text-text-light border-b border-light-border dark:border-ngo-dark-border pb-3 mb-5">
                  {locale === 'en' ? 'Secretariat Offices' : 'आधिकारिक ठेगाना र विवरण'}
                </h3>

                <div className="space-y-5 text-xs md:text-sm text-text-muted dark:text-text-light-muted">
                  
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-primary-blue dark:text-sky-blue mt-0.5 shrink-0" />
                    <div>
                      <strong className="block text-text-dark dark:text-text-light font-bold text-sm">Kathmandu Office</strong>
                      <p className="mt-1">Gokarneshwor-4, Jorpati, Kathmandu, Nepal</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-light-border dark:border-ngo-dark-border/40 pt-4">
                    <Mail className="w-4 h-4 text-primary-blue dark:text-sky-blue mt-0.5 shrink-0" />
                    <div>
                      <strong className="block text-text-dark dark:text-text-light font-bold text-sm">Electronic Correspondence</strong>
                      <a href="mailto:info@dfaonepal.org" className="block text-primary-blue dark:text-sky-blue font-mono hover:underline mt-1 font-medium">
                        info@dfaonepal.org
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-light-border dark:border-ngo-dark-border/40 pt-4">
                    <Phone className="w-4 h-4 text-primary-blue dark:text-sky-blue mt-0.5 shrink-0" />
                    <div>
                      <strong className="block text-text-dark dark:text-text-light font-bold text-sm">Direct Phone Numbers</strong>
                      <a href="tel:+97714822604" className="block font-mono mt-1 hover:underline font-medium text-text-dark dark:text-text-light">
                        +977-1-4822604
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-light-border dark:border-ngo-dark-border/40 pt-4">
                    <Clock className="w-4 h-4 text-primary-blue dark:text-sky-blue mt-0.5 shrink-0" />
                    <div>
                      <strong className="block text-text-dark dark:text-text-light font-bold text-sm">Working Hours</strong>
                      <p className="mt-1 leading-relaxed">
                        <strong>{t.contact.weekdays}:</strong> {t.contact.timing} <br />
                        <span>Closed on Saturdays and regulatory public holidays.</span>
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Audit verified box */}
              <div className="border border-emerald-200 dark:border-emerald-800/60 p-6 bg-emerald-50/20 text-emerald-950 dark:text-emerald-400">
                <h4 className="font-mono font-bold text-[10px] uppercase tracking-widest mb-1.5 flex items-center gap-1 text-emerald-800 dark:text-sky-blue">
                  <span>✓ Physical Accessibility Verified</span>
                </h4>
                <p className="text-xs text-text-muted dark:text-text-light-muted leading-relaxed">
                  {locale === 'en'
                    ? 'Our headquarters in Jorpati incorporates complete step-free ramp guidelines, accessible sanitary systems, and bilingual Sign-Tactile indexing systems.'
                    : 'हाम्रो मुख्य सेवा केन्द्र ह्विलचियर र्‍याम्प, अपाङ्गतामैत्री शौचालय, ब्रेल नक्सा, र साङ्केतिक सङ्केत बोर्डहरू सहित पूर्ण पहुँचयुक्त मापदण्डमा आधारित छ।'}
                </p>
              </div>

            </div>

          </div>

          {/* Geological Bounds IFrame Map */}
          <div className="border border-light-border dark:border-ngo-dark-border p-4 bg-light-surface dark:bg-ngo-dark-surface">
            <div className="p-3 bg-light-bg dark:bg-deep-navy/40 border border-light-border dark:border-ngo-dark-border/40 mb-4 flex items-center justify-between flex-wrap gap-4">
              <div className="text-left">
                <h3 className="text-xs font-bold text-text-dark dark:text-text-light uppercase tracking-wider">
                  {locale === 'en' ? 'Geographical Coordinate Center' : 'कार्यालय नक्सा क्षेत्र'}
                </h3>
                <p className="text-[10px] text-text-muted dark:text-text-light-muted mt-1 font-mono">27.7289° N, 85.3812° E • Jorpati Kathmandu</p>
              </div>
              <span className="text-[9px] font-mono font-bold bg-primary-blue dark:bg-sky-blue text-white dark:text-deep-navy px-2 py-0.5 border">MAP ID: DFAO</span>
            </div>
            <div className="h-96 bg-light-bg dark:bg-deep-navy/30 relative border border-light-border dark:border-ngo-dark-border-muted">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3531.621287959083!2d85.38127391157832!3d27.72895697593672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19600e004a43%3A0xe5a142e0fc5e4d!2sJorpati%2C%20Kathmandu!5e0!3m2!1sen!2snp!4v1700000000000!5m2!1sen!2snp"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={t.contact.map_label}
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
