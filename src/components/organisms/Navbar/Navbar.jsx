'use client';

import { useEffect, useState } from 'react';
import PreferenceToggle from '@/components/atoms/PreferenceToggle';
import LangSwitch from '@/components/atoms/LangSwitch';
import Logo from '@/components/atoms/Logo';
import Inspector from '@/components/molecules/Inspector';
import styles from './Navbar.module.scss';

// Keeps the browser bar color in sync with the chosen theme
const syncThemeColor = () => {
  const color = getComputedStyle(document.body).backgroundColor;
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.content = color;
  });
};

/**
 * @param {{
 *   links: { id: string, label: string }[],
 *   ids: Record<string, string>,
 *   ui: Record<string, any>,
 *   targetIds: Record<string, string>,
 *   base?: string,
 *   switchHref?: string,
 * }} props
 * `base` is the home page path when the navbar is on another page, so its
 * links point to the home sections; `switchHref` replaces the language link.
 */
export default function Navbar({ links, ids, ui, targetIds, base = '', switchHref }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  // The contact block closes every page, so this link stays on the page
  const contactHref = `#${ids.contact}`;

  // The active section is the last one whose top has passed the upper third
  // of the screen. At the very bottom the last section wins: on tall screens
  // the footer can never scroll that high.
  useEffect(() => {
    if (base) return undefined;
    const sections = [...links.map((link) => ids[link.id]), ids.contact]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const line = window.innerHeight / 3;
      const passed = sections.filter((section) => section.getBoundingClientRect().top <= line);
      const current = atBottom ? sections.at(-1) : passed.at(-1);
      setActiveId(current ? current.id : '');
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [links, ids, base]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Tabbing out of the header closes the menu, so focus never lands on
  // content hidden behind it
  const onBlur = (event) => {
    const next = event.relatedTarget;
    if (menuOpen && next && !event.currentTarget.contains(next)) setMenuOpen(false);
  };

  return (
    <header className={styles.header} data-component="organisms/Navbar" onBlur={onBlur}>
      <div className={`container ${styles.bar}`}>
        <Logo href={base || `#${ids.home}`} label={ui.logo} />

        <nav aria-label={ui.mainNav} className={styles.nav}>
          {/* On large screens only the links show; below, this is the menu
              panel, with the contact button and the preferences that don't
              fit in the bar */}
          <div id="menu-principal" className={`${styles.menu} ${menuOpen ? styles.open : ''}`}>
            <ul className={styles.links}>
              {links.map((link) => {
                const id = ids[link.id];
                const isActive = activeId === id;
                return (
                  <li key={link.id}>
                    <a
                      href={`${base}#${id}`}
                      className={styles.link}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className={styles.menuExtras}>
              <a
                href={contactHref}
                className={`${styles.contact} ${styles.menuContact}`}
                onClick={() => setMenuOpen(false)}
              >
                {ui.contact}
              </a>
              <div className={styles.menuPrefs} role="group" aria-label={ui.preferences}>
                <PreferenceToggle
                  name="theme"
                  on="dark"
                  off="light"
                  icon="moon"
                  label={ui.dark}
                  onChange={syncThemeColor}
                  showLabel
                  className={styles.menuTheme}
                />
                <PreferenceToggle
                  name="contrast"
                  on="more"
                  off="normal"
                  icon="contrast"
                  label={ui.contrast}
                  showLabel
                  className={styles.menuContrast}
                />
              </div>
            </div>
          </div>
        </nav>

        <div className={styles.actions}>
          <LangSwitch
            {...ui.switchLang}
            href={switchHref ?? ui.switchLang.href}
            ids={ids}
            targetIds={targetIds}
          />
          <PreferenceToggle
            name="theme"
            on="dark"
            off="light"
            icon="moon"
            label={ui.dark}
            onChange={syncThemeColor}
            className={styles.barTheme}
          />
          <PreferenceToggle
            name="contrast"
            on="more"
            off="normal"
            icon="contrast"
            label={ui.contrast}
            className={styles.barContrast}
          />
          <Inspector label={ui.inspect} message={ui.inspectOn} />
          <a
            href={contactHref}
            className={styles.contact}
            aria-current={activeId === ids.contact ? 'true' : undefined}
          >
            {ui.contact}
          </a>
          <button
            type="button"
            className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? ui.closeMenu : ui.openMenu}
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
