/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import ProgramsView from './components/ProgramsView';
import ProjectsView from './components/ProjectsView';
import StoriesView from './components/StoriesView';
import GalleryView from './components/GalleryView';
import BlogView from './components/BlogView';
import DonateView from './components/DonateView';
import AdminPanel from './components/AdminPanel';
import AccessibilityWidget from './components/AccessibilityWidget';

import {
  Locale,
  Post,
  Program,
  Project,
  Story,
  GalleryItem,
  TeamMember,
  Testimonial,
  Partner,
  Submission,
  SiteSettings
} from './types';

import {
  INITIAL_POSTS,
  INITIAL_PROGRAMS,
  INITIAL_PROJECTS,
  INITIAL_STORIES,
  INITIAL_GALLERY,
  INITIAL_TEAM,
  INITIAL_TESTIMONIALS,
  INITIAL_PARTNERS,
  DEFAULT_SETTINGS
} from './data';

export default function App() {
  // Locale State
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = localStorage.getItem('dfao_locale');
    return (saved as Locale) || 'en';
  });

  const setLocale = (loc: Locale) => {
    setLocaleState(loc);
    localStorage.setItem('dfao_locale', loc);
  };

  // Dark Mode Theme State
  const [theme, setThemeState] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('dfao_theme');
    return (saved === 'dark' || saved === 'light') ? saved : 'light';
  });

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setThemeState(nextTheme);
    localStorage.setItem('dfao_theme', nextTheme);
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Nav Active States
  const [activeTab, setActiveTabState] = useState('home');
  const [selectedSlug, setSelectedSlug] = useState('');

  const setActiveTab = (tab: string) => {
    setActiveTabState(tab);
    setSelectedSlug(''); // Reset inner details slugs on change
  };



  // Handle focus transition and scrolling for pages
  useEffect(() => {
    const mainNode = document.getElementById('main-content');
    if (mainNode) {
      mainNode.focus();
      // Ensure smooth scrolling
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [activeTab, selectedSlug]);

  // State Datasets with LocalStorage persistent caching
  const [posts, setPostsState] = useState<Post[]>(() => {
    const saved = localStorage.getItem('dfao_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const setPosts = (p: Post[]) => {
    setPostsState(p);
    localStorage.setItem('dfao_posts', JSON.stringify(p));
  };

  const [programs, setProgramsState] = useState<Program[]>(() => {
    const saved = localStorage.getItem('dfao_programs');
    return saved ? JSON.parse(saved) : INITIAL_PROGRAMS;
  });

  const setPrograms = (p: Program[]) => {
    setProgramsState(p);
    localStorage.setItem('dfao_programs', JSON.stringify(p));
  };

  const [projects, setProjectsState] = useState<Project[]>(() => {
    const saved = localStorage.getItem('dfao_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const setProjects = (pr: Project[]) => {
    setProjectsState(pr);
    localStorage.setItem('dfao_projects', JSON.stringify(pr));
  };

  const [stories] = useState<Story[]>(() => {
    return INITIAL_STORIES; // Read only narrative case study files
  });

  const [gallery, setGalleryState] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem('dfao_gallery');
    return saved ? JSON.parse(saved) : INITIAL_GALLERY;
  });

  const setGallery = (g: GalleryItem[]) => {
    setGalleryState(g);
    localStorage.setItem('dfao_gallery', JSON.stringify(g));
  };

  const [team] = useState<TeamMember[]>(() => {
    return INITIAL_TEAM;
  });

  const [testimonials] = useState<Testimonial[]>(() => {
    return INITIAL_TESTIMONIALS;
  });

  const [partners] = useState<Partner[]>(() => {
    return INITIAL_PARTNERS;
  });

  const [submissions, setSubmissionsState] = useState<Submission[]>(() => {
    const saved = localStorage.getItem('dfao_submissions');
    return saved ? JSON.parse(saved) : [];
  });

  const setSubmissions = (sub: Submission[]) => {
    setSubmissionsState(sub);
    localStorage.setItem('dfao_submissions', JSON.stringify(sub));
  };

  const [settings, setSettingsState] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('dfao_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const setSettings = (set: SiteSettings) => {
    setSettingsState(set);
    localStorage.setItem('dfao_settings', JSON.stringify(set));
  };

  // Staff admin identity simulation values
  const [isAdmin, setIsAdmin] = useState(false);

  // Form submit handles
  const handleContactFormSubmit = (inquiry: Omit<Submission, 'id' | 'createdAt' | 'isRead' | 'archived'>) => {
    const s: Submission = {
      id: `inq-${Date.now()}`,
      name: inquiry.name,
      email: inquiry.email,
      phone: inquiry.phone,
      subject: inquiry.subject,
      message: inquiry.message,
      isRead: false,
      archived: false,
      createdAt: new Date().toISOString()
    };
    setSubmissions([s, ...submissions]);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-250">
      {/* Universal Top Header */}
      {activeTab !== 'admin' && (
        <Navbar
          locale={locale}
          setLocale={setLocale}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isAdmin={isAdmin}
          setIsAdmin={setIsAdmin}
          theme={theme}
          toggleTheme={toggleTheme}
        />
      )}

      {/* Main Accessible Area Landmark */}
      <main id="main-content" className="flex-grow focus-visible:outline-none flex flex-col" tabIndex={-1}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + (selectedSlug ? `-${selectedSlug}` : '')}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
            className="flex-grow flex flex-col h-full w-full"
          >
            {activeTab === 'home' && (
              <HomeView
                locale={locale}
                setActiveTab={setActiveTab}
                setSelectedSlug={setSelectedSlug}
                programs={programs}
                projects={projects}
                stories={stories}
                posts={posts}
                testimonials={testimonials}
                partners={partners}
              />
            )}

            {activeTab === 'about' && (
              <AboutView
                locale={locale}
                team={team}
              />
            )}

            {activeTab === 'contact' && (
              <ContactView
                locale={locale}
                onSubmitContact={handleContactFormSubmit}
              />
            )}

            {activeTab === 'programs' && (
              <ProgramsView
                locale={locale}
                programs={programs}
                selectedSlug={selectedSlug}
                setSelectedSlug={setSelectedSlug}
              />
            )}

            {activeTab === 'projects' && (
              <ProjectsView
                locale={locale}
                projects={projects}
                selectedSlug={selectedSlug}
                setSelectedSlug={setSelectedSlug}
              />
            )}

            {activeTab === 'stories' && (
              <StoriesView
                locale={locale}
                stories={stories}
                selectedSlug={selectedSlug}
                setSelectedSlug={setSelectedSlug}
              />
            )}

            {activeTab === 'gallery' && <GalleryView locale={locale} gallery={gallery} />}

            {activeTab === 'blog' && (
              <BlogView
                locale={locale}
                posts={posts.filter((p) => p.status === 'published')}
                selectedSlug={selectedSlug}
                setSelectedSlug={setSelectedSlug}
              />
            )}

            {activeTab === 'donate' && <DonateView locale={locale} />}

            {activeTab === 'admin' && (
              <AdminPanel
                locale={locale}
                posts={posts}
                setPosts={setPosts}
                programs={programs}
                setPrograms={setPrograms}
                projects={projects}
                setProjects={setProjects}
                gallery={gallery}
                setGallery={setGallery}
                submissions={submissions}
                setSubmissions={setSubmissions}
                settings={settings}
                setSettings={setSettings}
                setActiveTab={setActiveTab}
                theme={theme}
                toggleTheme={toggleTheme}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer is omitted inside standalone CMS Dashboard for seamless grid widths */}
      {activeTab !== 'admin' && <Footer locale={locale} setActiveTab={setActiveTab} />}

      {/* Accessible Widget Assistive Controller */}
      <AccessibilityWidget locale={locale} />
    </div>
  );
}

