'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import PhoneFrame from '@/components/atoms/PhoneFrame';
import { fill } from '@/lib/fill';
import styles from './ScreenGallery.module.scss';

const SWIPE = 40;

const scrollBehavior = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

/**
 * Screenshots of an app behind a login: a swipeable strip of phone screens
 * that open, one by one, in a dialog with previous and next.
 * The strip is a single Tab stop: the arrow keys move between screens
 * (roving tabindex), and the buttons above it page through with a mouse.
 * @param {{
 *   title: string,
 *   screens: { src: string, alt: string, caption: string }[],
 *   labels: { label: string, open: string, close: string, prev: string, next: string,
 *     count: string, range: string, hint: string },
 * }} props
 */
export default function ScreenGallery({ title, screens, labels }) {
  const dialogRef = useRef(null);
  const stripRef = useRef(null);
  const touchRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const [focused, setFocused] = useState(0);
  const [view, setView] = useState({ from: 1, to: Math.min(4, screens.length), start: true, end: false });
  const total = screens.length;
  const screen = screens[current];
  const label = fill(labels.label, { title });
  const hintId = `${title.toLowerCase().replace(/\W+/g, '-')}-gallery-hint`;

  // Which screens are in view, and whether there's more on either side
  const measure = useCallback(() => {
    const strip = stripRef.current;
    const first = strip?.firstElementChild;
    if (!first) return;
    const gap = parseFloat(getComputedStyle(strip).columnGap) || 0;
    const step = first.offsetWidth + gap;
    const from = Math.min(total, Math.round(strip.scrollLeft / step) + 1);
    const perView = Math.max(1, Math.floor((strip.clientWidth + gap) / step));
    setView({
      from,
      to: Math.min(total, from + perView - 1),
      start: strip.scrollLeft <= 2,
      end: strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2,
    });
  }, [total]);

  useEffect(() => {
    const strip = stripRef.current;
    let frame = 0;
    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          measure();
        });
      }
    };
    measure();
    strip.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      strip.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [measure]);

  const thumbAt = (i) => stripRef.current?.children[i]?.querySelector('button');

  const focusThumb = (i) => {
    setFocused(i);
    const thumb = thumbAt(i);
    thumb?.focus({ preventScroll: true });
    thumb?.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest', inline: 'nearest' });
  };

  const onStripKeyDown = (e) => {
    const keys = { ArrowRight: focused + 1, ArrowLeft: focused - 1, Home: 0, End: total - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    focusThumb(Math.min(total - 1, Math.max(0, keys[e.key])));
  };

  const page = (direction) => {
    const strip = stripRef.current;
    strip.scrollBy({ left: direction * strip.clientWidth * 0.9, behavior: scrollBehavior() });
  };

  const open = (i) => {
    setCurrent(i);
    setFocused(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const move = (step) => setCurrent((i) => (i + step + total) % total);

  // Back on the strip, focus lands on the screen the dialog was showing
  const onClose = () => focusThumb(current);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'ArrowLeft') move(-1);
  };

  // A click on the backdrop lands on the dialog itself, outside its panel
  const onDialogClick = (e) => {
    if (e.target === dialogRef.current) close();
  };

  const onTouchStart = (e) => {
    const touch = e.touches[0];
    touchRef.current = { x: touch.clientX, y: touch.clientY };
  };
  const onTouchEnd = (e) => {
    const start = touchRef.current;
    touchRef.current = null;
    if (!start) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  };

  return (
    <div className={styles.gallery} data-component="molecules/ScreenGallery">
      <div className={styles.controls}>
        <p className={styles.range}>
          {fill(labels.range, { from: view.from, to: view.to, total })}
        </p>
        <div className={styles.pager}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => page(-1)}
            disabled={view.start}
            aria-label={labels.prev}
            tabIndex={-1}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => page(1)}
            disabled={view.end}
            aria-label={labels.next}
            tabIndex={-1}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <p id={hintId} className="sr-only">
        {labels.hint}
      </p>
      <ul
        ref={stripRef}
        className={styles.strip}
        aria-label={label}
        onKeyDown={onStripKeyDown}
        data-start={view.start || undefined}
        data-end={view.end || undefined}
      >
        {screens.map((s, i) => (
          <li key={s.src} className={styles.item}>
            <button
              type="button"
              className={styles.thumb}
              onClick={() => open(i)}
              onFocus={() => setFocused(i)}
              tabIndex={i === focused ? 0 : -1}
              aria-describedby={hintId}
            >
              <PhoneFrame src={s.src} alt="" sizes="180px" className={styles.phone} />
              <span className={styles.caption}>{s.caption}</span>
              <span className="sr-only">
                {labels.open} ({fill(labels.count, { n: i + 1, total })})
              </span>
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
        onClose={onClose}
      >
        <div className={styles.panel}>
          <div className={styles.bar}>
            <p className={styles.count} aria-live="polite">
              <span className={styles.countNumber}>{fill(labels.count, { n: current + 1, total })}</span>
              {screen.caption}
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

          <div className={styles.stage} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <button
              type="button"
              className={styles.arrow}
              onClick={() => move(-1)}
              aria-label={labels.prev}
            >
              <span aria-hidden="true">←</span>
            </button>
            <PhoneFrame
              key={screen.src}
              src={screen.src}
              alt={screen.alt}
              sizes="(max-width: 600px) 70vw, 400px"
              size="large"
              className={styles.large}
            />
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
