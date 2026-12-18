import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  Project,
  Service,
  GalleryItem,
  JournalArticle,
  Testimonial,
  StudioSettings,
} from '../types';
import {
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_GALLERY,
  DEFAULT_JOURNAL,
  DEFAULT_STUDIO_SETTINGS,
} from '../data/likahSeedData';
import {
  fetchPublishedProjects,
  fetchPublishedServices,
  fetchPublishedGallery,
  fetchPublishedJournal,
  fetchPublishedTestimonials,
  fetchStudioSettings,
} from '../services/cmsService';

interface StudioDataContextValue {
  projects: Project[];
  services: Service[];
  gallery: GalleryItem[];
  journal: JournalArticle[];
  testimonials: Testimonial[];
  settings: StudioSettings;
  loading: boolean;
  refreshStudioData: () => Promise<void>;
}

const StudioDataContext = createContext<StudioDataContextValue | null>(null);

export function StudioDataProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [services, setServices] = useState<Service[]>(DEFAULT_SERVICES);
  const [gallery, setGallery] = useState<GalleryItem[]>(DEFAULT_GALLERY);
  const [journal, setJournal] = useState<JournalArticle[]>(DEFAULT_JOURNAL);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [settings, setSettings] = useState<StudioSettings>(DEFAULT_STUDIO_SETTINGS);
  const [loading, setLoading] = useState(true);

  const refreshStudioData = useCallback(async () => {
    try {
      const [proj, serv, gal, jour, test, sett] = await Promise.all([
        fetchPublishedProjects(),
        fetchPublishedServices(),
        fetchPublishedGallery(),
        fetchPublishedJournal(),
        fetchPublishedTestimonials(),
        fetchStudioSettings(),
      ]);
      setProjects(proj);
      setServices(serv);
      setGallery(gal);
      setJournal(jour);
      setTestimonials(test);
      setSettings(sett);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshStudioData();
  }, [refreshStudioData]);

  return (
    <StudioDataContext.Provider
      value={{
        projects,
        services,
        gallery,
        journal,
        testimonials,
        settings,
        loading,
        refreshStudioData,
      }}
    >
      {children}
    </StudioDataContext.Provider>
  );
}

export function useStudioData(): StudioDataContextValue {
  const ctx = useContext(StudioDataContext);
  if (!ctx) {
    throw new Error('useStudioData must be used inside StudioDataProvider');
  }
  return ctx;
}
