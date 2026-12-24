import CurrentYear from '@/components/atoms/CurrentYear';
import Cursor from '@/components/atoms/Cursor';
import Icon from '@/components/atoms/Icon';
import CopyEmail from '@/components/molecules/CopyEmail';
import { site } from '@/lib/site';
import styles from './Contact.module.scss';

const socials = [
  { label: 'LinkedIn', href: site.linkedin, icon: 'linkedin' },
  { label: 'GitHub', href: site.github, icon: 'github' },
];

/** @param {{ t: Record<string, any>, id: string }} props */
export default function Contact({ t, id }) {
  const emailId = `${id}-email`;

  return (
    <footer id={id} className={styles.footer} data-component="organisms/Contact">
      <div className="container">
        <h2 className={styles.title}>{t.title}</h2>
        <p className={styles.lead}>{t.lead}</p>
        <p className={styles.emailWrap}>
          <a id={emailId} href={`mailto:${site.email}`} className={styles.email}>
            {site.email}
          </a>
          <Cursor name="Melissa" className={styles.cursor} />
        </p>

        <div className={styles.actions}>
          <CopyEmail email={site.email} targetId={emailId} labels={t} className={styles.action} />
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.action}
            >
              <Icon name={s.icon} size={18} />
              {s.label}
              <span className="sr-only">{t.newTab}</span>
            </a>
          ))}
        </div>

        <p className={styles.copy}>
          © <CurrentYear /> {site.name}. {t.madeWith}
        </p>
      </div>
    </footer>
  );
}
