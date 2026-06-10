/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Locale = 'en' | 'ne';

export interface Category {
  id: string;
  nameEn: string;
  nameNe: string;
  slug: string;
  type: 'blog' | 'program' | 'project' | 'story';
}

export interface Tag {
  id: string;
  nameEn: string;
  nameNe: string;
  slug: string;
}

export interface Post {
  id: string;
  titleEn: string;
  titleNe: string;
  slug: string;
  excerptEn: string;
  excerptNe: string;
  bodyEn: string;
  bodyNe: string;
  featuredImage: string;
  category: string; // Slug or Name
  tags: string[];
  author: string;
  status: 'draft' | 'review' | 'published' | 'archived';
  publishedAt: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  seoCanonical?: string;
  seoAllowIndex?: boolean;
}

export interface Program {
  id: string;
  nameEn: string;
  nameNe: string;
  slug: string;
  shortDescriptionEn: string;
  shortDescriptionNe: string;
  descriptionEn: string;
  descriptionNe: string;
  objectivesEn: string[];
  objectivesNe: string[];
  outcomesEn: string[];
  outcomesNe: string[];
  beneficiariesEn: string;
  beneficiariesNe: string;
  locations: string[]; // Districts
  featuredImage: string;
  status: 'active' | 'completed' | 'upcoming';
  startDate: string;
  endDate: string;
  coordinatorName: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  seoCanonical?: string;
  seoAllowIndex?: boolean;
}

export interface Project {
  id: string;
  titleEn: string;
  titleNe: string;
  slug: string;
  status: 'ongoing' | 'completed';
  locationDistrict: string;
  locationProvince: string;
  startDate: string;
  endDate: string;
  fundingSource: string;
  summaryEn: string;
  summaryNe: string;
  descriptionEn: string;
  descriptionNe: string;
  impactMetrics: { value: string; labelEn: string; labelNe: string }[];
  featuredImage: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  seoCanonical?: string;
  seoAllowIndex?: boolean;
}

export interface Story {
  id: string;
  titleEn: string;
  titleNe: string;
  slug: string;
  subjectName: string;
  location: string;
  programSlug: string;
  excerptEn: string;
  excerptNe: string;
  bodyEn: string;
  bodyNe: string;
  featuredImage: string;
  videoUrl?: string; // YouTube video ID or URL
  isFeatured: boolean;
  status: 'draft' | 'published';
  category: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  altTextEn: string;
  altTextNe: string;
  captionEn: string;
  captionNe: string;
  category: string;
  photographer: string;
  dateTaken: string;
}

export interface TeamMember {
  id: string;
  name: string;
  roleEn: string;
  roleNe: string;
  bioEn: string;
  bioNe: string;
  photoUrl: string;
  sortOrder: number;
}

export interface Testimonial {
  id: string;
  quoteEn: string;
  quoteNe: string;
  authorName: string;
  location: string;
  programNameEn: string;
  programNameNe: string;
  photoUrl?: string;
}

export interface Partner {
  id: string;
  name: string;
  logoUrl: string;
  websiteUrl: string;
  category: 'government' | 'bank' | 'ngo' | 'corporate';
}

export interface Submission {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  isRead: boolean;
  archived: boolean;
  createdAt: string;
}

export interface SiteSettings {
  siteNameEn: string;
  siteNameNe: string;
  taglineEn: string;
  taglineNe: string;
  contactEmail: string;
  contactPhone: string;
  contactAddressEn: string;
  contactAddressNe: string;
  facebookUrl: string;
  twitterUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
}
