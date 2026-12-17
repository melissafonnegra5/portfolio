import Image from 'next/image';
import styles from './PhoneFrame.module.scss';

// Every app screenshot in public/projects has this intrinsic size
const SCREEN_WIDTH = 780;
const SCREEN_HEIGHT = 1688;

/**
 * An app screenshot inside a thin phone bezel, so it reads as a phone
 * rather than a loose image.
 * @param {{
 *   src: string,
 *   alt: string,
 *   sizes: string,
 *   size?: 'small' | 'large',
 *   preload?: boolean,
 *   className?: string,
 * }} props
 */
export default function PhoneFrame({ src, alt, sizes, size = 'small', preload, className = '' }) {
  return (
    <span className={`${styles.phone} ${styles[size]} ${className}`} data-component="atoms/PhoneFrame">
      <Image
        src={src}
        alt={alt}
        width={SCREEN_WIDTH}
        height={SCREEN_HEIGHT}
        sizes={sizes}
        preload={preload}
        className={styles.image}
      />
    </span>
  );
}
