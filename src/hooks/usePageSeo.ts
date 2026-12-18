import { useEffect } from 'react';

interface PageSeoOptions {
  title: string;
  description: string;
  image?: string;
  path?: string;
  gaMeasurementId?: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function usePageSeo({
  title,
  description,
  image = '/src/assets/likah/10-surumi-21-48cebdc.jpg',
  path,
  gaMeasurementId,
}: PageSeoOptions) {
  useEffect(() => {
    document.title = title;

    const setMeta = (attr: 'name' | 'property', key: string, value: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', image);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image);

    const canonicalUrl =
      window.location.origin + (path ?? window.location.pathname);
    setMeta('property', 'og:url', canonicalUrl);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // Optional GA4 integration when configured in Studio Settings or env
    const gaId = gaMeasurementId || import.meta.env.VITE_GA_MEASUREMENT_ID;
    if (gaId && /^G-[A-Z0-9]+$/.test(gaId)) {
      if (!document.getElementById('likah-ga4-script')) {
        const script = document.createElement('script');
        script.id = 'likah-ga4-script';
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
        document.head.appendChild(script);

        window.dataLayer = window.dataLayer || [];
        window.gtag = function gtag(...args: unknown[]) {
          window.dataLayer?.push(args);
        };
        window.gtag('js', new Date());
        window.gtag('config', gaId);
      } else if (window.gtag) {
        window.gtag('config', gaId, { page_path: path ?? window.location.pathname });
      }
    }
  }, [title, description, image, path, gaMeasurementId]);
}
