export type ProjectCategory =
  | 'Residential'
  | 'Architecture'
  | 'Interior Design'
  | 'Commercial'
  | 'Bespoke Design';

export type JournalCategory =
  | 'Architecture'
  | 'Interior Inspiration'
  | 'Process'
  | 'Project Stories'
  | 'Studio Updates';

export type ProjectTypeOption =
  | 'Architecture'
  | 'Interior Design'
  | 'Construction'
  | 'Landscaping'
  | 'Furniture Design'
  | 'Bespoke Furnishings'
  | 'Renovation & Face-lifting'
  | 'Turnkey Project';

export type EnquiryStatus = 'new' | 'in_review' | 'contacted' | 'archived';

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  location: string;
  year?: string;
  scope?: string;
  description: string;
  concept: string;
  coverImage: string;
  galleryImages: string[];
  aspectRatio: 'landscape' | 'portrait' | 'wide';
  featured: boolean;
  published: boolean;
  order: number;
  seoTitle?: string;
  seoDescription?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  number: string;
  summary: string;
  description: string;
  deliverables: string[];
  coverImage: string;
  secondaryImage?: string;
  published: boolean;
  order: number;
  seoTitle?: string;
  seoDescription?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  altText: string;
  category: ProjectCategory;
  projectSlug?: string;
  orientation: 'landscape' | 'portrait';
  featured: boolean;
  published: boolean;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  slug: string;
  category: JournalCategory;
  excerpt: string;
  content: string;
  coverImage: string;
  authorName: string;
  published: boolean;
  publishedAt: string;
  seoTitle?: string;
  seoDescription?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectType: ProjectTypeOption;
  budget: string;
  location: string;
  message: string;
  status: EnquiryStatus;
  notes: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  projectRef: string;
  location: string;
  quote: string;
  published: boolean;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface StudioSettings {
  studioName: string;
  tagline: string;
  address: string;
  primaryPhone: string;
  secondaryPhone: string;
  whatsappNumber: string;
  officeHours: string;
  instagramUrl: string;
  linkedinUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  xUrl: string;
  gaMeasurementId: string;
  updatedAt?: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Residential',
  'Architecture',
  'Interior Design',
  'Commercial',
  'Bespoke Design',
];

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  'Architecture',
  'Interior Inspiration',
  'Process',
  'Project Stories',
  'Studio Updates',
];

export const PROJECT_TYPE_OPTIONS: ProjectTypeOption[] = [
  'Architecture',
  'Interior Design',
  'Construction',
  'Landscaping',
  'Furniture Design',
  'Bespoke Furnishings',
  'Renovation & Face-lifting',
  'Turnkey Project',
];

export const ENQUIRY_STATUSES: EnquiryStatus[] = [
  'new',
  'in_review',
  'contacted',
  'archived',
];
