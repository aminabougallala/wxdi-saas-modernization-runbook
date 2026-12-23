import React from 'react';
import styles from './InteractiveDemo.module.css';

// Embeds a Navattic interactive demo. Pass the demo's live share URL as `src`.
export default function InteractiveDemo({src, title = 'Interactive walkthrough'}) {
  return (
    <div className={styles.wrap}>
      <div className={styles.bar}>
        <span className={styles.label}>Try it</span>
        <span className={styles.title}>{title}</span>
        <a className={styles.open} href={src} target="_blank" rel="noopener noreferrer">
          Open full screen
        </a>
      </div>
      <iframe
        className={styles.frame}
        src={src}
        title={title}
        loading="lazy"
        allow="fullscreen"
      />
    </div>
  );
}
