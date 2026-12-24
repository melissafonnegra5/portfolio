import { notFound } from 'next/navigation';
import Navbar from '@/components/organisms/Navbar';
import CaseHero from '@/components/organisms/CaseHero';
import CaseBody from '@/components/organisms/CaseBody';
import Contact from '@/components/organisms/Contact';
import { dictionaries, hasLocale } from '@/content';

// One page per case study and language, generated at build time
export function generateStaticParams({ params }) {
  return Object.keys(dictionaries[params.lang].caseStudies).map((slug) => ({ slug }));
}

function getCase(lang, slug) {
  if (!hasLocale(lang)) return null;
  const t = dictionaries[lang];
  const study = Object.hasOwn(t.caseStudies, slug) ? t.caseStudies[slug] : null;
  return study && { t, study, other: dictionaries[t.ui.switchLang.lang] };
}

const sectionIds = (study) => Object.fromEntries(study.sections.map((s) => [s.key, s.id]));

/** @returns {Promise<import('next').Metadata>} */
export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const found = getCase(lang, slug);
  if (!found) notFound();
  const { t, study, other } = found;
  const languages = {
    [t.htmlLang]: study.path,
    [other.htmlLang]: other.caseStudies[slug].path,
    'x-default': dictionaries.es.caseStudies[slug].path,
  };

  return {
    title: study.meta.title,
    description: study.meta.description,
    alternates: { canonical: study.path, languages },
    openGraph: {
      title: study.meta.title,
      description: study.meta.description,
      url: study.path,
      type: 'article',
      locale: t.ogLocale,
      // Setting openGraph here replaces the layout's, image included, so the
      // language's share image is named again
      images: [{ url: `/${lang}/opengraph-image`, width: 1200, height: 630, alt: t.meta.ogTagline }],
    },
    twitter: { title: study.meta.title, description: study.meta.description },
  };
}

export default async function CaseStudy({ params }) {
  const { lang, slug } = await params;
  const found = getCase(lang, slug);
  if (!found) notFound();
  const { t, study, other } = found;
  const otherStudy = other.caseStudies[slug];
  const project = t.projects.personal.find((p) => p.caseStudy === study.path);
  // The next project with its own case study, if there's another one
  const withCase = t.projects.personal.filter((p) => p.caseStudy);
  const nextProject =
    withCase.length > 1 ? withCase[(withCase.indexOf(project) + 1) % withCase.length] : null;
  const gallery = project?.screens && {
    title: study.title,
    screens: project.screens,
    labels: t.projects.card.gallery,
  };

  return (
    <>
      <Navbar
        links={t.nav}
        ids={{ ...t.ids, ...sectionIds(study) }}
        ui={t.ui}
        targetIds={{ ...other.ids, ...sectionIds(otherStudy) }}
        base={t.path}
        switchHref={otherStudy.path}
      />
      <main id={t.ids.content} tabIndex={-1}>
        <CaseHero
          t={study}
          outcomeTitle={t.ui.caseStudy.outcome}
          backHref={`${t.path}#${t.ids.projects}`}
        />
        <CaseBody
          sections={study.sections}
          gallery={gallery}
          labels={t.ui.caseStudy}
          backLabel={study.back}
          backHref={`${t.path}#${t.ids.projects}`}
          topHref={`#${t.ids.content}`}
          next={nextProject && { title: nextProject.title, href: nextProject.caseStudy }}
        />
      </main>
      <Contact id={t.ids.contact} t={t.contact} />
    </>
  );
}
