'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { fill } from '@/lib/fill';
import styles from './ScreenGallery.module.scss';

// Every screenshot in public/projects has this intrinsic size
const SCREEN_WIDTH = 780;
const SCREEN_HEIGHT = 1688;

/**
 * Screenshots of an app behind a login: a swipeable strip of phone screens
 * that open, one by one, in a dialog with previous and next.
 * @param {{
 *   title: string,
 *   screens: { src: string, alt: string, caption: string }[],
 *   labels: { label: string, open: string, close: string, prev: string, next: string, count: string },
 * }} props
 */
export default function ScreenGallery({ title, screens, labels }) {
  const dialogRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const total = screens.length;
  const screen = screens[current];
  const label = fill(labels.label, { title });

  const open = (i) => {
    setCurrent(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const move = (step) => setCurrent((i) => (i + step + total) % total);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'ArrowLeft') move(-1);
  };

  // A click on the backdrop lands on the dialog itself, outside its panel
  const onDialogClick = (e) => {
    if (e.target === dialogRef.current) close();
  };

  return (
    <div className={styles.gallery} data-component="molecules/ScreenGallery">
      <ul className={styles.strip} aria-label={label}>
        {screens.map((s, i) => (
          <li key={s.src} className={styles.item}>
            <button type="button" className={styles.thumb} onClick={() => open(i)}>
              <span className={styles.phone}>
                <Image
                  src={s.src}
                  alt=""
                  width={SCREEN_WIDTH}
                  height={SCREEN_HEIGHT}
                  sizes="180px"
                  className={styles.image}
                />
              </span>
              <span className={styles.caption}>{s.caption}</span>
              <span className="sr-only">{labels.open}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={label}
        onKeyDown={onKeyDown}
        onClick={onDialogClick}
      >
        <div className={styles.panel}>
          <div className={styles.bar}>
            <p className={styles.count} aria-live="polite">
              {fill(labels.count, { n: current + 1, total })} · {screen.caption}
            </p>
            <button
              type="button"
              className={styles.close}
              onClick={close}
              aria-label={labels.close}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <div className={styles.stage}>
            <button
              type="button"
              className={styles.arrow}
              onClick={() => move(-1)}
              aria-label={labels.prev}
            >
              <span aria-hidden="true">←</span>
            </button>
            <span className={`${styles.phone} ${styles.large}`}>
              <Image
                key={screen.src}
                src={screen.src}
                alt={screen.alt}
                width={SCREEN_WIDTH}
                height={SCREEN_HEIGHT}
                sizes="(max-width: 600px) 70vw, 340px"
                className={styles.image}
              />
            </span>
            <button
              type="button"
              className={styles.arrow}
              onClick={() => move(1)}
              aria-label={labels.next}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
