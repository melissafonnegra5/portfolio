import Frame from '@/components/atoms/Frame';
import Tag from '@/components/atoms/Tag';
import Icon from '@/components/atoms/Icon';
import ScreenGallery from '@/components/molecules/ScreenGallery';
import { fill } from '@/lib/fill';
import styles from './ProjectCard.module.scss';

/**
 * @param {{
 *   project: { slug: string, title: string, description: string,
 *     tags: string[], github: string | null, demo: string | null, status: string | null,
 *     caseStudy: string | null,
 *     screens?: { src: string, alt: string, caption: string }[] },
 *   labels: { site: string, siteSr: string, code: string, codeSr: string, tags: string,
 *     caseStudy: string, caseStudySr: string,
 *     gallery: Record<string, string> },
 *   className?: string,
 * }} props
 */
export default function ProjectCard({ project, labels, className = '' }) {
  const { slug, title, description, tags, github, demo, status, screens, caseStudy } = project;
  const hasScreens = Boolean(screens?.length);

  return (
    <Frame as="article" name={slug} className={className} data-component="molecules/ProjectCard">
      <div className={`${styles.card} ${hasScreens ? styles.withScreens : ''}`}>
        <div className={styles.info}>
          <div className={styles.heading}>
            <h4 className={styles.title}>{title}</h4>
            {status && <p className={styles.status}>{status}</p>}
          </div>
          <p className={styles.description}>{description}</p>
          <ul className={styles.tags} aria-label={fill(labels.tags, { title })}>
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </ul>
          {(caseStudy || github || demo) && (
            <div className={styles.links}>
              {caseStudy && (
                <a href={caseStudy} className={styles.link}>
                  {labels.caseStudy}
                  <span className="sr-only">{fill(labels.caseStudySr, { title })}</span>
                  <span aria-hidden="true">→</span>
                </a>
              )}
              {demo && (
                <a href={demo} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  <Icon name="external" size={16} />
                  {labels.site}
                  <span className="sr-only">{fill(labels.siteSr, { title })}</span>
                </a>
              )}
              {github && (
                <a href={github} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  <Icon name="github" size={16} />
                  {labels.code}
                  <span className="sr-only">{fill(labels.codeSr, { title })}</span>
                </a>
              )}
            </div>
          )}
        </div>
        {hasScreens && <ScreenGallery title={title} screens={screens} labels={labels.gallery} />}
      </div>
    </Frame>
  );
}
