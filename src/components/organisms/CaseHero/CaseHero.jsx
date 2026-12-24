import PhoneFrame from '@/components/atoms/PhoneFrame';
import styles from './CaseHero.module.scss';

/**
 * Top of a case study: way back, title, summary, the outcome in three
 * lines, quick facts and two phones.
 * @param {{
 *   t: { back: string, eyebrow: string, title: string, lead: string, factsLabel: string,
 *     outcome: string[], facts: { term: string, detail: string }[],
 *     cover: { src: string, alt: string }[] },
 *   outcomeTitle: string,
 *   backHref: string,
 * }} props
 */
export default function CaseHero({ t, outcomeTitle, backHref }) {
  return (
    <section className={styles.hero} aria-labelledby="case-title" data-component="organisms/CaseHero">
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          <a href={backHref} className={styles.back}>
            <span aria-hidden="true">←</span> {t.back}
          </a>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h1 id="case-title" className={styles.title}>
            {t.title}
          </h1>
          <p className={styles.lead}>{t.lead}</p>

          <section className={styles.outcome} aria-labelledby="case-outcome">
            <h2 id="case-outcome" className={styles.outcomeTitle}>
              {outcomeTitle}
            </h2>
            <ul className={styles.outcomeList}>
              {t.outcome.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <dl className={styles.facts} aria-label={t.factsLabel}>
            {t.facts.map((fact) => (
              <div key={fact.term} className={styles.fact}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.cover}>
          {t.cover.map((image, i) => (
            <PhoneFrame
              key={image.src}
              src={image.src}
              alt={image.alt}
              sizes="(max-width: 820px) 45vw, 260px"
              size="large"
              preload={i === 0}
              className={styles.phone}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
