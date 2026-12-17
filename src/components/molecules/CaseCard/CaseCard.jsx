import Frame from '@/components/atoms/Frame';
import Tag from '@/components/atoms/Tag';
import { fill } from '@/lib/fill';
import styles from './CaseCard.module.scss';

/**
 * A work case told as challenge, what I did and result, without naming the client.
 * @param {{
 *   item: { slug: string, title: string, context: string, steps: { term: string, detail: string }[], tags: string[] },
 *   tagsLabel: string,
 * }} props
 */
export default function CaseCard({ item, tagsLabel }) {
  const { slug, title, context, steps, tags } = item;

  return (
    <Frame as="article" name={slug} data-component="molecules/CaseCard">
      <div className={styles.card}>
        <p className={styles.context}>{context}</p>
        <h4 className={styles.title}>{title}</h4>
        <dl className={styles.steps}>
          {steps.map((step) => (
            <div key={step.term} className={styles.step}>
              <dt className={styles.term}>{step.term}</dt>
              <dd className={styles.detail}>{step.detail}</dd>
            </div>
          ))}
        </dl>
        <ul className={styles.tags} aria-label={fill(tagsLabel, { title })}>
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </ul>
      </div>
    </Frame>
  );
}
