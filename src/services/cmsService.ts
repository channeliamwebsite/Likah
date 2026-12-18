import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  query,
  where,
  limit,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage, handleFirestoreError, OperationType } from '../firebase/config';
import {
  Project,
  Service,
  GalleryItem,
  JournalArticle,
  Enquiry,
  Testimonial,
  StudioSettings,
  EnquiryStatus,
  ProjectTypeOption,
} from '../types';
import {
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_GALLERY,
  DEFAULT_JOURNAL,
  DEFAULT_STUDIO_SETTINGS,
} from '../data/likahSeedData';
import { clampString, slugify, EMAIL_REGEX } from '../utils/validation';

function serializeDate(value: unknown): string | undefined {
  if (!value) return undefined;
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (typeof value === 'string') return value;
  return undefined;
}

// ---------------------------------------------------------------------------
// MEDIA UPLOAD (Firebase Storage)
// ---------------------------------------------------------------------------
export async function uploadMediaFile(file: File, folder: string): Promise<string> {
  const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, '');
  const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').slice(0, 80);
  const storageRef = ref(storage, `likah/${safeFolder}/${Date.now()}-${cleanName}`);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

// ---------------------------------------------------------------------------
// PROJECTS
// ---------------------------------------------------------------------------
export async function fetchPublishedProjects(): Promise<Project[]> {
  try {
    const q = query(
      collection(db, 'projects'),
      where('published', '==', true),
      limit(50)
    );
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_PROJECTS;
    const items = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: String(data.title || ''),
        slug: String(data.slug || d.id),
        category: data.category,
        location: String(data.location || 'Kerala, India'),
        year: data.year ? String(data.year) : undefined,
        scope: data.scope ? String(data.scope) : undefined,
        description: String(data.description || ''),
        concept: String(data.concept || ''),
        coverImage: String(data.coverImage || ''),
        galleryImages: Array.isArray(data.galleryImages) ? data.galleryImages : [],
        aspectRatio: data.aspectRatio || 'landscape',
        featured: Boolean(data.featured),
        published: Boolean(data.published),
        order: typeof data.order === 'number' ? data.order : 99,
        seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
        seoDescription: data.seoDescription ? String(data.seoDescription) : undefined,
        createdAt: serializeDate(data.createdAt),
        updatedAt: serializeDate(data.updatedAt),
      } as Project;
    });
    return items.sort((a, b) => a.order - b.order);
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export async function fetchAllProjectsAdmin(): Promise<Project[]> {
  const path = 'projects';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title || ''),
          slug: String(data.slug || d.id),
          category: data.category,
          location: String(data.location || ''),
          year: data.year ? String(data.year) : '',
          scope: data.scope ? String(data.scope) : '',
          description: String(data.description || ''),
          concept: String(data.concept || ''),
          coverImage: String(data.coverImage || ''),
          galleryImages: Array.isArray(data.galleryImages) ? data.galleryImages : [],
          aspectRatio: data.aspectRatio || 'landscape',
          featured: Boolean(data.featured),
          published: Boolean(data.published),
          order: typeof data.order === 'number' ? data.order : 99,
          seoTitle: data.seoTitle ? String(data.seoTitle) : '',
          seoDescription: data.seoDescription ? String(data.seoDescription) : '',
          createdAt: serializeDate(data.createdAt),
          updatedAt: serializeDate(data.updatedAt),
        } as Project;
      })
      .sort((a, b) => a.order - b.order);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveProjectAdmin(
  project: Omit<Project, 'createdAt' | 'updatedAt'>,
  isNew: boolean
): Promise<void> {
  const slug = slugify(project.slug || project.title);
  const id = isNew ? slug : project.id;
  const path = `projects/${id}`;
  const docRef = doc(db, 'projects', id);
  const galleryImages = project.galleryImages
    .map((u) => u.trim())
    .filter(Boolean)
    .slice(0, 20);

  const payload = {
    title: clampString(project.title, 160),
    slug,
    category: project.category,
    location: clampString(project.location || 'Kerala, India', 120),
    year: clampString(project.year || '', 20),
    scope: clampString(project.scope || '', 200),
    description: clampString(project.description, 4000),
    concept: clampString(project.concept || '', 4000),
    coverImage: clampString(project.coverImage, 1200),
    galleryImages: galleryImages.length > 0 ? galleryImages : [clampString(project.coverImage, 1200)],
    aspectRatio: project.aspectRatio || 'landscape',
    featured: Boolean(project.featured),
    published: Boolean(project.published),
    order: Number.isFinite(project.order) ? project.order : 10,
    seoTitle: clampString(project.seoTitle || `${project.title} | LIKAH Design Studio`, 160),
    seoDescription: clampString(project.seoDescription || project.description.slice(0, 160), 320),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(docRef, { ...payload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(docRef, payload);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteProjectAdmin(id: string): Promise<void> {
  const path = `projects/${id}`;
  try {
    await deleteDoc(doc(db, 'projects', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ---------------------------------------------------------------------------
// SERVICES
// ---------------------------------------------------------------------------
export async function fetchPublishedServices(): Promise<Service[]> {
  try {
    const q = query(
      collection(db, 'services'),
      where('published', '==', true),
      limit(20)
    );
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_SERVICES;
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title || ''),
          slug: String(data.slug || d.id),
          number: String(data.number || '01'),
          summary: String(data.summary || ''),
          description: String(data.description || ''),
          deliverables: Array.isArray(data.deliverables) ? data.deliverables : [],
          coverImage: String(data.coverImage || ''),
          secondaryImage: data.secondaryImage ? String(data.secondaryImage) : undefined,
          published: Boolean(data.published),
          order: typeof data.order === 'number' ? data.order : 10,
          seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
          seoDescription: data.seoDescription ? String(data.seoDescription) : undefined,
          createdAt: serializeDate(data.createdAt),
          updatedAt: serializeDate(data.updatedAt),
        } as Service;
      })
      .sort((a, b) => a.order - b.order);
  } catch {
    return DEFAULT_SERVICES;
  }
}

export async function fetchAllServicesAdmin(): Promise<Service[]> {
  const path = 'services';
  try {
    const snap = await getDocs(query(collection(db, path), limit(50)));
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title || ''),
          slug: String(data.slug || d.id),
          number: String(data.number || '01'),
          summary: String(data.summary || ''),
          description: String(data.description || ''),
          deliverables: Array.isArray(data.deliverables) ? data.deliverables : [],
          coverImage: String(data.coverImage || ''),
          secondaryImage: data.secondaryImage ? String(data.secondaryImage) : '',
          published: Boolean(data.published),
          order: typeof data.order === 'number' ? data.order : 10,
          seoTitle: data.seoTitle ? String(data.seoTitle) : '',
          seoDescription: data.seoDescription ? String(data.seoDescription) : '',
          createdAt: serializeDate(data.createdAt),
          updatedAt: serializeDate(data.updatedAt),
        } as Service;
      })
      .sort((a, b) => a.order - b.order);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveServiceAdmin(
  service: Omit<Service, 'createdAt' | 'updatedAt'>,
  isNew: boolean
): Promise<void> {
  const slug = slugify(service.slug || service.title);
  const id = isNew ? slug : service.id;
  const path = `services/${id}`;
  const docRef = doc(db, 'services', id);
  const deliverables = service.deliverables
    .map((d) => clampString(d, 160))
    .filter(Boolean)
    .slice(0, 12);

  const payload = {
    title: clampString(service.title, 120),
    slug,
    number: clampString(service.number || '01', 10),
    summary: clampString(service.summary, 600),
    description: clampString(service.description, 4000),
    deliverables: deliverables.length > 0 ? deliverables : ['Concept & Planning'],
    coverImage: clampString(service.coverImage, 1200),
    secondaryImage: clampString(service.secondaryImage || '', 1200),
    published: Boolean(service.published),
    order: Number.isFinite(service.order) ? service.order : 10,
    seoTitle: clampString(service.seoTitle || `${service.title} | LIKAH Design Studio`, 160),
    seoDescription: clampString(service.seoDescription || service.summary.slice(0, 160), 320),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(docRef, { ...payload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(docRef, payload);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteServiceAdmin(id: string): Promise<void> {
  const path = `services/${id}`;
  try {
    await deleteDoc(doc(db, 'services', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ---------------------------------------------------------------------------
// GALLERY
// ---------------------------------------------------------------------------
export async function fetchPublishedGallery(): Promise<GalleryItem[]> {
  try {
    const q = query(
      collection(db, 'gallery'),
      where('published', '==', true),
      limit(60)
    );
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_GALLERY;
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title || ''),
          imageUrl: String(data.imageUrl || ''),
          altText: String(data.altText || ''),
          category: data.category,
          projectSlug: data.projectSlug ? String(data.projectSlug) : undefined,
          orientation: data.orientation === 'portrait' ? 'portrait' : 'landscape',
          featured: Boolean(data.featured),
          published: Boolean(data.published),
          order: typeof data.order === 'number' ? data.order : 99,
          createdAt: serializeDate(data.createdAt),
          updatedAt: serializeDate(data.updatedAt),
        } as GalleryItem;
      })
      .sort((a, b) => a.order - b.order);
  } catch {
    return DEFAULT_GALLERY;
  }
}

export async function fetchAllGalleryAdmin(): Promise<GalleryItem[]> {
  const path = 'gallery';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title || ''),
          imageUrl: String(data.imageUrl || ''),
          altText: String(data.altText || ''),
          category: data.category,
          projectSlug: data.projectSlug ? String(data.projectSlug) : '',
          orientation: data.orientation === 'portrait' ? 'portrait' : 'landscape',
          featured: Boolean(data.featured),
          published: Boolean(data.published),
          order: typeof data.order === 'number' ? data.order : 99,
          createdAt: serializeDate(data.createdAt),
          updatedAt: serializeDate(data.updatedAt),
        } as GalleryItem;
      })
      .sort((a, b) => a.order - b.order);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveGalleryItemAdmin(
  item: Omit<GalleryItem, 'createdAt' | 'updatedAt'>,
  isNew: boolean
): Promise<void> {
  const id = isNew ? `gal-${Date.now()}` : item.id;
  const path = `gallery/${id}`;
  const docRef = doc(db, 'gallery', id);
  const payload = {
    title: clampString(item.title, 140),
    imageUrl: clampString(item.imageUrl, 1200),
    altText: clampString(item.altText || item.title, 240),
    category: item.category,
    projectSlug: clampString(item.projectSlug || '', 128),
    orientation: item.orientation === 'portrait' ? 'portrait' : 'landscape',
    featured: Boolean(item.featured),
    published: Boolean(item.published),
    order: Number.isFinite(item.order) ? item.order : 10,
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(docRef, { ...payload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(docRef, payload);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteGalleryItemAdmin(id: string): Promise<void> {
  const path = `gallery/${id}`;
  try {
    await deleteDoc(doc(db, 'gallery', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ---------------------------------------------------------------------------
// JOURNAL
// ---------------------------------------------------------------------------
export async function fetchPublishedJournal(): Promise<JournalArticle[]> {
  try {
    const q = query(
      collection(db, 'journal'),
      where('published', '==', true),
      limit(40)
    );
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_JOURNAL;
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title || ''),
          slug: String(data.slug || d.id),
          category: data.category,
          excerpt: String(data.excerpt || ''),
          content: String(data.content || ''),
          coverImage: String(data.coverImage || ''),
          authorName: String(data.authorName || 'LIKAH Design Studio'),
          published: Boolean(data.published),
          publishedAt: String(data.publishedAt || ''),
          seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
          seoDescription: data.seoDescription ? String(data.seoDescription) : undefined,
          createdAt: serializeDate(data.createdAt),
          updatedAt: serializeDate(data.updatedAt),
        } as JournalArticle;
      })
      .sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
  } catch {
    return DEFAULT_JOURNAL;
  }
}

export async function fetchAllJournalAdmin(): Promise<JournalArticle[]> {
  const path = 'journal';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title || ''),
          slug: String(data.slug || d.id),
          category: data.category,
          excerpt: String(data.excerpt || ''),
          content: String(data.content || ''),
          coverImage: String(data.coverImage || ''),
          authorName: String(data.authorName || 'LIKAH Design Studio'),
          published: Boolean(data.published),
          publishedAt: String(data.publishedAt || ''),
          seoTitle: data.seoTitle ? String(data.seoTitle) : '',
          seoDescription: data.seoDescription ? String(data.seoDescription) : '',
          createdAt: serializeDate(data.createdAt),
          updatedAt: serializeDate(data.updatedAt),
        } as JournalArticle;
      })
      .sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveJournalArticleAdmin(
  article: Omit<JournalArticle, 'createdAt' | 'updatedAt'>,
  isNew: boolean
): Promise<void> {
  const slug = slugify(article.slug || article.title);
  const id = isNew ? slug : article.id;
  const path = `journal/${id}`;
  const docRef = doc(db, 'journal', id);
  const payload = {
    title: clampString(article.title, 180),
    slug,
    category: article.category,
    excerpt: clampString(article.excerpt, 600),
    content: clampString(article.content, 16000),
    coverImage: clampString(article.coverImage, 1200),
    authorName: clampString(article.authorName || 'LIKAH Design Studio', 120),
    published: Boolean(article.published),
    publishedAt: clampString(
      article.publishedAt || new Date().toISOString().slice(0, 10),
      40
    ),
    seoTitle: clampString(article.seoTitle || `${article.title} | LIKAH Journal`, 160),
    seoDescription: clampString(article.seoDescription || article.excerpt.slice(0, 160), 320),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(docRef, { ...payload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(docRef, payload);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteJournalArticleAdmin(id: string): Promise<void> {
  const path = `journal/${id}`;
  try {
    await deleteDoc(doc(db, 'journal', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ---------------------------------------------------------------------------
// ENQUIRIES (Public create-only; Admin read/update/delete)
// ---------------------------------------------------------------------------
export interface EnquirySubmissionInput {
  name: string;
  email: string;
  phone: string;
  projectType: ProjectTypeOption;
  budget: string;
  location: string;
  message: string;
}

export async function submitEnquiry(input: EnquirySubmissionInput): Promise<string> {
  const name = clampString(input.name, 120);
  const email = clampString(input.email, 200);
  const phone = clampString(input.phone, 40);
  const location = clampString(input.location, 140);
  const message = clampString(input.message, 3000);
  const budget = clampString(input.budget, 80);

  if (name.length < 2) throw new Error('Please enter your full name.');
  if (!EMAIL_REGEX.test(email)) throw new Error('Please provide a valid email address.');
  if (message.length < 10)
    throw new Error('Please share at least a brief description of your project (10+ characters).');

  const path = 'enquiries';
  try {
    const docRef = await addDoc(collection(db, path), {
      name,
      email,
      phone,
      projectType: input.projectType,
      budget,
      location: location || 'Kerala, India',
      message,
      status: 'new' as EnquiryStatus,
      notes: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchAllEnquiriesAdmin(): Promise<Enquiry[]> {
  const path = 'enquiries';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          name: String(data.name || ''),
          email: String(data.email || ''),
          phone: String(data.phone || ''),
          projectType: data.projectType,
          budget: String(data.budget || ''),
          location: String(data.location || ''),
          message: String(data.message || ''),
          status: (data.status as EnquiryStatus) || 'new',
          notes: String(data.notes || ''),
          createdAt: serializeDate(data.createdAt),
          updatedAt: serializeDate(data.updatedAt),
        } as Enquiry;
      })
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateEnquiryAdmin(
  id: string,
  status: EnquiryStatus,
  notes: string
): Promise<void> {
  const path = `enquiries/${id}`;
  try {
    await updateDoc(doc(db, 'enquiries', id), {
      status,
      notes: clampString(notes, 2000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiryAdmin(id: string): Promise<void> {
  const path = `enquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'enquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ---------------------------------------------------------------------------
// TESTIMONIALS (No fake quotes; only verified published entries from Firestore)
// ---------------------------------------------------------------------------
export async function fetchPublishedTestimonials(): Promise<Testimonial[]> {
  try {
    const q = query(
      collection(db, 'testimonials'),
      where('published', '==', true),
      limit(20)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          clientName: String(data.clientName || ''),
          projectRef: String(data.projectRef || ''),
          location: String(data.location || ''),
          quote: String(data.quote || ''),
          published: Boolean(data.published),
          order: typeof data.order === 'number' ? data.order : 10,
          createdAt: serializeDate(data.createdAt),
          updatedAt: serializeDate(data.updatedAt),
        } as Testimonial;
      })
      .sort((a, b) => a.order - b.order);
  } catch {
    return [];
  }
}

export async function fetchAllTestimonialsAdmin(): Promise<Testimonial[]> {
  const path = 'testimonials';
  try {
    const snap = await getDocs(query(collection(db, path), limit(50)));
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          clientName: String(data.clientName || ''),
          projectRef: String(data.projectRef || ''),
          location: String(data.location || ''),
          quote: String(data.quote || ''),
          published: Boolean(data.published),
          order: typeof data.order === 'number' ? data.order : 10,
          createdAt: serializeDate(data.createdAt),
          updatedAt: serializeDate(data.updatedAt),
        } as Testimonial;
      })
      .sort((a, b) => a.order - b.order);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveTestimonialAdmin(
  testimonial: Omit<Testimonial, 'createdAt' | 'updatedAt'>,
  isNew: boolean
): Promise<void> {
  const id = isNew ? `test-${Date.now()}` : testimonial.id;
  const path = `testimonials/${id}`;
  const docRef = doc(db, 'testimonials', id);
  const payload = {
    clientName: clampString(testimonial.clientName, 120),
    projectRef: clampString(testimonial.projectRef || '', 140),
    location: clampString(testimonial.location || '', 120),
    quote: clampString(testimonial.quote, 1200),
    published: Boolean(testimonial.published),
    order: Number.isFinite(testimonial.order) ? testimonial.order : 10,
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(docRef, { ...payload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(docRef, payload);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteTestimonialAdmin(id: string): Promise<void> {
  const path = `testimonials/${id}`;
  try {
    await deleteDoc(doc(db, 'testimonials', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ---------------------------------------------------------------------------
// STUDIO SETTINGS
// ---------------------------------------------------------------------------
export async function fetchStudioSettings(): Promise<StudioSettings> {
  try {
    const snap = await getDoc(doc(db, 'settings', 'studio'));
    if (!snap.exists()) return DEFAULT_STUDIO_SETTINGS;
    const data = snap.data();
    return {
      studioName: String(data.studioName || DEFAULT_STUDIO_SETTINGS.studioName),
      tagline: String(data.tagline || DEFAULT_STUDIO_SETTINGS.tagline),
      address: String(data.address || DEFAULT_STUDIO_SETTINGS.address),
      primaryPhone: String(data.primaryPhone || DEFAULT_STUDIO_SETTINGS.primaryPhone),
      secondaryPhone: String(data.secondaryPhone || DEFAULT_STUDIO_SETTINGS.secondaryPhone),
      whatsappNumber: String(data.whatsappNumber || DEFAULT_STUDIO_SETTINGS.whatsappNumber),
      officeHours: String(data.officeHours || DEFAULT_STUDIO_SETTINGS.officeHours),
      instagramUrl: String(data.instagramUrl || DEFAULT_STUDIO_SETTINGS.instagramUrl),
      linkedinUrl: String(data.linkedinUrl || DEFAULT_STUDIO_SETTINGS.linkedinUrl),
      facebookUrl: String(data.facebookUrl || DEFAULT_STUDIO_SETTINGS.facebookUrl),
      youtubeUrl: String(data.youtubeUrl || DEFAULT_STUDIO_SETTINGS.youtubeUrl),
      xUrl: String(data.xUrl || DEFAULT_STUDIO_SETTINGS.xUrl),
      gaMeasurementId: String(data.gaMeasurementId || ''),
      updatedAt: serializeDate(data.updatedAt),
    };
  } catch {
    return DEFAULT_STUDIO_SETTINGS;
  }
}

export async function saveStudioSettingsAdmin(settings: StudioSettings): Promise<void> {
  const path = 'settings/studio';
  try {
    await setDoc(doc(db, 'settings', 'studio'), {
      studioName: clampString(settings.studioName, 120),
      tagline: clampString(settings.tagline, 200),
      address: clampString(settings.address, 320),
      primaryPhone: clampString(settings.primaryPhone, 40),
      secondaryPhone: clampString(settings.secondaryPhone, 40),
      whatsappNumber: clampString(settings.whatsappNumber, 40),
      officeHours: clampString(settings.officeHours, 140),
      instagramUrl: clampString(settings.instagramUrl, 300),
      linkedinUrl: clampString(settings.linkedinUrl, 300),
      facebookUrl: clampString(settings.facebookUrl, 300),
      youtubeUrl: clampString(settings.youtubeUrl, 300),
      xUrl: clampString(settings.xUrl, 300),
      gaMeasurementId: clampString(settings.gaMeasurementId, 40),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// ---------------------------------------------------------------------------
// EXPLICIT ADMIN SEEDING (Only invoked by admin click in CMS dashboard)
// ---------------------------------------------------------------------------
export async function seedLikahContentToFirestore(): Promise<{
  projects: number;
  services: number;
  gallery: number;
  journal: number;
}> {
  for (const project of DEFAULT_PROJECTS) {
    const snap = await getDoc(doc(db, 'projects', project.id));
    await saveProjectAdmin(project, !snap.exists());
  }
  for (const service of DEFAULT_SERVICES) {
    const snap = await getDoc(doc(db, 'services', service.id));
    await saveServiceAdmin(service, !snap.exists());
  }
  for (const item of DEFAULT_GALLERY.slice(0, 8)) {
    const snap = await getDoc(doc(db, 'gallery', item.id));
    if (!snap.exists()) {
      await setDoc(doc(db, 'gallery', item.id), {
        title: item.title,
        imageUrl: item.imageUrl,
        altText: item.altText,
        category: item.category,
        projectSlug: item.projectSlug || '',
        orientation: item.orientation,
        featured: item.featured,
        published: item.published,
        order: item.order,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  }
  for (const article of DEFAULT_JOURNAL) {
    const snap = await getDoc(doc(db, 'journal', article.id));
    await saveJournalArticleAdmin(article, !snap.exists());
  }
  await saveStudioSettingsAdmin(DEFAULT_STUDIO_SETTINGS);
  return {
    projects: DEFAULT_PROJECTS.length,
    services: DEFAULT_SERVICES.length,
    gallery: Math.min(DEFAULT_GALLERY.length, 8),
    journal: DEFAULT_JOURNAL.length,
  };
}
