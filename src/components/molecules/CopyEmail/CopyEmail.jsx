'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/atoms/Icon';
import styles from './CopyEmail.module.scss';

// Older browsers and non-secure pages have no Clipboard API
function legacyCopy(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.append(area);
  area.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  area.remove();
  return copied;
}

/**
 * Copies the email address and confirms it, also to screen readers. If
 * copying fails, the address is selected so it can be copied by hand.
 * @param {{
 *   email: string,
 *   targetId: string,
 *   labels: { copy: string, copied: string, copyError: string },
 *   className?: string,
 * }} props
 * `targetId` is the element that shows the address, selected on failure.
 */
export default function CopyEmail({ email, targetId, labels, className = '' }) {
  const [status, setStatus] = useState('idle');
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let copied;
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch {
      copied = legacyCopy(email);
    }
    if (!copied) {
      const target = document.getElementById(targetId);
      if (target) window.getSelection()?.selectAllChildren(target);
    }
    setStatus(copied ? 'copied' : 'error');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), 4000);
  };

  const message = { idle: '', copied: labels.copied, error: labels.copyError }[status];

  return (
    <>
      <button
        type="button"
        className={`${styles.button} ${className}`}
        onClick={copy}
        data-component="molecules/CopyEmail"
      >
        <Icon name={status === 'copied' ? 'check' : 'copy'} size={18} />
        {status === 'copied' ? labels.copied : labels.copy}
      </button>
      <p className={status === 'error' ? styles.error : 'sr-only'} role="status">
        {message}
      </p>
    </>
  );
}
