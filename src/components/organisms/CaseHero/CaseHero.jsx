import PhoneFrame from '@/components/atoms/PhoneFrame';
import StickyNote from '@/components/atoms/StickyNote';
import styles from './CaseHero.module.scss';

const colors = ['yellow', 'green', 'pink', 'blue'];

/**
 * Top of a case study: way back, title, summary, quick facts and two phones.
 * @param {{
 *   t: { back: string, eyebrow: string, title: string, lead: string, factsLabel: string,
 *     facts: { term: string, detail: string }[], cover: { src: string, alt: string }[] },
 *   backHref: string,
 * }} props
 */
export default function CaseHero({ t, backHref }) {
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

          <dl className={styles.facts} aria-label={t.factsLabel}>
            {t.facts.map((fact, i) => (
              <StickyNote key={fact.term} color={colors[i % colors.length]} className={styles.fact}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </StickyNote>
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
