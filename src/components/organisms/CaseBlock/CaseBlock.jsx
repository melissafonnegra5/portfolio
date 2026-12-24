import PhoneFrame from '@/components/atoms/PhoneFrame';
import ScreenGallery from '@/components/molecules/ScreenGallery';
import Timeline from '@/components/molecules/Timeline';
import TimelineItem from '@/components/molecules/TimelineItem';
import Section from '@/components/templates/Section';
import styles from './CaseBlock.module.scss';

function Paragraphs({ items = [] }) {
  return items.map((text) => (
    <p key={text} className={styles.paragraph}>
      {text}
    </p>
  ));
}

function List({ items = [] }) {
  return (
    items.length > 0 && (
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  );
}

const blocks = {
  text: ({ block }) => (
    <div className={styles.prose}>
      <Paragraphs items={block.paragraphs} />
      <List items={block.list} />
    </div>
  ),

  // Goals next to what would make it fail, the second marked like a Figma redline
  compare: ({ block }) => (
    <div className={styles.compare}>
      {block.columns.map((column, i) => (
        <div key={column.title} className={`${styles.column} ${i > 0 ? styles.against : ''}`}>
          <h3 className={styles.columnTitle}>{column.title}</h3>
          <List items={column.items} />
        </div>
      ))}
    </div>
  ),

  // The first `featured` notes as cards, the rest as a compact list
  notes: ({ block }) => {
    const count = block.featured ?? block.items.length;
    const featured = block.items.slice(0, count);
    const rest = block.items.slice(count);
    return (
      <>
        <ul className={styles.notes}>
          {featured.map((item) => (
            <li key={item.title} className={styles.note}>
              <h3 className={styles.noteTitle}>{item.title}</h3>
              <p className={styles.noteText}>{item.text}</p>
            </li>
          ))}
        </ul>
        {rest.length > 0 && (
          <ul className={styles.moreNotes}>
            {rest.map((item) => (
              <li key={item.title}>
                <h3 className={styles.moreTitle}>{item.title}</h3>
                <p className={styles.moreText}>{item.text}</p>
              </li>
            ))}
          </ul>
        )}
      </>
    );
  },

  phones: ({ block }) => (
    <div className={styles.phones}>
      <div className={styles.prose}>
        <Paragraphs items={block.paragraphs} />
      </div>
      <div className={styles.phoneRow}>
        {block.images.map((image) => (
          <PhoneFrame
            key={image.src}
            src={image.src}
            alt={image.alt}
            sizes="(max-width: 820px) 45vw, 240px"
            size="large"
            className={styles.phone}
          />
        ))}
      </div>
    </div>
  ),

  timeline: ({ block }) => (
    <Timeline className={styles.timeline}>
      {block.items.map((item) => (
        <TimelineItem
          key={item.role}
          item={{ ...item, kind: 'work', highlights: [] }}
          headingLevel="h3"
        />
      ))}
    </Timeline>
  ),

  stats: ({ block }) => (
    <>
      <dl className={styles.stats}>
        {block.stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <dt className={styles.statLabel}>{stat.label}</dt>
            <dd className={styles.statValue}>{stat.value}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.prose}>
        <Paragraphs items={block.paragraphs} />
      </div>
    </>
  ),

  gallery: ({ gallery }) => <ScreenGallery {...gallery} />,
};

/**
 * One section of a case study, drawn according to its `type`.
 * @param {{
 *   block: { id: string, title: string, lead?: string, type: keyof typeof blocks } & Record<string, any>,
 *   gallery?: { title: string, screens: object[], labels: Record<string, string> },
 * }} props
 */
export default function CaseBlock({ block, gallery }) {
  const Block = blocks[block.type];

  return (
    <Section id={block.id} title={block.title} lead={block.lead} component="organisms/CaseBlock">
      <Block block={block} gallery={gallery} />
    </Section>
  );
}
