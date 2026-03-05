import { useEffect } from "react";
import { SITE_URL } from "../config";

export interface SeoMeta {
  title: string;
  description: string;
  path?: string;
  keywords?: string;
  ogImage?: string;
  jsonLd?: object;
}

export function SeoHead({
  title,
  description,
  path = "",
  keywords,
  ogImage,
  jsonLd,
}: SeoMeta) {
  const url = `${SITE_URL}${path}`;

  useEffect(() => {
    document.title = title;
    const setMeta = (n: string, c: string, prop = false) => {
      const attr = prop ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${n}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, n);
        document.head.appendChild(el);
      }
      el.content = c;
    };
    setMeta("description", description);
    if (keywords) setMeta("keywords", keywords);
    setMeta("og:type", "website", true);
    setMeta("og:url", url, true);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:locale", "fr_CA", true);
    setMeta("og:site_name", "ManagerSyndicat", true);
    if (ogImage) setMeta("og:image", ogImage, true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    let can = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!can) {
      can = document.createElement("link");
      can.rel = "canonical";
      document.head.appendChild(can);
    }
    can.href = url;
  }, [title, description, path, keywords, ogImage, url]);

  useEffect(() => {
    if (!jsonLd) return;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(jsonLd);
    script.id = "seo-jsonld";
    const old = document.getElementById("seo-jsonld");
    if (old) old.remove();
    document.head.appendChild(script);
    return () => { document.getElementById("seo-jsonld")?.remove(); };
  }, [jsonLd]);

  return null;
}
