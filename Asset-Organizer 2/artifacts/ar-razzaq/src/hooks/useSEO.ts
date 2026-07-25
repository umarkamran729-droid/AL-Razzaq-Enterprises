import { useEffect } from "react";

const SITE = "https://alrazzaqenterprises.com";
const OG_IMAGE = `${SITE}/opengraph.jpg`;

const JSONLD_ID = "seo-page-jsonld";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  jsonLd?: Record<string, unknown> | null;
}

export function useSEO({ title, description, path = "/", ogImage = OG_IMAGE, jsonLd = null }: SEOProps) {
  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const fullTitle = title.includes("AL Razzaq") ? title : `${title} | AL Razzaq Enterprises`;
    document.title = fullTitle;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    const canonical = `${SITE}${path}`;

    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", canonical);
    setMeta('meta[property="og:image"]', "content", ogImage);
    setMeta('meta[name="twitter:title"]', "content", fullTitle);
    setMeta('meta[name="twitter:description"]', "content", description);
    setMeta('meta[name="twitter:image"]', "content", ogImage);
    setMeta('link[rel="canonical"]', "href", canonical);

    const existing = document.getElementById(JSONLD_ID);
    if (jsonLdKey) {
      const script = (existing as HTMLScriptElement | null) ?? document.createElement("script");
      script.setAttribute("type", "application/ld+json");
      script.id = JSONLD_ID;
      script.textContent = jsonLdKey;
      if (!existing) document.head.appendChild(script);
    } else if (existing) {
      existing.remove();
    }

    return () => {
      const el = document.getElementById(JSONLD_ID);
      if (el) el.remove();
    };
  }, [title, description, path, ogImage, jsonLdKey]);
}
