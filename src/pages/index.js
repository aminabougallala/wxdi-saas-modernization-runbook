import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

// Stage status: set ready: true when a stage is complete, or partial: true while pages are still being added.
const phases = [
  {
    name: 'Set up',
    summary: 'Get the platform running and your team into it.',
    stages: [
      {n: 1, title: 'Get started', to: '/get-started', ready: true, text: 'Apply your subscription code, provision the service, and log in.'},
      {n: 2, title: 'Access and projects', to: '/access-and-projects', partial: true, text: 'Give your team access and create your first project.'},
      {n: 3, title: 'Remote engine', to: '/remote-engine', text: 'Stand up the engine that runs your jobs.'},
      {n: 4, title: 'Connections and environments', to: '/connections-and-environments', text: 'Connect to your data and set up dev, test, and production.'},
    ],
  },
  {
    name: 'Modernize',
    summary: 'Move your legacy jobs and make them work.',
    stages: [
      {n: 5, title: 'Assess', to: '/assess', text: 'Inventory your legacy jobs and find out what migrates cleanly.'},
      {n: 6, title: 'Migrate', to: '/migrate', text: "Move jobs across and fix what doesn't convert."},
      {n: 7, title: 'Orchestrate', to: '/orchestrate', text: 'Rebuild sequences, scheduling, and parameters.'},
    ],
  },
  {
    name: 'Go live',
    summary: 'Prove it works, then switch over.',
    stages: [
      {n: 8, title: 'Test', to: '/test', text: 'Validate results and performance against your legacy environment.'},
      {n: 9, title: 'Promote to production', to: '/promote', text: 'Move work between environments with a repeatable release process.'},
      {n: 10, title: 'Cut over', to: '/cut-over', text: 'Run in parallel, switch over, and go live.'},
    ],
  },
  {
    name: 'Run',
    summary: 'Keep it healthy after go-live.',
    stages: [
      {n: 11, title: 'Operate', to: '/operate', text: 'Monitor, upgrade, scale, and back up.'},
    ],
  },
];

function StageCard({n, title, to, text, ready, partial}) {
  return (
    <Link to={to} className={styles.card}>
      <div className={styles.cardTop}>
        <span className={styles.num}>{String(n).padStart(2, '0')}</span>
        <span className={ready ? styles.badgeReady : partial ? styles.badgePartial : styles.badgeSoon}>
          {ready ? 'Available' : partial ? 'In progress' : 'Coming soon'}
        </span>
      </div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardText}>{text}</p>
    </Link>
  );
}

export default function Home() {
  return (
    <Layout title="Home" description="A step-by-step guide to modernizing onto watsonx.data integration, from cloud account to production.">
      <header className={styles.hero}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>IBM watsonx.data integration</p>
          <h1 className={styles.heroTitle}>Modernization Guide</h1>
          <p className={styles.heroText}>
            Every step from provisioning your cloud account to running in production, in the order you do them, with the
            problems to watch for along the way.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryBtn} to="/get-started">Start at step 1</Link>
            <Link className={styles.secondaryBtn} to="/troubleshooting">Something broke?</Link>
          </div>
        </div>
      </header>

      <main className={styles.inner}>
        <section className={styles.journey}>
          <h2 className={styles.sectionTitle}>The path to production</h2>
          <p className={styles.sectionText}>Eleven stages in four phases. Work through them in order, or jump to where you are.</p>

          {phases.map((phase, i) => (
            <div key={phase.name} className={styles.phase}>
              <div className={styles.phaseHead}>
                <span className={styles.phaseTag}>Phase {i + 1}</span>
                <h3 className={styles.phaseName}>{phase.name}</h3>
                <p className={styles.phaseSummary}>{phase.summary}</p>
              </div>
              <div className={styles.grid}>
                {phase.stages.map((s) => <StageCard key={s.n} {...s} />)}
              </div>
            </div>
          ))}
        </section>

        <section className={styles.support}>
          <Link to="/troubleshooting" className={styles.wide}>
            <h3 className={styles.cardTitle}>Troubleshooting</h3>
            <p className={styles.cardText}>Known problems by stage, each with the symptom, the cause, and the fix.</p>
          </Link>
          <Link to="/reference" className={styles.wide}>
            <h3 className={styles.cardTitle}>Reference</h3>
            <p className={styles.cardText}>Checklists, security answers, a glossary, and links to IBM documentation.</p>
          </Link>
        </section>
      </main>
    </Layout>
  );
}
