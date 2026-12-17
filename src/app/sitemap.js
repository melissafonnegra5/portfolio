import { dictionaries } from '@/content';
import { site } from '@/lib/site';

const languages = Object.fromEntries(
  Object.values(dictionaries).map((d) => [d.htmlLang, new URL(d.path, site.url).href])
);

/** @returns {import('next').MetadataRoute.Sitemap} */
export default function sitemap() {
  const home = Object.values(dictionaries).map((d) => ({
    url: new URL(d.path, site.url).href,
    changeFrequency: 'monthly',
    priority: d.path === '/' ? 1 : 0.9,
    alternates: { languages },
  }));

  const caseStudies = Object.keys(dictionaries.es.caseStudies).flatMap((slug) => {
    const caseLanguages = Object.fromEntries(
      Object.values(dictionaries).map((d) => [
        d.htmlLang,
        new URL(d.caseStudies[slug].path, site.url).href,
      ])
    );
    return Object.values(dictionaries).map((d) => ({
      url: new URL(d.caseStudies[slug].path, site.url).href,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: { languages: caseLanguages },
    }));
  });

  return [...home, ...caseStudies];
}
