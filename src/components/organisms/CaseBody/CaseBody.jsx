import CaseToc from '@/components/molecules/CaseToc';
import CaseBlock from '@/components/organisms/CaseBlock';
import Icon from '@/components/atoms/Icon';
import { fill } from '@/lib/fill';
import styles from './CaseBody.module.scss';

/**
 * The sections of a case study with their table of contents, closed by a
 * way back to the projects, the next case study if there is one, and back
 * to top.
 * @param {{
 *   sections: { key: string, id: string, title: string }[],
 *   gallery?: object,
 *   labels: { toc: string, top: string, pager: string, next: string },
 *   backLabel: string,
 *   backHref: string,
 *   topHref: string,
 *   next?: { title: string, href: string } | null,
 * }} props
 */
export default function CaseBody({ sections, gallery, labels, backLabel, backHref, topHref, next }) {
  return (
    <div className={`container ${styles.layout}`} data-component="organisms/CaseBody">
      <aside className={styles.toc}>
        <CaseToc
          items={sections.map(({ id, title }) => ({ id, title }))}
          labels={labels}
          topHref={topHref}
        />
      </aside>

      <div className={styles.sections}>
        {sections.map((block) => (
          <CaseBlock key={block.key} block={block} gallery={gallery} />
        ))}

        <nav className={styles.pager} aria-label={labels.pager}>
          <a href={backHref} className={styles.pagerLink}>
            <span aria-hidden="true">←</span> {backLabel}
          </a>
          {next && (
            <a href={next.href} className={`${styles.pagerLink} ${styles.next}`}>
              {fill(labels.next, { title: next.title })} <span aria-hidden="true">→</span>
            </a>
          )}
          <a href={topHref} className={`${styles.pagerLink} ${styles.top}`}>
            <Icon name="arrowUp" size={16} />
            {labels.top}
          </a>
        </nav>
      </div>
    </div>
  );
}
