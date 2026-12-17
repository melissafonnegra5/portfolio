'use client';

import { scrollToTop } from '@/lib/scroll';
import styles from './Logo.module.scss';

/**
 * The visible initials come first in the accessible name, so voice control
 * users can say what they see.
 * @param {{ href: string, label: string }} props
 */
export default function Logo({ href, label }) {
  const onClick = (event) => {
    // Only the in-page link scrolls; on other pages it navigates home
    if (!href.startsWith('#')) return;
    event.preventDefault();
    scrollToTop();
    // Drop the hash so the URL matches the top of the page
    history.replaceState(null, '', window.location.pathname);
  };

  return (
    <a
      href={href}
      className={styles.logo}
      onClick={onClick}
      data-component="atoms/Logo"
    >
      <span className={styles.mark} aria-hidden="true">
        {'</>'}
      </span>
      MF
      <span className="sr-only">, {label}</span>
    </a>
  );
}
