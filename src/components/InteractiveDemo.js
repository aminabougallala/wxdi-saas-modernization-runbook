import React, {useEffect, useState} from 'react';
import styles from './InteractiveDemo.module.css';

// Embeds a Navattic interactive demo. Pass the demo's live share URL as `src`.
// The frame is labeled as a simulation so readers can tell it apart from the written procedure.
// "Expand" enlarges the demo to fill the browser window without leaving the page.
export default function InteractiveDemo({src, title = 'Interactive walkthrough'}) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [expanded]);

  return (
    <div className={expanded ? styles.placeholder : undefined}>
      {expanded && <div className={styles.backdrop} onClick={() => setExpanded(false)} />}
      <div className={expanded ? styles.wrapExpanded : styles.wrap}>
        <div className={styles.bar}>
          <span className={styles.badge}>Simulation</span>
          <span className={styles.title}>{title}</span>
          <button type="button" className={styles.toggle} onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Close' : 'Expand'}
          </button>
        </div>
        <iframe className={styles.frame} src={src} title={title} loading="lazy" allow="fullscreen" />
        <div className={styles.caption}>
          Click the highlighted control or Next on each screen to continue. This simulation does not change your account.
        </div>
      </div>
    </div>
  );
}
