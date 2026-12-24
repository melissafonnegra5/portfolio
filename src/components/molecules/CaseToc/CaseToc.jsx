'use client';

import { useEffect, useState } from 'react';
import Icon from '@/components/atoms/Icon';
import styles from './CaseToc.module.scss';

/**
 * "On this page": a sticky rail marking the section being read on wide
 * screens, and a collapsed list at the top on smaller ones.
 * @param {{
 *   items: { id: string, title: string }[],
 *   labels: { toc: string, top: string },
 *   topHref: string,
 * }} props
 */
export default function CaseToc({ items, labels, topHref }) {
  const [activeId, setActiveId] = useState('');

  // The current section is the first one crossing the upper part of the
  // screen; between two sections the last one seen stays marked
  useEffect(() => {
    const sections = items.map((item) => document.getElementById(item.id)).filter(Boolean);
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const first = sections.find((section) => visible.has(section.id));
        if (first) setActiveId(first.id);
      },
      { rootMargin: '-20% 0px -55% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  const list = (current) => (
    <ol className={styles.list}>
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className={styles.link}
            aria-current={current && activeId === item.id ? 'location' : undefined}
          >
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <nav className={styles.compact} aria-label={labels.toc} data-component="molecules/CaseToc">
        <details>
          <summary className={styles.summary}>{labels.toc}</summary>
          {list(false)}
        </details>
      </nav>

      <nav className={styles.rail} aria-label={labels.toc} data-component="molecules/CaseToc">
        <p className={styles.title} aria-hidden="true">
          {labels.toc}
        </p>
        {list(true)}
        <a href={topHref} className={styles.top}>
          <Icon name="arrowUp" size={16} />
          {labels.top}
        </a>
      </nav>
    </>
  );
}
