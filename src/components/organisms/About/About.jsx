import Section from '@/components/templates/Section';
import styles from './About.module.scss';

/**
 * Story, key facts and, condensed, how she works with people.
 * @param {{
 *   t: Record<string, any>,
 *   id: string,
 *   how: { id: string, title: string, values: string, items: { title: string, text: string }[] },
 * }} props
 */
export default function About({ t, id, how }) {
  return (
    <Section id={id} title={t.title} component="organisms/About">
      <div className={styles.grid}>
        <div className={styles.story}>
          {t.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <dl className={styles.facts} data-component="molecules/KeyFacts">
          {t.facts.map((fact) => (
            <div key={fact.term} className={styles.fact}>
              <dt>{fact.term}</dt>
              <dd>{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={styles.how} data-component="molecules/HowIWork">
        <h3 id={how.id} className={styles.howTitle}>
          {how.title}
        </h3>
        <ul className={styles.howList}>
          {how.items.map((item) => (
            <li key={item.title}>
              <strong>{item.title}.</strong> {item.text}
            </li>
          ))}
        </ul>
        <p className={styles.values}>{how.values}</p>
      </div>
    </Section>
  );
}
