import { fill } from '@/lib/fill';
import styles from './TimelineItem.module.scss';

// Highlights shown before "See more"
const VISIBLE = 5;

/**
 * @param {{
 *   item: { kind: 'work' | 'study', role: string, place?: string, period: string,
 *     summary: string, highlights: string[] },
 *   headingLevel?: 'h3' | 'h4',
 *   labels?: { more: string, less: string },
 * }} props
 * With `labels`, highlights past the first five fold behind "See more".
 */
export default function TimelineItem({ item, headingLevel: Heading = 'h4', labels }) {
  const isWork = item.kind === 'work';
  const limit = labels ? VISIBLE : item.highlights.length;
  const shown = item.highlights.slice(0, limit);
  const folded = item.highlights.slice(limit);

  return (
    <li
      className={`${styles.item} ${isWork ? styles.work : ''}`}
      data-component="molecules/TimelineItem"
    >
      <span className={styles.marker} aria-hidden="true" data-marker />
      <p className={styles.period}>{item.period}</p>
      <Heading className={styles.role}>{item.role}</Heading>
      {item.place && <p className={styles.place}>{item.place}</p>}
      <p className={styles.summary}>{item.summary}</p>
      {shown.length > 0 && (
        <ul className={styles.highlights}>
          {shown.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      {folded.length > 0 && (
        <details className={styles.more}>
          <summary className={styles.moreToggle}>
            <span className={styles.closedLabel}>{fill(labels.more, { n: folded.length })}</span>
            <span className={styles.openLabel}>{labels.less}</span>
          </summary>
          <ul className={styles.highlights}>
            {folded.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </details>
      )}
    </li>
  );
}
