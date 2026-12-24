'use client';

import { lazy, startTransition, Suspense, useState } from 'react';
import BrandGrid from '@/components/molecules/BrandGrid';
import SectorFilter from '@/components/molecules/SectorFilter';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { fill } from '@/lib/fill';
import styles from './BrandExplorer.module.scss';

// The carousel (and Embla) is only downloaded on mobile, where it's used.
// Until it arrives, the grid shows the same brands.
const BrandCarousel = lazy(() => import('@/components/molecules/BrandCarousel'));

const REST_ID = 'marcas-dentsu';

/**
 * Dentsu brands: a few featured ones, and the rest behind a disclosure with
 * the sector filter. The only part of Projects that needs JavaScript in the
 * browser.
 * @param {{ t: Record<string, any> }} props
 */
export default function BrandExplorer({ t }) {
  const [expanded, setExpanded] = useState(false);
  const [sector, setSector] = useState('all');
  const [tried, setTried] = useState(false);
  // Carousel on mobile, grid on larger screens
  const isMobile = useMediaQuery('(max-width: 819px)');
  const featured = t.brands.filter((b) => b.featured);
  const rest = t.brands.filter((b) => !b.featured);
  const visible = sector === 'all' ? rest : rest.filter((b) => b.sector === sector);
  const sectorNames = Object.fromEntries(t.sectors.map((s) => [s.key, s.label]));

  // startTransition lets <ViewTransition> animate the cards moving
  const filter = (key) => {
    setTried(true);
    startTransition(() => setSector(key));
  };

  return (
    <div data-component="organisms/BrandExplorer">
      <BrandGrid
        brands={featured.map((b) => ({ ...b, sectorLabel: sectorNames[b.sector] }))}
        labels={t.card}
        className={styles.featured}
      />

      <button
        type="button"
        className={styles.toggle}
        aria-expanded={expanded}
        aria-controls={REST_ID}
        onClick={() => setExpanded((open) => !open)}
      >
        {expanded ? t.hideAll : fill(t.showAll, { n: rest.length })}
        <span className={styles.chevron} aria-hidden="true" />
      </button>

      <div id={REST_ID} className={styles.rest} hidden={!expanded}>
        {expanded && (
          <>
            <SectorFilter
              sectors={t.sectors}
              value={sector}
              onChange={filter}
              label={t.filterLabel}
              nudge={tried ? null : t.nudge}
            />

            <p className="sr-only" aria-live="polite">
              {visible.length === 1 ? t.countOne : fill(t.countMany, { n: visible.length })}
            </p>

            {isMobile ? (
              <Suspense fallback={<BrandGrid brands={visible} labels={t.card} />}>
                {/* key: each filter starts its carousel on the first page */}
                <BrandCarousel key={sector} brands={visible} labels={t.carousel} cardLabels={t.card} />
              </Suspense>
            ) : (
              <BrandGrid brands={visible} labels={t.card} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
